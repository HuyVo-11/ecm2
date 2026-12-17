import { readSavedChoice, saveChoice } from '@/services/savedChoice'

export const CURRENCIES = ['VND', 'USD']

const DEFAULT_CURRENCY = 'VND'
const STORAGE_KEY = 'currency'

export const readSavedCurrency = () => readSavedChoice(STORAGE_KEY, CURRENCIES, DEFAULT_CURRENCY)

export const saveCurrency = (currency) => {
    saveChoice(STORAGE_KEY, currency)
}
