import { CURRENCIES, CURRENCY_STORAGE_KEY, DEFAULT_CURRENCY } from '@/constants'
import { readSavedChoice, saveChoice } from '@/services/savedChoice'

export const readSavedCurrency = () =>
    readSavedChoice(CURRENCY_STORAGE_KEY, CURRENCIES, DEFAULT_CURRENCY)

export const saveCurrency = (currency) => {
    saveChoice(CURRENCY_STORAGE_KEY, currency)
}
