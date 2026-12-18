const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 2 })

export const formatBRL = (value: number) => brl.format(value).replace(/\u00a0/g, ' ')

/** Aceita "1.299,90", "1299,9" ou "1299.90". Retorna null quando inválido. */
export function parseBRL(input: string): number | null {
  const clean = input.replace(/[R$\s]/g, '')
  if (!clean) return null
  const normalized = clean.includes(',') ? clean.replace(/\./g, '').replace(',', '.') : clean
  if (!/^\d+(\.\d{1,2})?$/.test(normalized)) return null
  const value = Number(normalized)
  return Number.isFinite(value) && value > 0 && value < 10_000_000 ? value : null
}

export const sum = (values: number[]) => values.reduce((a, b) => a + b, 0)
