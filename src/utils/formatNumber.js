// 52677 → "52,677" or "52.677"
export const formatNumber = (value, language) => new Intl.NumberFormat(language).format(value)

// 2 → "02"
export const formatTwoDigits = (value, language) => {
    return new Intl.NumberFormat(language, { minimumIntegerDigits: 2 }).format(value)
}

// 0.21 → "21%"
export const formatPercent = (rate, language) => {
    return new Intl.NumberFormat(language, { style: 'percent' }).format(rate)
}
