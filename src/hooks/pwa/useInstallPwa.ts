"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

/** Evento do Chrome/Edge/Android que permite abrir o diálogo de instalação. */
interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const STANDALONE_MQ = "(display-mode: standalone)";

function subscribeStandalone(onChange: () => void) {
  const mq = window.matchMedia(STANDALONE_MQ);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

const isStandalone = () =>
  window.matchMedia(STANDALONE_MQ).matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;

const isIos = () => /iphone|ipad|ipod/i.test(navigator.userAgent);

const noop = () => () => {};

export function useInstallPwa() {
  const [promptEvent, setPromptEvent] = useState<BeforeInstallPromptEvent | null>(null);
  const [acabouDeInstalar, setAcabouDeInstalar] = useState(false);
  const standalone = useSyncExternalStore(subscribeStandalone, isStandalone, () => false);
  const ios = useSyncExternalStore(noop, isIos, () => false);

  useEffect(() => {
    const onPrompt = (event: Event) => {
      event.preventDefault(); // guarda o evento para abrir pelo nosso botão
      setPromptEvent(event as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setAcabouDeInstalar(true);
      setPromptEvent(null);
    };

    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  const install = async () => {
    if (!promptEvent) return false;
    await promptEvent.prompt();
    const { outcome } = await promptEvent.userChoice;
    setPromptEvent(null);
    return outcome === "accepted";
  };

  const isInstalled = standalone || acabouDeInstalar;

  return {
    isInstalled,
    canInstall: !isInstalled && promptEvent !== null,
    /** iPhone/iPad não têm o evento: a instalação é pelo menu Compartilhar do Safari. */
    showIosHint: !isInstalled && ios,
    install,
  };
}
