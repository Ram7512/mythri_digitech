export type Testimonial = {
  name: string
  image: string
  text: string
}

export type BlogArticle = {
  id: string
  category: string
  title: string
  image: string
  description: string
}

export type FaqEntry = readonly [question: string, answer: string]

export type FaqCategory = {
  name: string
  entries: FaqEntry[]
}

export type ImpactMetric = {
  icon: string
  value: number
  prefix?: string
  label: string
}

export type IndiaRegion = {
  id: string
  name: string
  path: string
}
