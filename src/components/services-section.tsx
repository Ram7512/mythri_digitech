import { useEffect, useRef, useState } from 'react'
import { serviceGroups } from '../data/services'
import type { CarouselArrowProps, ServiceGroup } from '../types/services'
import { Icon } from './header'

function ArrowIcon({ direction }: CarouselArrowProps) {
  return (
    <svg
      aria-hidden="true"
      className={`size-5 transition-transform duration-300 ${
        direction === 'left' ? 'group-hover:-translate-x-0.5' : 'group-hover:translate-x-0.5'
      }`}
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        d={direction === 'left' ? 'm15 18-6-6 6-6' : 'm9 18 6-6-6-6'}
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
      />
    </svg>
  )
}

function ServicesSection() {
  const [activeGroup, setActiveGroup] = useState<ServiceGroup>('Businesses')
  const [autoplayPaused, setAutoplayPaused] = useState(false)
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const track = cardsRef.current
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!track || autoplayPaused || prefersReducedMotion) return

    const intervalId = window.setInterval(() => {
      if (document.visibilityState !== 'visible') return

      const maxScroll = track.scrollWidth - track.clientWidth
      if (maxScroll <= 2) return

      const firstCard = track.firstElementChild
      const step = firstCard instanceof HTMLElement ? firstCard.offsetWidth + 20 : 320
      const nextPosition = track.scrollLeft + step

      track.scrollTo({
        left: nextPosition >= maxScroll - 2 ? 0 : nextPosition,
        behavior: 'smooth',
      })
    }, 3500)

    return () => window.clearInterval(intervalId)
  }, [activeGroup, autoplayPaused])

  function changeGroup(group: ServiceGroup) {
    setActiveGroup(group)
    cardsRef.current?.scrollTo({ left: 0, behavior: 'smooth' })
  }

  function scrollCards(direction: -1 | 1) {
    const firstCard = cardsRef.current?.firstElementChild
    const step = firstCard instanceof HTMLElement ? firstCard.offsetWidth + 20 : 320
    cardsRef.current?.scrollBy({ left: direction * step, behavior: 'smooth' })
  }

  return (
    <section
      className="relative isolate scroll-mt-24 overflow-hidden bg-[linear-gradient(135deg,#f8fcfb_0%,#e8f6f4_48%,#f4f8ff_100%)] px-5 py-16 sm:px-8 lg:px-12 lg:py-20"
      id="services"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -right-36 -top-44 z-0 size-[30rem] rounded-full bg-white/70 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-48 -left-40 z-0 size-[28rem] rounded-full bg-teal-100/70 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-9 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span aria-hidden="true" className="mb-4 block h-1 w-12 rounded-full bg-gradient-to-r from-indigo-700 to-teal-500" />
            <h2 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">Our Services</h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:pb-0.5">
            <div
              aria-label="Choose a service group"
              className="inline-flex items-center gap-1 rounded-full border border-white/90 bg-white/65 p-1.5 shadow-sm shadow-slate-900/5 backdrop-blur-xl"
              role="tablist"
            >
              {(['Prime Customer', 'Businesses'] as const).map((group) => (
                <button
                  aria-controls="services-carousel"
                  aria-selected={activeGroup === group}
                  className={`min-h-11 min-w-[8.75rem] rounded-full px-4 text-sm font-medium transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
                    activeGroup === group
                      ? 'bg-gradient-to-r from-indigo-700 to-teal-600 text-white shadow-[0_6px_18px_-8px_rgba(15,118,110,0.85)]'
                      : 'text-slate-600 hover:bg-white hover:text-teal-800'
                  }`}
                  id={`services-tab-${group === 'Businesses' ? 'businesses' : 'prime-customer'}`}
                  key={group}
                  onClick={() => changeGroup(group)}
                  role="tab"
                  type="button"
                >
                  {group}
                </button>
              ))}
            </div>

            <div aria-label="Scroll services" className="flex items-center gap-2">
              <button
                aria-label="Scroll services left"
                className="group grid size-11 place-items-center rounded-full border border-white/90 bg-white/70 text-slate-700 shadow-sm shadow-slate-900/5 backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:border-teal-200 hover:bg-white hover:text-teal-700 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                onClick={() => scrollCards(-1)}
                type="button"
              >
                <ArrowIcon direction="left" />
              </button>
              <button
                aria-label="Scroll services right"
                className="group grid size-11 place-items-center rounded-full border border-white/90 bg-white/70 text-slate-700 shadow-sm shadow-slate-900/5 backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:border-teal-200 hover:bg-white hover:text-teal-700 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                onClick={() => scrollCards(1)}
                type="button"
              >
                <ArrowIcon direction="right" />
              </button>
            </div>
          </div>
        </div>

        <div
          aria-labelledby={`services-tab-${activeGroup === 'Businesses' ? 'businesses' : 'prime-customer'}`}
          className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain scroll-smooth px-0.5 pb-7 pt-2"
          id="services-carousel"
          onBlur={(event) => {
            const nextFocusedElement = event.relatedTarget
            if (!(nextFocusedElement instanceof Node) || !event.currentTarget.contains(nextFocusedElement)) {
              setAutoplayPaused(false)
            }
          }}
          onFocus={() => setAutoplayPaused(true)}
          onPointerEnter={() => setAutoplayPaused(true)}
          onPointerLeave={() => setAutoplayPaused(false)}
          ref={cardsRef}
          role="tabpanel"
          tabIndex={0}
        >
          {serviceGroups[activeGroup].map((service, index) => (
            <article
              className={`service-card-enter group relative flex min-h-[340px] w-[18rem] shrink-0 snap-start flex-col overflow-hidden rounded-[1.75rem] border border-white/80 p-7 shadow-[0_12px_35px_-18px_rgba(15,23,42,0.18)] backdrop-blur transition duration-500 hover:-translate-y-1.5 hover:border-teal-200 hover:shadow-[0_22px_55px_-24px_rgba(15,118,110,0.3)] sm:w-[19rem] sm:p-8 ${
                index % 2 === 0
                  ? 'bg-gradient-to-br from-white via-white/95 to-teal-50/90'
                  : 'bg-gradient-to-br from-white via-sky-50/90 to-cyan-50/80'
              }`}
              key={`${activeGroup}-${service.title}`}
              style={{ animationDelay: `${index * 55}ms` }}
            >
              <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 size-52 rounded-full bg-teal-200/40 blur-3xl transition duration-700 group-hover:scale-125 group-hover:bg-cyan-200/60" />
              <div aria-hidden="true" className="pointer-events-none absolute -right-14 -top-20 size-48 rounded-full border border-teal-900/10 transition duration-700 group-hover:rotate-12 group-hover:scale-110" />
              <div aria-hidden="true" className="pointer-events-none absolute -right-8 -top-14 size-36 rounded-full border border-teal-900/10" />
              <span className="relative mt-12 grid size-20 place-items-center rounded-[1.4rem] border border-white/90 bg-white/75 text-slate-800 shadow-[0_10px_26px_-14px_rgba(15,118,110,0.55)] backdrop-blur transition duration-500 group-hover:rotate-3 group-hover:scale-105 group-hover:shadow-teal-900/20">
                <Icon className="size-16 transition-transform duration-500 group-hover:scale-105" name={service.icon} />
              </span>
              <h3 className="relative mt-6 text-xl font-semibold leading-snug tracking-tight text-slate-900">{service.title}</h3>
              <p className="relative mt-3 text-sm leading-6 text-slate-600">{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ServicesSection
