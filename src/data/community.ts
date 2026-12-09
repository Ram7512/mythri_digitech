import business from '../assets/home/business.png'
import security from '../assets/home/security.png'
import banking from '../assets/home/banking.png'
import finance from '../assets/home/finance.png'
import arif from '../assets/home/arif.png'
import anjali from '../assets/home/anjali.png'
import hemant from '../assets/home/hemant.png'
import type { BlogArticle, FaqEntry, ImpactMetric, Testimonial } from '../types/community'

export const testimonials: Testimonial[] = [
  { name: 'Arif Sumra', image: arif, text: 'Finkeda Prime app bahut hi fast aur reliable hai. Iska interface use karne mein bahut aasaan hai aur transactions smoothly ho jati hain' },
  { name: 'Anjali Mehra', image: anjali, text: 'Finkeda Prime app is one of the most convenient and reliable payment apps. I also like that I can recharge my phone, pay bills, and manage different payments all in one place. Highly recommended!' },
  { name: 'Hemant Kohli', image: hemant, text: 'This app is very user friendly. It offers all utility services and loan options in one place making everything accessible in a single step. Truly an awesome app.' },
]

export const impactMetrics: ImpactMetric[][] = [
  [
    { icon: '🏪', value: 58_000, label: 'Total Merchants' },
    { icon: '🔄', value: 1_385_500, label: 'Monthly Transactions' },
  ],
  [
    { icon: '💳', value: 5_000, prefix: '₹', label: 'Average Transaction Value' },
    { icon: '👥', value: 350, label: 'Total Employees' },
  ],
]

export const articles: BlogArticle[] = [
  { id: 'local-businesses', category: 'Business', title: 'Empowering Local Businesses', image: business, description: 'Local merchants can bring more everyday services to their customers by offering bill payments, recharges, and money transfers alongside their regular business.' },
  { id: 'secure-transactions', category: 'Technology', title: 'Safe and Secure Transactions', image: security, description: 'Before confirming a digital payment, check the recipient and amount. Keep your PIN and one-time passwords private, and review your transaction history regularly.' },
  { id: 'digital-banking', category: 'Banking', title: 'Transforming Digital Banking', image: banking, description: 'Digital banking helps customers make payments, transfer money, and check balances through familiar channels, including participating neighborhood merchants.' },
  { id: 'cashless-future', category: 'Digital Finance', title: 'Building a Cashless Future', image: finance, description: 'Digital payments give customers more ways to pay and help merchants keep a record of transactions. Start with everyday purchases or bills and keep the payment confirmation for your records.' },
]

export const faq: Record<string, FaqEntry[]> = {
  General: [
    ['What is Mythri Digitech?', 'Mythri Digitech brings digital payments, banking services, and other everyday services to customers and local businesses.'],
    ['What services does Mythri Digitech offer?', 'Explore bill payments and recharges, domestic money transfers, Aadhaar-enabled banking, and other options in the Services section.'],
    ['How can I get started with Mythri Digitech?', 'Browse our services to find the option you need, or contact our team for help getting started.'],
    ['Who can use Mythri Digitech services?', 'Individuals and local businesses can explore our services. Eligibility and requirements depend on the service.'],
  ],
  'My Account': [
    ['How do I get help with my account?', 'Contact our team for help accessing your account or updating your information.'],
  ],
  Services: [
    ['Can I pay bills and recharge my phone?', 'Yes. See the bill payments and recharges option in our Services section.'],
    ['Can I transfer money within India?', 'See Domestic Money Transfer in our Services section for details.'],
  ],
  Security: [
    ['How can I keep my account secure?', 'Keep your password, PIN, and one-time codes private. Always check the recipient and amount before confirming a payment.'],
  ],
  Support: [
    ['How do I contact support?', 'Use the contact section to get in touch with our team. If your question is about a payment, keep your transaction reference handy.'],
  ],
}
