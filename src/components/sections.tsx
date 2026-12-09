import { useEffect, useRef, useState } from 'react'
import { businessFeatures, insights, whyChooseChallenges, whyChooseFeatures } from '../data/home'
import { Icon } from './header'

export function WhyChooseUsSection() {
  const [activeFeatureIndex, setActiveFeatureIndex] = useState(0)
  const [hasEntered, setHasEntered] = useState(false)
  const sectionRef = useRef<HTMLElement | null>(null)
  const activeFeature = whyChooseFeatures[activeFeatureIndex]

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEntered(true)
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -80px 0px', threshold: 0.1 },
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="why-choose-background scroll-mt-24 overflow-hidden px-5 py-20 sm:px-8 lg:px-12 lg:py-24" id="how-it-works">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-end gap-6 md:grid-cols-[0.85fr_1.15fr] md:gap-12">
          <div className="relative pl-7">
            <span aria-hidden="true" className="absolute left-0 top-1 h-16 w-3 rounded-full border-l-2 border-blue-700 before:absolute before:left-[-2px] before:top-0 before:h-5 before:w-3 before:rounded-tl-full before:border-l-2 before:border-t-2 before:border-blue-700 after:absolute after:bottom-0 after:left-[-2px] after:h-5 after:w-3 after:rounded-bl-full after:border-b-2 after:border-l-2 after:border-blue-700" />
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-blue-800">Why choose Mythri</p>
            <h2 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">Financial services that feel closer.</h2>
            <span aria-hidden="true" className="mt-5 block h-1 w-20 rounded-full bg-gradient-to-r from-blue-800 via-sky-500 to-amber-400" />
          </div>
          <p className="max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
            We bring useful digital services to customers and local businesses with a more connected, approachable experience.
          </p>
        </div>

        <div className="mt-14">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-800">The everyday challenges</p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">What should be easier?</h3>
            </div>
            <span aria-hidden="true" className="hidden h-px flex-1 bg-blue-200/80 md:mb-2 md:ml-8 md:block" />
          </div>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {whyChooseChallenges.map((challenge, index) => (
              <article
                className={`group overflow-hidden rounded-3xl border border-blue-100/80 border-t-2 border-t-amber-400 bg-white shadow-[0_12px_36px_-26px_rgba(30,64,175,0.5)] transition duration-500 hover:-translate-y-1.5 hover:border-blue-200 hover:border-t-amber-500 hover:shadow-[0_24px_45px_-24px_rgba(30,64,175,0.32)] ${
                  hasEntered ? 'why-card-enter translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
                }`}
                key={challenge.title}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    alt={challenge.imageAlt}
                    className="size-full object-cover transition duration-700 group-hover:scale-105"
                    loading="lazy"
                    src={challenge.image}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                  <span className="absolute bottom-4 left-4 grid size-10 place-items-center rounded-full border border-white/60 bg-gradient-to-br from-amber-300 to-orange-400 text-sm font-bold text-blue-950 shadow-sm">
                    0{index + 1}
                  </span>
                </div>
                <div className="p-5">
                  <h4 className="text-lg font-semibold leading-6 text-slate-900">{challenge.title}</h4>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{challenge.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-20 grid items-center gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-800">Our approach</p>
            <h3 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">How Mythri makes a difference</h3>
            <p className="mt-4 leading-7 text-slate-600">Thoughtful technology and local support work together to make essential services easier to use.</p>
            <div className="mt-7 grid gap-2">
              {whyChooseFeatures.map((feature, index) => {
                const isActive = index === activeFeatureIndex

                return (
                  <button
                    aria-pressed={isActive}
                    className={`group flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition duration-300 ${
                      isActive
                          ? 'border-amber-300 bg-white shadow-[0_12px_30px_-24px_rgba(30,64,175,0.7)]'
                        : 'border-transparent hover:border-blue-100 hover:bg-white/70'
                    }`}
                    key={feature.title}
                    onClick={() => setActiveFeatureIndex(index)}
                    type="button"
                  >
                    <span className={`grid size-10 shrink-0 place-items-center rounded-xl transition ${isActive ? 'bg-gradient-to-br from-sky-500 to-blue-800 text-white shadow-sm shadow-blue-900/20' : 'bg-blue-100 text-blue-800'}`}>
                      <Icon className="size-5" name={feature.icon} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold text-slate-900">{feature.title}</span>
                      <span className={`mt-1 block text-sm leading-6 text-slate-600 ${isActive ? '' : 'hidden'}`}>{feature.text}</span>
                    </span>
                    <span aria-hidden="true" className={`mt-1 text-lg text-amber-600 transition-transform ${isActive ? 'translate-x-0 opacity-100' : '-translate-x-1 opacity-0'}`}>↗</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="relative min-h-[360px] overflow-hidden rounded-[2rem] border border-blue-200/70 bg-blue-950 shadow-[0_24px_70px_-35px_rgba(15,23,42,0.55)] sm:min-h-[480px]">
            <img
              alt={activeFeature.imageAlt}
              className="why-feature-image-enter absolute inset-0 size-full object-cover"
              key={activeFeature.image}
              src={activeFeature.image}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/10 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white sm:p-9">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-amber-200 backdrop-blur">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-amber-300" />
                A Mythri difference
              </span>
              <h4 className="mt-4 max-w-lg text-2xl font-semibold sm:text-3xl">{activeFeature.title}</h4>
              <p className="mt-2 max-w-lg text-sm leading-6 text-white/80 sm:text-base">{activeFeature.text}</p>
            </div>
            <div aria-hidden="true" className="absolute right-6 top-6 grid size-12 place-items-center rounded-2xl border border-amber-200/50 bg-white/15 text-amber-300 shadow-[0_0_30px_rgba(251,191,36,0.18)] backdrop-blur">
              <Icon className="size-6" name={activeFeature.icon} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function BusinessSection() {
  return (
    <section className="scroll-mt-24 overflow-hidden bg-slate-950 px-5 py-20 text-white sm:px-8 lg:px-12 lg:py-24" id="for-business">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-teal-300">For business</p>
          <h2 className="max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl">
            Give your team more room to focus on what matters.
          </h2>
          <p className="mt-5 max-w-xl leading-7 text-slate-300">
            Bring useful digital services closer to your customers with a considered experience that can grow alongside your organization.
          </p>
          <a className="mt-8 inline-flex min-h-12 items-center gap-3 rounded-full bg-white px-6 text-sm font-semibold text-slate-900 transition hover:bg-teal-50" href="#contact">
            Talk to our team <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {businessFeatures.map((item) => (
            <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-5" key={item.title}>
              <Icon className="size-6 text-teal-300" name={item.icon} />
              <h3 className="mt-4 font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function InsightsSection() {
  return (
    <section className="scroll-mt-24 bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-24" id="insights">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-teal-700">Ideas and insights</p>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">A little more clarity, one read at a time.</h2>
            <p className="mt-4 leading-7 text-slate-600">Thoughtful notes on making digital services work better in everyday life.</p>
          </div>
          <a className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-900" href="#contact">
            Visit the insights hub <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {insights.map((article) => (
            <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg" key={article.title}>
              <div className={`grid h-44 place-items-center bg-gradient-to-br ${article.tint}`}>
                <span className="grid size-16 place-items-center rounded-2xl bg-white/80 text-slate-700 shadow-sm">
                  <Icon className="size-8" name={article.icon} />
                </span>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between gap-3 text-xs">
                  <span className="font-semibold text-teal-700">{article.category}</span>
                  <span className="text-slate-500">{article.readTime}</span>
                </div>
                <h3 className="mt-4 text-lg font-semibold leading-7 text-slate-900">{article.title}</h3>
                <a className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-teal-700" href="#contact">
                  Read article <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ContactSection() {
  return (
    <section className="scroll-mt-24 px-5 py-16 sm:px-8 lg:px-12" id="contact">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-r from-indigo-800 via-indigo-700 to-teal-700 px-7 py-12 text-white sm:px-12 sm:py-16">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-200">Let's move forward</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Find the right service for your next step.</h2>
            <p className="mt-4 leading-7 text-white/75">Explore what Mythri can do for you, or get in touch with our team.</p>
          </div>
          <a className="inline-flex min-h-12 shrink-0 items-center gap-3 rounded-full bg-white px-6 text-sm font-semibold text-indigo-900 transition hover:bg-teal-50" href="#services">
            Browse services <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  )
}
