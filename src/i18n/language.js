import { readSavedChoice, saveChoice } from '@/services/savedChoice'

export const LANGUAGES = ['vi', 'en']
export const DEFAULT_LANGUAGE = 'vi'

const STORAGE_KEY = 'language'

export function readSavedLanguage() {
  return readSavedChoice(STORAGE_KEY, LANGUAGES, DEFAULT_LANGUAGE)
}

export function saveLanguage(language) {
  saveChoice(STORAGE_KEY, language)
}
