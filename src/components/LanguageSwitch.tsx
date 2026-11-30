import { useTranslation } from 'react-i18next'
import { languages } from '../i18n'

export default function LanguageSwitch() {
  const { t, i18n } = useTranslation()
  return (
    <div role="group" aria-label={t('nav.language')} className="flex rounded-full bg-card p-[3px]">
      {languages.map((lng) => {
        const active = i18n.resolvedLanguage === lng
        return (
          <button
            key={lng}
            type="button"
            lang={lng}
            aria-pressed={active}
            onClick={() => i18n.changeLanguage(lng)}
            className={`min-h-9 cursor-pointer rounded-full px-3.5 text-[13px] font-bold uppercase transition-colors ${
              active ? 'bg-accent text-dark' : 'text-muted hover:text-ink'
            }`}
          >
            {lng}
          </button>
        )
      })}
    </div>
  )
}
