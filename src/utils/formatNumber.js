// 2 → "02"
export function formatTwoDigits(value, language) {
  return new Intl.NumberFormat(language, { minimumIntegerDigits: 2 }).format(value)
}

// 0.21 → "21%"
export function formatPercent(rate, language) {
  return new Intl.NumberFormat(language, { style: 'percent' }).format(rate)
}
