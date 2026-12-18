import { formatPrice } from '@/utils/formatPrice'

import { FILTER_CURRENCY, MAX_FILTER_PRICE } from './constants'

// "19.99" → 19.99; null when the text is not a price
export const parsePrice = (text) => {
    return /^\d+(\.\d*)?$/.test(text) ? Math.round(Number(text) * 100) / 100 : null
}

// A price as typed: "1,500" and "10,000" have a thousands separator, in "19,99" and "5,5" the comma
// is the decimal mark, like the dot. Null when the text is not a price.
export const parseTypedPrice = (text) => {
    const hasThousandsSeparators = /^\d+(,\d{3})+$/.test(text)
    return parsePrice(hasThousandsSeparators ? text.replaceAll(',', '') : text.replace(',', '.'))
}

// Puts the limits in order. The ends of the slider mean no limit, which is null.
export const normalizePriceLimits = ({ min, max }) => {
    const isSwapped = min !== null && max !== null && min > max
    const low = isSwapped ? max : min
    const high = isSwapped ? min : max

    return {
        min: low ? Math.min(low, MAX_FILTER_PRICE) : null,
        max: high === null || high >= MAX_FILTER_PRICE ? null : high,
    }
}

export const formatFilterPrice = (price) => formatPrice(price, FILTER_CURRENCY)

// "All prices", "Under $20" or "$20 to $100"
export const getPriceLabel = (t, { min, max }) => {
    if (min === null && max === null) return t('shop.price.all')
    if (min === null) return t('shop.price.under', { max: formatFilterPrice(max) })

    return t('shop.price.range', {
        min: formatFilterPrice(min),
        max: formatFilterPrice(max ?? MAX_FILTER_PRICE),
    })
}
