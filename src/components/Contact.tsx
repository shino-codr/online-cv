import { useTranslation } from 'react-i18next'
import type { ContactDetails } from '../types'
import { asset } from '../lib/asset'
import { btn, btnPrimary, wrap } from '../lib/ui'

export default function Contact({ cv }: { cv: ContactDetails }) {
  const { t } = useTranslation()
  return (
    <section id="contact" className="pt-18 pb-12">
      <div className={wrap}>
        <div className="rounded-[32px] bg-card2 px-6 py-9 md:p-13">
          <p className="mb-3 text-sm font-bold tracking-[0.06em] text-warm uppercase">{t('contact.label')}</p>
          <h2 className="mb-6 font-head text-[clamp(30px,5.2vw,50px)] leading-[1.06] font-extrabold tracking-[-0.03em]">
            {t('contact.title')}
          </h2>
          <div className="flex flex-wrap gap-3">
            <a className={btnPrimary} href={`mailto:${cv.email}`}>{cv.email}</a>
            <a className={btn} href={cv.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a className={btn} href={cv.github} target="_blank" rel="noreferrer">GitHub ↗</a>
            <a className={btn} href={asset(cv.pdf)} download>{t('header.download')}</a>
          </div>
          {cv.phone && (
            <p className="mt-5 text-[15px] text-muted">
              {t('contact.call')}{' '}
              <a href={`tel:${cv.phone.replace(/\s/g, '')}`}>{cv.phone}</a>
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
