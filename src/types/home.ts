import type { IconName } from './icons'

export type HeroService = {
  title: string
  description: string
  icon: IconName
  accent: string
}

export type WhyChooseFeature = {
  title: string
  text: string
  icon: IconName
  image: string
  imageAlt: string
}

export type WhyChooseChallenge = {
  title: string
  text: string
  image: string
  imageAlt: string
}

export type InsightItem = {
  category: string
  title: string
  readTime: string
  tint: string
  icon: IconName
}

export type BusinessFeature = {
  icon: IconName
  title: string
  text: string
}

export type SectionHeadingProps = {
  eyebrow: string
  title: string
  description: string
  light?: boolean
}

export type HeroSlide = {
  eyebrow: string
  title: string
  highlight: string
  description: string
  primaryLabel: string
  primaryHref: string
  secondaryLabel: string
  secondaryHref: string
  image: string
  imageAlt: string
  cardLabel: string
  cardTitle: string
}
