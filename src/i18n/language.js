export const LANGUAGES = ['vi', 'en']
export const DEFAULT_LANGUAGE = 'vi'

const STORAGE_KEY = 'language'

export function readSavedLanguage() {
  try {
    const language = localStorage.getItem(STORAGE_KEY)
    return LANGUAGES.includes(language) ? language : DEFAULT_LANGUAGE
  } catch (error) {
    console.warn('Cannot read the saved language, using the default.', error)
    return DEFAULT_LANGUAGE
  }
}

export function saveLanguage(language) {
  try {
    localStorage.setItem(STORAGE_KEY, language)
  } catch (error) {
    console.warn('Cannot save the language, it applies to this visit only.', error)
  }
}
