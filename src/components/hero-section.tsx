import { useEffect, useState } from 'react'
import { heroSlides } from '../data/home'

function ArrowIcon({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg
      aria-hidden="true"
      className={`size-5 ${direction === 'left' ? 'rotate-180' : ''}`}
      fill="none"
      viewBox="0 0 24 24"
    >
      <path d="M5 12h14m-5-5 5 5-5 5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
    </svg>
  )
}

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % heroSlides.length)
    }, 6000)

    return () => window.clearInterval(timer)
  }, [activeIndex])

  function showSlide(index: number) {
    setActiveIndex((index + heroSlides.length) % heroSlides.length)
  }

  const activeSlide = heroSlides[activeIndex]

  return (
    <section className="relative isolate overflow-hidden bg-white" id="home">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-16 size-[28rem] rounded-full bg-sky-100/70 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-36 -top-32 size-[34rem] rounded-full bg-amber-100/50 blur-3xl" />

      <div className="relative mx-auto grid min-h-[640px] max-w-[1400px] items-center gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[0.88fr_1.12fr] lg:px-12 lg:py-20">
        <div className="relative z-10 max-w-xl text-slate-900">
          <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.24em] text-blue-700">
            <span className="h-px w-8 bg-amber-500" />
            {activeSlide.eyebrow}
          </p>
          <h1
            className="hero-title-enter text-4xl font-semibold leading-[1.08] tracking-[-0.035em] sm:text-5xl lg:text-[4.25rem]"
            key={`title-${activeIndex}`}
          >
            {activeSlide.title}
            <span className="mt-2 block bg-gradient-to-r from-sky-500 to-blue-800 bg-clip-text text-transparent">{activeSlide.highlight}</span>
          </h1>
          <p
            className="hero-copy-enter mt-6 max-w-lg text-base leading-7 text-slate-600 sm:text-lg"
            key={`copy-${activeIndex}`}
          >
            {activeSlide.description}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              className="inline-flex min-h-13 items-center gap-3 rounded-full bg-gradient-to-r from-sky-500 to-blue-800 px-6 text-sm font-bold text-white shadow-lg shadow-blue-900/20 transition hover:-translate-y-1 hover:shadow-xl"
              href={activeSlide.primaryHref}
            >
              {activeSlide.primaryLabel} <span aria-hidden="true">↗</span>
            </a>
            <a
              className="inline-flex min-h-13 items-center rounded-full border border-blue-200 bg-white/70 px-6 text-sm font-semibold text-blue-900 backdrop-blur transition hover:border-blue-400 hover:bg-blue-50"
              href={activeSlide.secondaryHref}
            >
              {activeSlide.secondaryLabel}
            </a>
          </div>

          <div className="mt-10 flex items-center gap-4">
            <button
              aria-label="Previous slide"
              className="grid size-11 place-items-center rounded-full border border-blue-200 bg-white text-blue-800 shadow-sm transition hover:border-blue-500 hover:bg-blue-50"
              onClick={() => showSlide(activeIndex - 1)}
              type="button"
            >
              <ArrowIcon direction="left" />
            </button>
            <button
              aria-label="Next slide"
              className="grid size-11 place-items-center rounded-full border border-blue-200 bg-white text-blue-800 shadow-sm transition hover:border-blue-500 hover:bg-blue-50"
              onClick={() => showSlide(activeIndex + 1)}
              type="button"
            >
              <ArrowIcon direction="right" />
            </button>
            <div aria-label="Choose a hero slide" className="ml-2 flex items-center gap-2" role="tablist">
              {heroSlides.map((slide, index) => (
                <button
                  aria-label={`Show ${slide.title} slide`}
                  aria-selected={index === activeIndex}
                  className={`h-1.5 rounded-full transition-all ${
                    index === activeIndex ? 'w-10 bg-blue-700' : 'w-4 bg-blue-200 hover:bg-blue-400'
                  }`}
                  key={slide.title}
                  onClick={() => showSlide(index)}
                  role="tab"
                  type="button"
                />
              ))}
            </div>
          </div>
        </div>

        <div className="relative min-h-[420px] lg:min-h-[520px]" aria-label="Featured services carousel">
          <div aria-hidden="true" className="absolute inset-5 rounded-[2rem] bg-gradient-to-br from-sky-100 via-white to-amber-100/70" />
          {heroSlides.map((slide, index) => (
            <article
              aria-hidden={index !== activeIndex}
              className={`absolute inset-0 flex items-end transition-all duration-700 ${
                index === activeIndex
                  ? 'translate-x-0 scale-100 opacity-100'
                  : index < activeIndex
                    ? '-translate-x-12 scale-95 opacity-0'
                    : 'translate-x-12 scale-95 opacity-0'
              }`}
              key={slide.image}
            >
              <div className="relative h-[420px] w-full overflow-hidden rounded-[2rem] border border-white shadow-2xl shadow-blue-950/15 sm:h-[500px] lg:h-[520px]">
                <img
                  alt={slide.imageAlt}
                  className="size-full object-cover"
                  loading={index === 0 ? 'eager' : 'lazy'}
                  src={slide.image}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/5 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                  <div className="max-w-md rounded-2xl border border-white/20 bg-slate-950/55 p-5 backdrop-blur-md">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-300">{slide.cardLabel}</p>
                    <p className="mt-2 text-xl font-semibold text-white">{slide.cardTitle}</p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
