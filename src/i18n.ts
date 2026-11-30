import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './locales/en.json'
import pt from './locales/pt.json'

export const languages = ['en', 'pt'] as const
export type Language = (typeof languages)[number]

const STORAGE_KEY = 'lang'

const isLanguage = (value: string | null): value is Language =>
  languages.includes(value as Language)

function initialLanguage(): Language {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (isLanguage(saved)) return saved
  return navigator.language?.toLowerCase().startsWith('pt') ? 'pt' : 'en'
}

function syncDocument(lng: string): void {
  document.documentElement.lang = lng
  document.title = i18n.t('meta.title')
  document.querySelector('meta[name="description"]')?.setAttribute('content', i18n.t('meta.description'))
}

i18n.use(initReactI18next).init({
  resources: { en: { translation: en }, pt: { translation: pt } },
  lng: initialLanguage(),
  fallbackLng: 'en',
  supportedLngs: [...languages],
  interpolation: { escapeValue: false },
})

syncDocument(i18n.language)
i18n.on('languageChanged', (lng) => {
  localStorage.setItem(STORAGE_KEY, lng)
  syncDocument(lng)
})

export default i18n
