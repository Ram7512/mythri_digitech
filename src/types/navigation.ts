import type { IconName } from './icons'

export type MenuItem = {
  label: string
  href: string
  icon?: IconName
  children?: MenuItem[]
}

export type NavItem = {
  label: string
  href?: string
  children?: MenuItem[]
}

export type SubmenuSide = 'left' | 'right'

export type MenuLinksProps = {
  items: MenuItem[]
  idPrefix: string
  submenuSide: SubmenuSide
  onNavigate: () => void
}
