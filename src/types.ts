
export interface ContactDetails {
  name: string
  location: string
  email: string
  phone?: string
  linkedin: string
  github: string
  photo: string
  pdf: string
}

export interface ImpactItem {
  value: string
  label: string
  sub: string
}

export interface ProcessStep {
  title: string
  text: string
}

export interface SkillGroup {
  group: string
  items: string[]
}

export interface Job {
  role: string
  company: string
  location: string
  period: string
  highlights: string[]
}

export interface TimelineItem {
  year: string
  title: string
  place: string
  detail?: string
  note?: string
}

export type HobbyIcon = 'trophies' | 'cards' | 'music' | 'leetcode'

export interface HobbyCard {
  id: HobbyIcon
  title: string
  text: string
  link?: { label: string; url: string }
  stats?: { value: string; label: string }[]
}
