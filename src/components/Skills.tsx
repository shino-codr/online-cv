import { useTranslation } from 'react-i18next'
import type { SkillGroup } from '../types'
import Section from './Section'

export default function Skills() {
  const { t } = useTranslation()
  const groups: SkillGroup[] = t('skills.groups', { returnObjects: true })
  return (
    <Section id="skills" label={t('skills.label')} title={t('skills.title')}>
      <div className="flex flex-col gap-6">
        {groups.map((g, i) => (
          <div key={i}>
            <h3 className="mb-3 text-sm font-bold tracking-[0.06em] text-muted uppercase">{g.group}</h3>
            <div className="flex flex-wrap gap-2.5">
              {g.items.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-line bg-card px-4.5 py-2.5 text-[15px] font-semibold whitespace-nowrap transition-colors hover:border-accent hover:text-accent"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
