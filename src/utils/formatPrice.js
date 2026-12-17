import { PRICE_LOCALE } from '@/constants'

// Cents show only when the amount has some, or always with `hasCents`.
export const formatPrice = (amount, currency, { hasCents = !Number.isInteger(amount) } = {}) => {
    const digits = hasCents ? 2 : 0

    return new Intl.NumberFormat(PRICE_LOCALE, {
        style: 'currency',
        currency,
        minimumFractionDigits: digits,
        maximumFractionDigits: digits,
    }).format(amount)
}
