import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

import { DEFAULT_LANGUAGE, LANGUAGES } from '@/constants'

import { readSavedLanguage, saveLanguage } from './language'
import en from './locales/en.json'
import vi from './locales/vi.json'

i18n.on('languageChanged', (language) => {
    document.documentElement.lang = language
})

i18n.use(initReactI18next).init({
    resources: {
        vi: { translation: vi },
        en: { translation: en },
    },
    lng: readSavedLanguage(),
    supportedLngs: LANGUAGES,
    fallbackLng: DEFAULT_LANGUAGE,
    initAsync: false,
    interpolation: { escapeValue: false }, // React already escapes
})

export const changeLanguage = (language) => {
    saveLanguage(language)
    return i18n.changeLanguage(language)
}
