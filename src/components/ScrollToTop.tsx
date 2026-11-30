import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { ContactDetails } from '../types'
import { asset } from '../lib/asset'

const SHOW_AFTER_PX = 400

export default function ScrollToTop({ cv }: { cv: ContactDetails }) {
  const { t } = useTranslation()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > SHOW_AFTER_PX)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      className={`fixed right-5 bottom-5 z-20 flex cursor-pointer items-center gap-3 rounded-full border border-line bg-card2 p-1.5 pr-5 text-sm font-bold text-ink shadow-[0_8px_24px_rgb(0_0_0/0.35)] transition-all duration-300 hover:bg-accent hover:text-dark motion-reduce:transition-none ${
        visible ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-4 opacity-0'
      }`}
    >
      <img src={asset(cv.photo)} alt="" width={40} height={40} className="size-10 rounded-full object-cover" />
      <span>{t('nav.goToTop')}</span>
      <span aria-hidden="true">↑</span>
    </button>
  )
}
