import type { Metadata } from "next";
import HomePage from "@/components/pages/Home";

export const metadata: Metadata = {
  title: "Calculadora de IMC · Next.js SSR",
};

export default function Home() {
  return <HomePage />;
}
