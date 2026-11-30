import { useTranslation } from 'react-i18next'
import type { Job } from '../types'
import Section from './Section'
import { card } from '../lib/ui'

export default function Experience() {
  const { t } = useTranslation()
  const jobs: Job[] = t('experience.jobs', { returnObjects: true })
  return (
    <Section id="experience" label={t('experience.label')} title={t('experience.title')}>
      {jobs.map((job, i) => (
        <details
          key={i}
          open={i === 0}
          className={`group ${card} mb-3 px-6 pb-6 transition-colors hover:bg-card2`}
        >
          <summary className="relative flex cursor-pointer list-none flex-col gap-1 pt-5 pr-12 group-open:pb-5 [&::-webkit-details-marker]:hidden">
            <strong className="font-head text-xl leading-tight font-bold">
              {job.role} · {job.company}
            </strong>
            <small className="text-[15px] text-muted">
              {job.period} · {job.location}
            </small>
            <span
              aria-hidden="true"
              className="absolute top-5 right-0 flex size-[34px] items-center justify-center rounded-full bg-accent text-xl leading-none font-bold text-dark transition-transform duration-250 group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <ul className="max-w-[75ch] list-disc space-y-2 pl-4.5 text-muted">
            {job.highlights.map((h) => <li key={h}>{h}</li>)}
          </ul>
        </details>
      ))}
    </Section>
  )
}
