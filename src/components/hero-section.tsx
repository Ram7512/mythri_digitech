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
    <section className="relative isolate overflow-hidden bg-slate-950" id="home">
      <div className="absolute inset-0">
        {heroSlides.map((slide, index) => (
          <img
            alt=""
            aria-hidden="true"
            className={`absolute inset-0 size-full object-cover transition-all duration-1000 ${
              index === activeIndex ? 'scale-100 opacity-30' : 'scale-105 opacity-0'
            }`}
            key={slide.image}
            loading={index === 0 ? 'eager' : 'lazy'}
            src={slide.image}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/95 to-slate-950/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-slate-950/20" />
      </div>

      <div className="relative mx-auto grid min-h-[680px] max-w-[1400px] items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[0.88fr_1.12fr] lg:px-12 lg:py-20">
        <div className="relative z-10 max-w-xl text-white">
          <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.24em] text-teal-300">
            <span className="h-px w-8 bg-teal-300" />
            {activeSlide.eyebrow}
          </p>
          <h1
            className="hero-title-enter text-4xl font-semibold leading-[1.08] tracking-[-0.035em] sm:text-5xl lg:text-[4.25rem]"
            key={`title-${activeIndex}`}
          >
            {activeSlide.title}
            <span className="mt-2 block text-teal-300">{activeSlide.highlight}</span>
          </h1>
          <p
            className="hero-copy-enter mt-6 max-w-lg text-base leading-7 text-slate-200 sm:text-lg"
            key={`copy-${activeIndex}`}
          >
            {activeSlide.description}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              className="inline-flex min-h-13 items-center gap-3 rounded-full bg-white px-6 text-sm font-bold text-slate-950 shadow-xl transition hover:-translate-y-1 hover:bg-teal-50"
              href={activeSlide.primaryHref}
            >
              {activeSlide.primaryLabel} <span aria-hidden="true">↗</span>
            </a>
            <a
              className="inline-flex min-h-13 items-center rounded-full border border-white/25 px-6 text-sm font-semibold text-white backdrop-blur transition hover:border-white/60 hover:bg-white/10"
              href={activeSlide.secondaryHref}
            >
              {activeSlide.secondaryLabel}
            </a>
          </div>

          <div className="mt-10 flex items-center gap-4">
            <button
              aria-label="Previous slide"
              className="grid size-11 place-items-center rounded-full border border-white/20 text-white transition hover:border-teal-300 hover:text-teal-300"
              onClick={() => showSlide(activeIndex - 1)}
              type="button"
            >
              <ArrowIcon direction="left" />
            </button>
            <button
              aria-label="Next slide"
              className="grid size-11 place-items-center rounded-full border border-white/20 text-white transition hover:border-teal-300 hover:text-teal-300"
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
                    index === activeIndex ? 'w-10 bg-teal-300' : 'w-4 bg-white/35 hover:bg-white/70'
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
              <div className="relative h-[420px] w-full overflow-hidden rounded-[2rem] border border-white/15 shadow-2xl shadow-black/30 sm:h-[500px] lg:h-[520px]">
                <img
                  alt={slide.imageAlt}
                  className="size-full object-cover"
                  loading={index === 0 ? 'eager' : 'lazy'}
                  src={slide.image}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/5 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                  <div className="max-w-md rounded-2xl border border-white/20 bg-slate-950/55 p-5 backdrop-blur-md">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-300">{slide.cardLabel}</p>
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
