/** Converte "1,75" ou "1.75" em número. Vazio ou inválido vira NaN. */
export function parseDecimal(value?: string | null): number {
  if (!value || !value.trim()) return NaN;
  return Number(value.trim().replace(",", "."));
}
