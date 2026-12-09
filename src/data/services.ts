import type { ServiceCard, ServiceGroup } from '../types/services'

export const serviceGroups: Record<ServiceGroup, ServiceCard[]> = {
  'Prime Customer': [
    {
      title: 'Utility Bill Payments',
      description: 'Manage common household bills and recurring payments through one convenient digital service.',
      icon: 'wallet',
    },
    {
      title: 'Education Fee Payment',
      description: 'Take care of school, college, and other education-related payments in a few clear steps.',
      icon: 'school',
    },
    {
      title: 'Travel Services',
      description: 'Browse flight, bus, hotel, and trip-package options while planning your next journey.',
      icon: 'route',
    },
    {
      title: 'Loans',
      description: 'Explore financing options for personal goals and growing businesses.',
      icon: 'chart',
    },
    {
      title: 'Insurance Services',
      description: 'Review protection options for health, life, travel, and everyday needs.',
      icon: 'shield',
    },
    {
      title: 'Wealth Services',
      description: 'Discover investment choices and tools to help plan for future goals.',
      icon: 'chart',
    },
    {
      title: 'FASTag',
      description: 'Make toll payments and manage your travel-related payments more easily.',
      icon: 'ticket',
    },
    {
      title: 'Municipal Tax',
      description: 'Find a convenient way to handle local municipal tax payments.',
      icon: 'building',
    },
  ],
  Businesses: [
    {
      title: 'Utility Bill Payments',
      description: 'Give customers a convenient way to handle everyday household and mobile bill payments.',
      icon: 'wallet',
    },
    {
      title: 'Credit Card Bill Payment',
      description: 'Help customers make credit-card payments through a simple assisted service.',
      icon: 'wallet',
    },
    {
      title: 'PAN Card Services',
      description: 'Support customers with PAN card applications and information updates.',
      icon: 'file',
    },
    {
      title: 'Domestic Money Transfer (DMT)',
      description: 'Offer customers a straightforward way to send money to recipients across India.',
      icon: 'route',
    },
    {
      title: 'Micro ATM (mATM)',
      description: 'Bring convenient cash and account services closer to your local customers.',
      icon: 'phone',
    },
    {
      title: 'Aadhaar Enabled Payment System (AePS)',
      description: 'Provide assisted banking services through a familiar Aadhaar-based flow.',
      icon: 'shield',
    },
    {
      title: 'Travel Services',
      description: 'Help customers explore flight, bus, hotel, and travel-package bookings.',
      icon: 'route',
    },
    {
      title: 'Insurance Services',
      description: 'Connect customers with a range of insurance options through your service point.',
      icon: 'shield',
    },
  ],
}
