import { DEFAULT_LANGUAGE, LANGUAGE_STORAGE_KEY, LANGUAGES } from '@/constants'
import { readSavedChoice, saveChoice } from '@/services/savedChoice'

export const readSavedLanguage = () =>
    readSavedChoice(LANGUAGE_STORAGE_KEY, LANGUAGES, DEFAULT_LANGUAGE)

export const saveLanguage = (language) => {
    saveChoice(LANGUAGE_STORAGE_KEY, language)
}
