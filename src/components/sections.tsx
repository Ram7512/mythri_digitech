import { businessFeatures, insights, steps } from '../data/home'
import type { SectionHeadingProps } from '../types/home'
import { Icon } from './header'

function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
}: SectionHeadingProps) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <p className={`mb-3 text-xs font-bold uppercase tracking-[0.2em] ${light ? 'text-teal-300' : 'text-teal-700'}`}>
        {eyebrow}
      </p>
      <h2 className={`text-3xl font-semibold tracking-tight sm:text-4xl ${light ? 'text-white' : 'text-slate-900'}`}>
        {title}
      </h2>
      <p className={`mt-4 text-base leading-7 ${light ? 'text-slate-300' : 'text-slate-600'}`}>
        {description}
      </p>
    </div>
  )
}

export function ProcessSection() {
  return (
    <section className="scroll-mt-24 bg-slate-50 px-5 py-20 sm:px-8 lg:px-12 lg:py-24" id="how-it-works">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          description="A straightforward experience helps you spend less time figuring things out and more time moving ahead."
          eyebrow="A simple flow"
          title="Three steps to get going"
        />
        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <div className="relative rounded-3xl border border-slate-200 bg-white p-7 shadow-sm" key={step.number}>
              {index < steps.length - 1 && <div aria-hidden="true" className="absolute right-[-1.6rem] top-12 hidden h-px w-8 bg-teal-200 md:block" />}
              <span className="grid size-12 place-items-center rounded-2xl bg-teal-50 text-sm font-bold text-teal-800 ring-1 ring-teal-100">{step.number}</span>
              <h3 className="mt-6 text-xl font-semibold text-slate-900">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{step.description}</p>
            </div>
          ))}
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
