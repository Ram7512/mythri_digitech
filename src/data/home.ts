import type { BusinessFeature, HeroService, HeroSlide, InsightItem, ProcessStep } from '../types/home'

export const heroSlides: HeroSlide[] = [
  {
    eyebrow: 'Digital banking services',
    title: 'Digital Banking',
    highlight: 'Services',
    description: 'Our trusted financial services bring essential banking services to stores near you.',
    primaryLabel: 'Download Now',
    primaryHref: 'https://play.google.com/store/apps/details?id=com.ikeda.prime',
    secondaryLabel: 'Explore services',
    secondaryHref: '#services',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1600&q=85',
    imageAlt: 'Digital banking services',
    cardLabel: 'Finkeda',
    cardTitle: 'Essential banking, closer to you',
  },
  {
    eyebrow: 'Education fees payment',
    title: 'Education Fee',
    highlight: 'Payment',
    description: 'Pay school, college, and other education fees quickly and securely anytime.',
    primaryLabel: 'Learn More',
    primaryHref: '/individuals/education-fee-payment/',
    secondaryLabel: 'Explore services',
    secondaryHref: '#services',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1600&q=85',
    imageAlt: 'Education Fee Payment',
    cardLabel: 'Education',
    cardTitle: 'Quick and secure fee payments',
  },
  {
    eyebrow: 'Business loan',
    title: 'Business',
    highlight: 'Loan',
    description: 'Power Your Business Growth with fast digital onboarding, to seize new market opportunities without any delay.',
    primaryLabel: 'Learn More',
    primaryHref: '/individuals/business-loan/',
    secondaryLabel: 'Business services',
    secondaryHref: '#for-business',
    image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1600&q=85',
    imageAlt: 'Business Loan',
    cardLabel: 'Business finance',
    cardTitle: 'Power your business growth',
  },
  {
    eyebrow: 'Domestic money transfer',
    title: 'Domestic Money',
    highlight: 'Transfer (DMT)',
    description: 'Facilitate fast and secure fund transfers across India for your customers.',
    primaryLabel: 'Learn More',
    primaryHref: '/domestic-money-transfer/',
    secondaryLabel: 'Business services',
    secondaryHref: '#for-business',
    image: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&w=1600&q=85',
    imageAlt: 'Domestic Money Transfer',
    cardLabel: 'DMT',
    cardTitle: 'Fast and secure fund transfers',
  },
  {
    eyebrow: 'Aadhaar enabled payment system',
    title: 'Aadhaar Enabled',
    highlight: 'Payment System - AePS',
    description: 'Let customer withdraw cash or check balance using their Aadhaar.',
    primaryLabel: 'Learn More',
    primaryHref: '/aadhaar-enabled-payment-system/',
    secondaryLabel: 'Business services',
    secondaryHref: '#for-business',
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1600&q=85',
    imageAlt: 'Aadhaar Enabled Payment System',
    cardLabel: 'AePS',
    cardTitle: 'Withdraw cash or check balance',
  },
  {
    eyebrow: 'Bill payments and recharges',
    title: 'Bill Payments',
    highlight: '& Recharges',
    description: 'BBPS is a unified platform for secure and easy bill payments.',
    primaryLabel: 'Learn More',
    primaryHref: '/bharat-bill-payment-system/',
    secondaryLabel: 'Explore services',
    secondaryHref: '#services',
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1600&q=85',
    imageAlt: 'Bill Payments and Recharges',
    cardLabel: 'BBPS',
    cardTitle: 'Secure and easy bill payments',
  },
]

export const heroServices: HeroService[] = [
  {
    title: 'Digital collections',
    description: 'Simple ways to organize and collect payments across your everyday work.',
    icon: 'wallet',
    accent: 'bg-teal-50 text-teal-700 ring-teal-100',
  },
  {
    title: 'Learning payments',
    description: 'Make fee payments and education-related services easier to manage.',
    icon: 'school',
    accent: 'bg-indigo-50 text-indigo-700 ring-indigo-100',
  },
  {
    title: 'Travel planning',
    description: 'Explore booking options and plan the next leg of your journey.',
    icon: 'route',
    accent: 'bg-sky-50 text-sky-700 ring-sky-100',
  },
  {
    title: 'Financial guidance',
    description: 'Find useful tools to support more confident financial decisions.',
    icon: 'chart',
    accent: 'bg-amber-50 text-amber-700 ring-amber-100',
  },
]

export const steps: ProcessStep[] = [
  {
    number: '01',
    title: 'Choose a service',
    description: 'Browse the service areas and select what you need, whenever you need it.',
  },
  {
    number: '02',
    title: 'Share a few details',
    description: 'Follow a clear guided flow designed to keep the important steps easy.',
  },
  {
    number: '03',
    title: 'Move forward',
    description: 'Review your choices and continue with confidence from one convenient place.',
  },
]

export const insights: InsightItem[] = [
  {
    category: 'Everyday finance',
    title: 'A practical checklist for staying on top of recurring payments',
    readTime: '5 min read',
    tint: 'from-teal-100 to-cyan-50',
    icon: 'calendar',
  },
  {
    category: 'For growing teams',
    title: 'Small workflow improvements that make a busy day feel lighter',
    readTime: '4 min read',
    tint: 'from-indigo-100 to-sky-50',
    icon: 'users',
  },
  {
    category: 'Digital services',
    title: 'What to look for when choosing a secure online service',
    readTime: '6 min read',
    tint: 'from-amber-100 to-orange-50',
    icon: 'shield',
  },
]

export const businessFeatures: BusinessFeature[] = [
  {
    icon: 'users',
    title: 'Customer-first flows',
    text: 'Keep useful tasks clear and easy to navigate.',
  },
  {
    icon: 'chart',
    title: 'A connected view',
    text: 'Bring related service experiences together.',
  },
  {
    icon: 'shield',
    title: 'Thoughtful safeguards',
    text: 'Build trust into the way people use your services.',
  },
  {
    icon: 'spark',
    title: 'Room to evolve',
    text: 'Start with what you need and expand over time.',
  },
]
