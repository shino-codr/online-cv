import { useTranslation } from 'react-i18next'
import type { ContactDetails } from '../types'
import { Rich } from '../lib/Rich'
import { asset } from '../lib/asset'
import { btn, btnPrimary, wrap } from '../lib/ui'

export default function Header({ cv }: { cv: ContactDetails }) {
  const { t } = useTranslation()
  return (
    <div id="top" className={`${wrap} flex flex-col items-start gap-10 pt-10 pb-14 md:flex-row md:items-center md:gap-14 md:pt-16 md:pb-20`}>
      <div className="w-[min(220px,58vw)] shrink-0 md:order-2 md:w-[280px]">
        <img
          className="block aspect-square w-full rounded-full object-cover shadow-[0_0_0_8px_var(--color-card)]"
          src={asset(cv.photo)}
          alt={cv.name}
          width={280}
          height={280}
        />
      </div>
      <div className="flex-1">
        <p className="mb-5 inline-flex items-center gap-1.5 rounded-full bg-card px-3.5 py-1.5 text-sm font-semibold text-accent">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-current">
            <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
          </svg>
          {cv.location}
        </p>
        <h1 className="mb-4 font-head text-[clamp(38px,7.6vw,77px)] leading-[1.03] font-extrabold tracking-[-0.035em]">
          {cv.name}
          <br />
          <span className="font-medium text-warm">{t('header.title')}</span>
        </h1>
        <p className="mb-5 font-bold text-accent">{t('header.tagline')}</p>
        <p className="mb-8 max-w-[58ch] text-lg text-muted [&_b]:font-semibold [&_b]:text-ink">
          <Rich text={t('header.summary')} />
        </p>
        <div className="flex flex-wrap gap-3">
          <a className={btnPrimary} href={asset(cv.pdf)} download>{t('header.download')}</a>
          <a className={btn} href="#contact">{t('header.contact')}</a>
          <a className={btn} href={cv.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a className={btn} href={cv.github} target="_blank" rel="noreferrer">GitHub ↗</a>
        </div>
      </div>
    </div>
  )
}
