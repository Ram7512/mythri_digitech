import { useEffect, useState } from 'react'
import type { ChevronProps, IconName, IconProps } from '../types/icons'
import type { MenuItem, MenuLinksProps, NavItem } from '../types/navigation'

const iconPaths: Record<IconName, string> = {
  wallet: 'M4 6.5A2.5 2.5 0 0 1 6.5 4H20v16H6a3 3 0 0 1-3-3V6.5ZM3 8h17m-4 5h.01',
  school: 'M3 9 12 4l9 5-9 5-9-5Zm3 2.5V17c3.5 2.5 8.5 2.5 12 0v-5.5M21 9v6',
  route: 'M5 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm14-10a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM7 17h4a3 3 0 0 0 3-3V9a3 3 0 0 1 3-3',
  plane: 'M3 12 21 4l-6 17-3-7-9-2Zm9 2 5-5',
  ticket: 'M3 7h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4V7Zm9 0v2m0 3v2m0 3v2',
  hotel: 'M3 20V5m0 11h18v4M3 11h7a3 3 0 0 1 3 3v2m0 0V9h5a3 3 0 0 1 3 3v4',
  calendar: 'M4 5h16v16H4zM8 3v4m8-4v4M4 10h16m-12 4h3m-3 3h7',
  chart: 'M4 19V5m0 14h17M8 15l4-4 3 3 6-7',
  shield: 'M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Zm-3-11 2 2 4-4',
  building: 'M3 21h18M5 21V7l7-4 7 4v14M9 9h.01M15 9h.01M9 13h.01M15 13h.01M10 21v-4h4v4',
  users: 'M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m6-10a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm10 10v-2a4 4 0 0 0-3-3.87m-1-11.13a4 4 0 0 1 0 7.75',
  file: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Zm0 0v6h6M8 13h8m-8 4h8',
  spark: 'm12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Zm7 12 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z',
  phone: 'M5 3h14v18H5zM9 6h6m-4 12h2',
  lock: 'M5 11h14v10H5zM8 11V7a4 4 0 1 1 8 0v4m-4 4v2',
}

const travelServices: MenuItem[] = [
  { label: 'Flight Booking', href: '#services', icon: 'plane' },
  { label: 'Bus Ticket', href: '#services', icon: 'ticket' },
  { label: 'Hotel Booking', href: '#services', icon: 'hotel' },
  { label: 'Travel Package', href: '#services', icon: 'calendar' },
]

const loans: MenuItem[] = [
  { label: 'Business Loan', href: '#for-business', icon: 'building' },
  { label: 'Personal Loan', href: '#services', icon: 'users' },
  { label: 'Gold Loan', href: '#services', icon: 'wallet' },
]

const insurance: MenuItem[] = [
  { label: 'Life Insurance', href: '#services', icon: 'shield' },
  { label: 'Health Insurance', href: '#services', icon: 'shield' },
  { label: 'Travel Insurance', href: '#services', icon: 'route' },
  { label: 'General Insurance', href: '#services', icon: 'shield' },
]

const navigation: NavItem[] = [
  { label: 'Home', href: '#home' },
  {
    label: 'Prime Customer',
    children: [
        { label: 'Utility Bill Payments', href: '#services', icon: 'wallet' },
        { label: 'Education Fee Payment', href: '#services', icon: 'school' },
        { label: 'Travel Services', href: '#services', icon: 'route', children: travelServices },
        { label: 'Loans', href: '#services', icon: 'chart', children: loans },
        { label: 'Insurance Services', href: '#services', icon: 'shield', children: insurance },
        {
          label: 'Wealth Services',
          href: '#services',
          icon: 'chart',
          children: [
            { label: 'Equity', href: '#services', icon: 'chart' },
            { label: 'Derivatives', href: '#services', icon: 'chart' },
            { label: 'Mutual Funds', href: '#services', icon: 'wallet' },
            { label: 'Exchange Traded Funds (ETFs)', href: '#services', icon: 'chart' },
            { label: 'Systematic Investment Plans (SIP)', href: '#services', icon: 'calendar' },
            { label: 'Tax Saving', href: '#services', icon: 'file' },
            { label: 'Commodities', href: '#services', icon: 'chart' },
          ],
        },
        { label: 'FASTag', href: '#services', icon: 'ticket' },
        { label: 'Municipal Tax', href: '#services', icon: 'building' },
    ],
  },
  {
    label: 'Businesses',
    children: [
        { label: 'Domestic Money Transfer (DMT)', href: '#for-business', icon: 'wallet' },
        {
          label: 'Micro ATM (mATM)',
          href: '#for-business',
          icon: 'phone',
          children: [
            { label: 'Cash Withdrawal', href: '#for-business', icon: 'wallet' },
            { label: 'Balance Enquiry', href: '#for-business', icon: 'chart' },
          ],
        },
        {
          label: 'Aadhaar Enabled Payment System (AePS)',
          href: '#for-business',
          icon: 'shield',
          children: [
            { label: 'Cash Deposits', href: '#for-business', icon: 'wallet' },
            { label: 'Balance Enquiry', href: '#for-business', icon: 'chart' },
            { label: 'Aadhaar Banking', href: '#for-business', icon: 'building' },
            { label: 'Mini Statement', href: '#for-business', icon: 'file' },
          ],
        },
        { label: 'Travel Services', href: '#for-business', icon: 'route', children: travelServices },
        { label: 'Insurance Services', href: '#for-business', icon: 'shield', children: insurance },
        {
          label: 'Utility Bill Payments',
          href: '#for-business',
          icon: 'wallet',
          children: [
            { label: 'Bharat Bill Payment System (BBPS)', href: '#for-business', icon: 'wallet' },
            { label: 'Recharge', href: '#for-business', icon: 'phone' },
          ],
        },
        { label: 'Credit Card Bill Payment', href: '#for-business', icon: 'wallet' },
        { label: 'PAN Card Services', href: '#for-business', icon: 'file' },
    ],
  },
  { label: 'Travel Package', href: '#services' },
  { label: 'Loans', children: loans },
  {
    label: 'Company',
    children: [
        { label: 'About Us', href: '#contact', icon: 'building' },
        { label: 'Our Team', href: '#contact', icon: 'users' },
        { label: 'Awards', href: '#contact', icon: 'spark' },
        { label: 'News & Media', href: '#insights', icon: 'file' },
    ],
  },
  {
    label: 'Investor Relations',
    children: [
        {
          label: 'Management',
          href: '#for-business',
          children: [
            { label: 'Details of Board', href: '#for-business' },
            { label: 'KMP & SMP', href: '#for-business' },
            { label: 'Committees', href: '#for-business' },
          ],
        },
        { label: 'Promoters Message', href: '#for-business' },
        { label: 'Shareholding Information', href: '#for-business' },
        { label: 'Financial Results', href: '#for-business' },
        { label: 'Corporate Policies', href: '#for-business' },
        { label: 'Annual Report', href: '#for-business' },
        { label: 'IPO', href: '#for-business' },
        { label: 'Investor Grievances', href: '#for-business' },
        { label: 'Group Company', href: '#for-business' },
        { label: 'Subsidiary Company', href: '#for-business' },
        { label: 'Corporate Information', href: '#for-business' },
        { label: 'Details of RTA', href: '#for-business' },
        {
          label: 'Others',
          href: '#for-business',
          children: [
            { label: 'Material Creditors', href: '#for-business' },
            { label: 'Material Contracts', href: '#for-business' },
            { label: 'Material Documents', href: '#for-business' },
          ],
        },
    ],
  },
  {
    label: 'Corporate Governance',
    children: [
        {
          label: 'General Meeting',
          href: '#for-business',
          children: [
            { label: 'Annual General Meeting', href: '#for-business' },
            { label: 'Extraordinary General Meeting', href: '#for-business' },
          ],
        },
        { label: 'Charter Documents', href: '#for-business' },
        {
          label: 'Contact Details of KMP Responsible for Determining Materiality',
          href: '#for-business',
        },
    ],
  },
  { label: 'Blog', href: '#insights' },
  { label: 'Contact Us', href: '#contact' },
]

export function Icon({ name, className = '' }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.6"
      viewBox="0 0 24 24"
    >
      <path d={iconPaths[name]} />
    </svg>
  )
}

function Chevron({ className = '' }: ChevronProps) {
  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 16 16">
      <path d="m4 6 4 4 4-4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
    </svg>
  )
}

function MenuLinks({
  items,
  idPrefix,
  submenuSide,
  onNavigate,
}: MenuLinksProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <ul className="grid gap-1">
      {items.map((item, index) => {
        const hasChildren = Boolean(item.children?.length)
        const isOpen = openIndex === index
        const submenuId = `${idPrefix}-${index}-submenu`

        return (
          <li
            className="relative"
            key={item.label}
            onPointerEnter={(event) => {
              if (hasChildren && event.pointerType === 'mouse') setOpenIndex(index)
            }}
            onPointerLeave={(event) => {
              if (hasChildren && event.pointerType === 'mouse') setOpenIndex(null)
            }}
          >
            {hasChildren ? (
              <>
                <button
                  aria-controls={submenuId}
                  aria-expanded={isOpen}
                  className="flex min-h-11 w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-base text-slate-700 transition hover:bg-teal-50 hover:text-teal-800 focus-visible:outline-2 focus-visible:outline-teal-600"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  type="button"
                >
                  {item.icon && <Icon className="size-5 shrink-0 text-slate-500" name={item.icon} />}
                  <span>{item.label}</span>
                  <Chevron
                    className={`ml-auto size-4 shrink-0 transition-transform ${isOpen ? 'rotate-0' : '-rotate-90'}`}
                  />
                </button>
                <div
                  className={`static mt-1 rounded-xl border-l border-slate-200 pl-2 xl:absolute xl:top-0 xl:mt-0 xl:w-60 xl:border xl:border-slate-100 xl:bg-white xl:p-2 xl:shadow-xl ${submenuSide === 'left' ? 'xl:right-full' : 'xl:left-full'}`}
                  hidden={!isOpen}
                  id={submenuId}
                >
                  <MenuLinks
                    idPrefix={submenuId}
                    items={item.children ?? []}
                    submenuSide={submenuSide}
                    onNavigate={onNavigate}
                  />
                </div>
              </>
            ) : (
              <a
                className="flex min-h-11 items-center gap-3 rounded-lg px-3 py-2 text-base text-slate-700 transition hover:bg-teal-50 hover:text-teal-800 focus-visible:outline-2 focus-visible:outline-teal-600"
                href={item.href}
                onClick={onNavigate}
              >
                {item.icon && <Icon className="size-5 shrink-0 text-slate-500" name={item.icon} />}
                <span>{item.label}</span>
              </a>
            )}
          </li>
        )
      })}
    </ul>
  )
}

function Header() {
  const [activeMenu, setActiveMenu] = useState<number | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setActiveMenu(null)
        setMobileMenuOpen(false)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  function closeMenus() {
    setActiveMenu(null)
    setMobileMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-sky-100/80 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto max-w-[1800px] px-4 py-3 sm:px-6 lg:px-8">
        <div className="relative flex min-h-16 items-center justify-between rounded-full border border-sky-100 bg-white px-4 shadow-sm sm:px-6">
          <a
            aria-label="Mythri home"
            className="inline-flex shrink-0 items-center gap-2.5"
            href="#home"
            onClick={closeMenus}
          >
            <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-teal-500 to-blue-700 text-lg font-bold text-white shadow-sm">
              M
            </span>
            <span className="text-lg font-extrabold tracking-[0.12em] text-slate-800">
              MYTHRI<span className="text-teal-600">.</span>
            </span>
          </a>

          <button
            aria-controls="primary-nav"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="grid size-10 place-items-center rounded-xl border border-slate-200 text-slate-700 xl:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            type="button"
          >
            <span className="grid gap-1">
              <span className={`h-0.5 w-5 rounded bg-current transition ${mobileMenuOpen ? 'translate-y-1.5 rotate-45' : ''}`} />
              <span className={`h-0.5 w-5 rounded bg-current transition ${mobileMenuOpen ? 'opacity-0' : ''}`} />
              <span className={`h-0.5 w-5 rounded bg-current transition ${mobileMenuOpen ? '-translate-y-1.5 -rotate-45' : ''}`} />
            </span>
          </button>

          <nav
            aria-label="Main navigation"
            className={`${mobileMenuOpen ? 'absolute left-0 right-0 top-[calc(100%+0.65rem)] flex max-h-[calc(100vh-6rem)] flex-col overflow-y-auto rounded-2xl border border-slate-200 bg-white p-3 shadow-xl' : 'hidden'} xl:static xl:flex xl:max-h-none xl:flex-1 xl:flex-row xl:items-center xl:justify-center xl:gap-2 xl:overflow-visible xl:border-0 xl:bg-transparent xl:p-0 xl:shadow-none`}
            id="primary-nav"
          >
            <div className="flex flex-col gap-1 xl:flex-1 xl:flex-row xl:items-center xl:justify-center xl:gap-0">
              {navigation.map((item, index) => {
                const isOpen = activeMenu === index
                const menuId = `nav-menu-${index}`

                return (
                  <div
                    className="relative"
                    key={item.label}
                    onPointerEnter={(event) => {
                      if (item.children && event.pointerType === 'mouse') setActiveMenu(index)
                    }}
                    onPointerLeave={(event) => {
                      if (item.children && event.pointerType === 'mouse') setActiveMenu(null)
                    }}
                  >
                    {item.children ? (
                      <>
                        <button
                          aria-controls={menuId}
                          aria-expanded={isOpen}
                          className={`flex min-h-11 w-full items-center justify-between gap-1.5 rounded-lg px-3 text-sm font-medium transition hover:bg-teal-50 hover:text-teal-800 focus-visible:outline-2 focus-visible:outline-teal-600 xl:w-auto xl:whitespace-nowrap xl:px-1.5 xl:text-sm 2xl:px-2 2xl:text-base ${isOpen ? 'bg-teal-50 text-teal-800' : 'text-slate-700'}`}
                          onClick={() => setActiveMenu(isOpen ? null : index)}
                          type="button"
                        >
                          {item.label}
                          <Chevron className={`size-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                        </button>
                        <div
                          className="static mt-1 max-h-[70vh] w-full overflow-y-auto rounded-xl border-l border-slate-200 pl-2 xl:absolute xl:left-0 xl:top-full xl:mt-0 xl:max-h-none xl:w-72 xl:overflow-visible xl:border xl:border-slate-100 xl:bg-white xl:p-2 xl:shadow-xl"
                          hidden={!isOpen}
                          id={menuId}
                        >
                          <MenuLinks
                            idPrefix={menuId}
                            items={item.children}
                            submenuSide={index >= 4 ? 'left' : 'right'}
                            onNavigate={closeMenus}
                          />
                        </div>
                      </>
                    ) : (
                      <a
                        className={`flex min-h-11 items-center rounded-lg px-3 text-sm font-medium transition hover:bg-teal-50 hover:text-teal-800 focus-visible:outline-2 focus-visible:outline-teal-600 xl:whitespace-nowrap xl:px-1.5 xl:text-sm 2xl:px-2 2xl:text-base ${item.label === 'Home' ? 'text-teal-700' : 'text-slate-700'}`}
                        href={item.href}
                        onClick={closeMenus}
                      >
                        {item.label}
                      </a>
                    )}
                  </div>
                )
              })}
            </div>

            <a
              className="mt-2 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo-700 to-teal-600 px-5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md xl:mt-0 xl:px-4 xl:text-xs 2xl:px-5 2xl:text-sm"
              href="#contact"
              onClick={closeMenus}
            >
              Login <span aria-hidden="true">↗</span>
            </a>
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header
