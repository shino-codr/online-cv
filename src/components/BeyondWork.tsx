import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import type { HobbyCard, HobbyIcon } from '../types'
import Section from './Section'
import { card } from '../lib/ui'

const icons: Record<HobbyIcon, ReactNode> = {
  trophies: (
    <>
      <path d="M8 4h8v6a4 4 0 0 1-8 0V4Z" />
      <path d="M8 6H5a1 1 0 0 0-1 1v1a4 4 0 0 0 4 4M16 6h3a1 1 0 0 1 1 1v1a4 4 0 0 1-4 4" />
      <path d="M12 14v4M8 20h8M10 18h4" />
    </>
  ),
  cards: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <rect x="8" y="6" width="8" height="12" rx="1" />
      <path d="m12 8.5 2.5 3.5-2.5 3.5L9.5 12 12 8.5Z" />
    </>
  ),
  music: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3a9 9 0 0 1 9 9M12 6.5a5.5 5.5 0 0 1 5.5 5.5" />
    </>
  ),
  leetcode: (
    <>
      <path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />
    </>
  ),
}

export default function BeyondWork() {
  const { t } = useTranslation()
  const hobbies = t('beyond.cards', { returnObjects: true }) as HobbyCard[]
  return (
    <Section id="beyond" label={t('beyond.label')} title={t('beyond.title')}>
      <div className="flex flex-wrap gap-3.5">
        {hobbies.map((hobby) => (
          <article key={hobby.id} className={`${card} flex w-full flex-col gap-4 p-7 md:w-[calc((100%-14px)/2)]`}>
            <span className="flex size-12 items-center justify-center rounded-2xl bg-card2 text-accent">
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="size-6 fill-none stroke-current stroke-[1.75] [stroke-linecap:round] [stroke-linejoin:round]"
              >
                {icons[hobby.id]}
              </svg>
            </span>
            <h3 className="font-head text-xl font-bold">{hobby.title}</h3>
            <p className="text-muted">{hobby.text}</p>
            {hobby.stats && (
              <div className="flex flex-wrap gap-8">
                {hobby.stats.map((stat) => (
                  <div key={stat.label}>
                    <b className="block font-head text-[40px] leading-none font-extrabold tracking-[-0.04em] text-warm">{stat.value}</b>
                    <span className="text-sm text-muted">{stat.label}</span>
                  </div>
                ))}
              </div>
            )}
            {hobby.link && (
              <a href={hobby.link.url} target="_blank" rel="noreferrer" className="mt-auto font-bold text-accent hover:underline">
                {hobby.link.label} ↗
              </a>
            )}
          </article>
        ))}
      </div>
    </Section>
  )
}
