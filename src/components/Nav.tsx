import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { wrap } from '../lib/ui'
import LanguageSwitch from './LanguageSwitch'

const sections = ['impact', 'process', 'skills', 'experience', 'education', 'beyond', 'contact'] as const

function useActiveSection() {
  const [active, setActive] = useState<string>()
  useEffect(() => {
    const onScroll = () => {
      const threshold = window.scrollY + window.innerHeight * 0.35
      setActive(sections.filter((id) => (document.getElementById(id)?.offsetTop ?? Infinity) <= threshold).at(-1))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return active
}

export default function Nav({ name }: { name: string }) {
  const { t } = useTranslation()
  const activeSection = useActiveSection()
  const initials = name.split(' ').map((word) => word[0]).join('')

  return (
    <header className="sticky top-0 z-10 bg-bg/90 backdrop-blur-md">
      <div className={`${wrap} flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3`}>
        <a className="font-head text-lg font-extrabold tracking-tight no-underline" href="#top" aria-label={t('nav.backToTop', { name })}>
          {initials}
        </a>
        <nav
          aria-label={t('nav.sections')}
          className="order-last flex w-full gap-1 overflow-x-auto [scrollbar-width:none] md:order-none md:w-auto md:flex-1 md:justify-center"
        >
          {sections.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className={`rounded-full px-3.5 py-1.5 text-[15px] font-semibold whitespace-nowrap no-underline transition-colors ${
                activeSection === id ? 'bg-card2 text-accent' : 'text-muted hover:text-ink'
              }`}
            >
              {t(`nav.${id}`)}
            </a>
          ))}
        </nav>
        <LanguageSwitch />
      </div>
    </header>
  )
}
