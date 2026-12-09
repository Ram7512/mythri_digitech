import type { IconName } from './icons'

export type ServiceCard = {
  title: string
  description: string
  icon: IconName
}

export type ServiceGroup = 'Prime Customer' | 'Businesses'

export type CarouselArrowProps = {
  direction: 'left' | 'right'
}
