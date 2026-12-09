import { useState, type ReactNode } from 'react'
import buildings from '../assets/home/faq-buildings.png'
import type { FaqCategory, FaqEntry } from '../types/community'

type FaqSectionProps = {
  categories: FaqCategory[]
  renderQuestions: (entries: FaqEntry[]) => ReactNode
}

const heading = 'text-[clamp(2rem,2.65vw,3.125rem)] leading-[1.12] font-bold'
const serif = "font-['Times_New_Roman',serif]"
const faqContainer = 'mx-auto w-[84%] max-w-[1596px]'

export default function FaqSection({ categories, renderQuestions }: FaqSectionProps) {
  const [category, setCategory] = useState(categories[0]?.name ?? '')
  const [search, setSearch] = useState('')
  const query = search.trim().toLowerCase()
  const questions = query
    ? categories.flatMap(({ entries }) => entries).filter(([question, answer]) => `${question} ${answer}`.toLowerCase().includes(query))
    : categories.find(({ name }) => name === category)?.entries ?? []

  return (
    <section className="scroll-mt-24 bg-white" id="faq">
      <div className="relative isolate overflow-hidden bg-[#0a5273] py-[clamp(3rem,3.58vw,4.25rem)] text-white">
        <img alt="" className="absolute inset-0 -z-10 size-full object-cover object-right opacity-90 lg:left-auto lg:w-[70%] lg:mask-[linear-gradient(to_right,transparent,black_20%)]" src={buildings} />
        <div className={`${faqContainer} ${serif}`}>
          <h2 className={heading}>Frequently Asked Questions</h2>
          <p className="mt-4 text-[clamp(1rem,1.12vw,1.3125rem)]">Find answers to all your questions about Mythri Digitech.</p>
        </div>
      </div>
      <div className={`${faqContainer} pt-[clamp(2rem,2.8vw,3.35rem)] pb-[clamp(3rem,3.95vw,4.7rem)] font-[Arial,sans-serif]`}>
        <label className="ml-auto flex w-full max-w-[375px] items-center border-b border-[#91a5bc] pb-2 text-[clamp(1rem,1vw,1.1875rem)] text-[#546d8b]">
          <span className="sr-only">Search FAQs</span>
          <input className="min-w-0 flex-1 p-1 pl-0 placeholder:text-[#546d8b]" onChange={(event) => setSearch(event.target.value)} placeholder="Looking for something?" type="search" value={search} />
          <span aria-hidden="true" className="pl-2">🔍</span>
        </label>
        <div aria-label="FAQ categories" className="mt-[clamp(1.5rem,2.5vw,3rem)] flex flex-wrap gap-x-[clamp(1rem,2.25vw,2.7rem)] border-b border-[#e2e8f0]" role="group">
          {categories.map(({ name }) => (
            <button aria-pressed={!query && category === name} className={`cursor-pointer border-b-4 px-1.5 pt-1 pb-3 text-[clamp(1rem,1.05vw,1.25rem)] ${!query && category === name ? 'border-[#0ea5e9] font-bold text-[#0089ca]' : 'border-transparent text-[#667a95]'}`} key={name} onClick={() => { setCategory(name); setSearch('') }} type="button">{name}</button>
          ))}
        </div>
        <div className="mt-[clamp(.5rem,.95vw,1.125rem)]">
          {renderQuestions(questions)}
          {!questions.length && <p className="py-8 text-slate-600" role="status">No matching questions found.</p>}
        </div>
      </div>
    </section>
  )
}

export function FaqQuestion({ entry: [question, answer] }: { entry: FaqEntry }) {
  return (
    <details className="group border-b border-[#e2e8f0]">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-[clamp(1.25rem,1.63vw,1.9375rem)] text-[clamp(1rem,1.25vw,1.5rem)] font-bold text-[#073557] [&::-webkit-details-marker]:hidden">
        {question}<span aria-hidden="true" className="shrink-0 text-lg text-[#07577a] group-open:rotate-180">∨</span>
      </summary>
      <p className="max-w-3xl pb-6 leading-relaxed text-slate-600">{answer}</p>
    </details>
  )
}
