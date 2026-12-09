import type { FooterGroup } from '../types/footer'

export const footerGroups: FooterGroup[] = [
  {
    title: 'Explore',
    links: [
      { label: 'Services', href: '#services' },
      { label: 'Why choose us', href: '#how-it-works' },
      { label: 'For business', href: '#for-business' },
    ],
  },
  {
    title: 'Discover',
    links: [
      { label: 'Insights', href: '#insights' },
      { label: 'Why choose Mythri', href: '#how-it-works' },
      { label: 'Get in touch', href: '#contact' },
    ],
  },
  {
    title: 'Connect',
    links: [
      { label: 'Support', href: '#contact' },
      { label: 'Business partnerships', href: '#for-business' },
      { label: 'Contact us', href: '#contact' },
    ],
  },
]
