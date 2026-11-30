import type { ReactNode } from 'react'
import { wrap } from '../lib/ui'

interface SectionProps {
  id: string
  label: string
  title: string
  className?: string
  children: ReactNode
}

export default function Section({ id, label, title, className = '', children }: SectionProps) {
  return (
    <section id={id} className={`pt-18 ${className}`}>
      <div className={wrap}>
        <p className="mb-3 text-sm font-bold tracking-[0.06em] text-warm uppercase">{label}</p>
        <h2 className="mb-8 max-w-[20ch] font-head text-[clamp(30px,5.2vw,50px)] leading-[1.06] font-extrabold tracking-[-0.03em]">
          {title}
        </h2>
        {children}
      </div>
    </section>
  )
}
