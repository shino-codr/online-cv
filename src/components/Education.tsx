import { useTranslation } from 'react-i18next'
import type { TimelineItem } from '../types'
import Section from './Section'
import { card } from '../lib/ui'

const cardHeadingClass = 'mb-1.5 text-sm font-bold tracking-[0.06em] text-muted uppercase'

function TimelineRows({ entries }: { entries: TimelineItem[] }) {
  return entries.map((entry, index) => (
    <div key={index} className="flex gap-4 border-b border-line py-4 last:border-b-0">
      <span className="w-[67px] shrink-0 font-head text-[17px] font-extrabold text-warm">{entry.year}</span>
      <div className="flex-1">
        <h3 className="mb-1.5 font-bold">{entry.title}</h3>
        <small className="block text-[15px] text-muted">{entry.place}</small>
        {entry.detail && <small className="block text-[15px] text-muted">{entry.detail}</small>}
        {entry.note && <p className="mt-2 text-[15px] text-accent">{entry.note}</p>}
      </div>
    </div>
  ))
}

export default function Education() {
  const { t } = useTranslation()
  const education: TimelineItem[] = t('education.education', { returnObjects: true })
  const certifications: TimelineItem[] = t('education.certifications', { returnObjects: true })
  return (
    <Section id="education" label={t('education.label')} title={t('education.title')}>
      <div className="flex flex-col gap-3.5 md:flex-row">
        <div className={`${card} p-6 md:flex-1 md:basis-0`}>
          <p className={cardHeadingClass}>{t('education.educationHeading')}</p>
          <div><TimelineRows entries={education} /></div>
          <p className="mt-1.5 border-t border-line pt-3.5 text-[15px] text-muted">
            <b className="text-ink">{t('education.languagesHeading')}:</b> {t('education.languages')}
          </p>
        </div>
        <div className={`${card} p-6 md:flex-1 md:basis-0`}>
          <p className={cardHeadingClass}>{t('education.certificationsHeading')}</p>
          <TimelineRows entries={certifications} />
        </div>
      </div>
    </Section>
  )
}
