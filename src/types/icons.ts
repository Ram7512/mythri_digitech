export type IconName =
  | 'wallet'
  | 'school'
  | 'route'
  | 'plane'
  | 'ticket'
  | 'hotel'
  | 'calendar'
  | 'chart'
  | 'shield'
  | 'building'
  | 'users'
  | 'file'
  | 'spark'
  | 'phone'
  | 'lock'

export type IconProps = {
  name: IconName
  className?: string
}

export type ChevronProps = {
  className?: string
}
