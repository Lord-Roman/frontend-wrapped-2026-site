const integerFormat = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 0 })
const decimalFormat = new Intl.NumberFormat('ru-RU', { minimumFractionDigits: 1, maximumFractionDigits: 1 })

export const int = (value: number | null | undefined) => value == null ? '—' : integerFormat.format(value)
export const decimal = (value: number) => decimalFormat.format(value)
export const pct = (value: number, total: number) => total ? Math.round(value / total * 100) : 0
export const short = (path: string) => path.split('/').at(-1) ?? path
export const pad = (value: number) => String(value).padStart(2, '0')
export const barWidth = (value: number | null, maximum: number | null | undefined) => `${maximum ? (value ?? 0) / maximum * 100 : 0}%`
