/** Hora no fuso de Brasília, igual no servidor e no navegador. */
export function formatHora(date: Date = new Date()): string {
  return date.toLocaleTimeString("pt-BR", { timeZone: "America/Sao_Paulo" });
}
