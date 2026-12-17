import { readSavedChoice, saveChoice } from '@/services/savedChoice'

export const LANGUAGES = ['vi', 'en']
export const DEFAULT_LANGUAGE = 'vi'

const STORAGE_KEY = 'language'

export const readSavedLanguage = () => readSavedChoice(STORAGE_KEY, LANGUAGES, DEFAULT_LANGUAGE)

export const saveLanguage = (language) => {
    saveChoice(STORAGE_KEY, language)
}
