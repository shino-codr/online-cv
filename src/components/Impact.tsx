import { useTranslation } from 'react-i18next'
import type { ImpactItem } from '../types'
import Section from './Section'
import { card } from '../lib/ui'

export default function Impact() {
  const { t } = useTranslation()
  const items: ImpactItem[] = t('impact.items', { returnObjects: true })
  return (
    <Section id="impact" label={t('impact.label')} title={t('impact.title')}>
      <div className="flex flex-wrap gap-3.5">
        {items.map((m, i) => (
          <div
            key={i}
            className={`group ${card} w-full min-[481px]:w-[calc((100%-14px)/2)] md:w-[calc((100%-42px)/4)] flex min-h-40 flex-col justify-between gap-6 p-6 first:bg-highlight first:text-dark`}
          >
            <b className="block font-head text-[clamp(35px,9vw,51px)] leading-none font-extrabold tracking-[-0.04em] text-accent tabular-nums group-first:text-dark">
              {m.value}
            </b>
            <div>
              <strong className="mb-1 block leading-snug">{m.label}</strong>
              <span className="block text-sm leading-normal text-muted group-first:text-dark/75">{m.sub}</span>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
