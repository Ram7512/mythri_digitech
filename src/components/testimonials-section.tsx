import { type ReactNode } from 'react'
import type { Testimonial } from '../types/community'

type TestimonialsSectionProps = {
  cards: ReactNode
}

export default function TestimonialsSection({ cards }: TestimonialsSectionProps) {
  return (
    <section aria-labelledby="testimonials-heading" className="bg-linear-to-br from-[#ecf6f5] to-[#f5f4f0] pt-[clamp(3.5rem,4.6vw,5.5rem)] pb-[clamp(3rem,4.25vw,5rem)] font-['Times_New_Roman',serif]">
      <div className="mx-auto w-[90%] max-w-[1710px]">
        <h2 className="text-center text-[clamp(2rem,2.65vw,3.125rem)] leading-[1.12] font-bold" id="testimonials-heading">Voices from Every Corner We Serve</h2>
        <div className="mt-[clamp(2.5rem,3.3vw,4rem)] grid animate-testimonial-fade grid-cols-1 gap-6 motion-reduce:animate-none md:grid-cols-3 md:gap-[2vw]">
          {cards}
        </div>
      </div>
    </section>
  )
}

export function TestimonialCard({ item }: { item: Testimonial }) {
  return (
    <figure className="flex min-w-0 flex-col">
      <div className="relative flex flex-1 flex-col rounded-[25px] border-2 border-yellow-400 bg-white p-[clamp(1.5rem,2vw,2.375rem)] shadow-[0_8px_45px_#253f4912] after:absolute after:top-full after:left-[8%] after:border-x-[19px] after:border-t-[21px] after:border-x-transparent after:border-t-yellow-400">
        <span aria-hidden="true" className="ml-auto grid size-[clamp(2.5rem,3vw,3.5rem)] place-items-center rounded-full bg-[#eaf4f5] text-3xl leading-none font-bold text-[#167d83]">“</span>
        <div aria-label="5 out of 5 stars" className="mt-[clamp(1.25rem,1.8vw,2.125rem)] text-[clamp(1.25rem,1.5vw,1.75rem)] tracking-[.12em] text-[#b77900]" role="img">★★★★★</div>
        <blockquote className="mt-4 text-[clamp(1rem,1.05vw,1.25rem)] leading-[1.9] text-[#52617a]">{item.text}</blockquote>
      </div>
      <figcaption className="mt-[clamp(1.875rem,2vw,2.375rem)] ml-[5.7%] flex items-center gap-[clamp(.75rem,1vw,1.25rem)] text-[clamp(1.125rem,1.25vw,1.5rem)] font-bold text-[#232626]">
        <img alt="" className="size-[clamp(3.375rem,4.85vw,5.75rem)] shrink-0 rounded-full border-[5px] border-white bg-teal-100 object-cover shadow-[0_6px_20px_#0002]" decoding="async" loading="lazy" src={item.image} />
        {item.name}
      </figcaption>
    </figure>
  )
}
