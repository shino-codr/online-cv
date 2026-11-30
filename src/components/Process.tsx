import { useTranslation } from 'react-i18next'
import type { ProcessStep } from '../types'
import Section from './Section'
import { card } from '../lib/ui'

const step = [
  'relative p-5 [counter-increment:step] md:flex-1 md:basis-0',
  'before:mb-4 before:flex before:size-[34px] before:items-center before:justify-center before:rounded-full before:bg-accent before:font-head before:font-extrabold before:text-dark before:content-[counter(step)]',
  "not-last:after:absolute not-last:after:-bottom-8 not-last:after:left-1/2 not-last:after:-translate-x-1/2 not-last:after:text-[27px] not-last:after:font-extrabold not-last:after:text-warm not-last:after:content-['↓']",
  "md:not-last:after:top-1/2 md:not-last:after:-right-7 md:not-last:after:bottom-auto md:not-last:after:left-auto md:not-last:after:translate-x-0 md:not-last:after:-translate-y-1/2 md:not-last:after:content-['→']",
].join(' ')

export default function Process() {
  const { t } = useTranslation()
  const steps: ProcessStep[] = t('process.steps', { returnObjects: true })
  return (
    <Section id="process" label={t('process.label')} title={t('process.title')}>
      <ol className="m-0 flex list-none flex-col gap-9 p-0 [counter-reset:step] md:flex-row md:gap-10">
        {steps.map((s, i) => (
          <li key={i} className={`${card} ${step}`}>
            <h3 className="mb-1.5 font-bold">{s.title}</h3>
            <p className="text-[15px] text-muted">{s.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
