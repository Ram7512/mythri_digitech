import { useLayoutEffect, useRef, useState } from 'react'
import arif from '../assets/home/arif.png'
import anjali from '../assets/home/anjali.png'
import hemant from '../assets/home/hemant.png'
import business from '../assets/home/business.png'
import security from '../assets/home/security.png'
import banking from '../assets/home/banking.png'
import finance from '../assets/home/finance.png'
import buildings from '../assets/home/faq-buildings.png'
import india from '../assets/home/india.png'

const testimonials = [
  { name: 'Arif Sumra', image: arif, text: 'Finkeda Prime app bahut hi fast aur reliable hai. Iska interface use karne mein bahut aasaan hai aur transactions smoothly ho jati hain' },
  { name: 'Anjali Mehra', image: anjali, text: 'Finkeda Prime app is one of the most convenient and reliable payment apps. I also like that I can recharge my phone, pay bills, and manage different payments all in one place. Highly recommended!' },
  { name: 'Hemant Kohli', image: hemant, text: 'This app is very user friendly. It offers all utility services and loan options in one place making everything accessible in a single step. Truly an awesome app.' },
]

const articles = [
  { category: 'Business', title: 'Empowering Local Businesses', image: business, description: 'Local merchants can bring more everyday services to their customers by offering bill payments, recharges, and money transfers alongside their regular business.' },
  { category: 'Technology', title: 'Safe and Secure Transactions', image: security, description: 'Before confirming a digital payment, check the recipient and amount. Keep your PIN and one-time passwords private, and review your transaction history regularly.' },
  { category: 'Banking', title: 'Transforming Digital Banking', image: banking, description: 'Digital banking helps customers make payments, transfer money, and check balances through familiar channels, including participating neighborhood merchants.' },
  { category: 'Digital Finance', title: 'Building a Cashless Future', image: finance, description: 'Digital payments give customers more ways to pay and help merchants keep a record of transactions. Start with everyday purchases or bills and keep the payment confirmation for your records.' },
]

const faq = {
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

const heading = 'text-[clamp(2rem,2.65vw,3.125rem)] leading-[1.12] font-bold'
const serif = "font-['Times_New_Roman',serif]"
const container = 'mx-auto w-[90%] max-w-[1710px]'
const faqContainer = 'mx-auto w-[84%] max-w-[1596px]'

export function TestimonialsSection() {
  const [first, setFirst] = useState(0)

  return (
    <section aria-labelledby="testimonials-heading" className={`${serif} bg-linear-to-br from-[#eaf4f3] to-[#f3f2ef] pt-[clamp(3.5rem,4.6vw,5.5rem)] pb-[clamp(3rem,4.25vw,5rem)]`}>
      <div className={container}>
        <h2 className={`${heading} text-center`} id="testimonials-heading">Voices from Every Corner We Serve</h2>
        <div className="mt-[clamp(2.5rem,3.3vw,4rem)] grid gap-[2vw] lg:grid-cols-3">
          {testimonials.map((_, index) => {
            const { name, image, text } = testimonials[(first + index) % testimonials.length]
            return (
              <figure className={index ? 'hidden lg:flex lg:flex-col' : 'flex flex-col'} key={name}>
                <blockquote className="relative flex-1 min-h-[clamp(17rem,19.6vw,23.3125rem)] rounded-[25px] bg-white p-[clamp(1.5rem,2vw,2.375rem)] shadow-[0_8px_45px_#253f4912] after:absolute after:top-full after:left-[8%] after:border-x-[23px] after:border-t-[25px] after:border-x-transparent after:border-t-white">
                  <span aria-hidden="true" className="ml-auto grid size-[clamp(2.5rem,3vw,3.5rem)] place-items-center rounded-full bg-[#e7f1f2] pt-2 text-4xl leading-none font-bold text-[#147b83]">“</span>
                  <div aria-label="5 out of 5 stars" className="mt-[clamp(1.25rem,1.8vw,2.125rem)] text-[clamp(1.25rem,1.5vw,1.75rem)] tracking-[.12em] text-[#ffb900]">★★★★★</div>
                  <p className="mt-4 text-[clamp(1rem,1.05vw,1.25rem)] leading-[1.9] text-[#53627b]">{text}</p>
                </blockquote>
                <figcaption className="mt-[clamp(1.875rem,2vw,2.375rem)] ml-[5.7%] flex items-center gap-[clamp(.75rem,1vw,1.25rem)] text-[clamp(1.125rem,1.25vw,1.5rem)] font-bold text-[#232626]">
                  <img alt="" className="size-[clamp(3.375rem,4.85vw,5.75rem)] rounded-full border-[5px] border-white object-cover shadow-[0_6px_20px_#0002]" src={image} />
                  {name}
                </figcaption>
              </figure>
            )
          })}
        </div>
        <div aria-label="Choose a testimonial" className="mt-[clamp(2rem,2.45vw,3rem)] flex justify-center gap-2.5">
          {testimonials.map(({ name }, index) => (
            <button aria-label={name} aria-pressed={first === index} className="grid h-4 cursor-pointer place-items-center" key={name} onClick={() => setFirst(index)} type="button">
              <span className={`h-[11px] rounded-full transition-[width,background-color] ${first === index ? 'w-10 bg-[#147a80]' : 'w-[11px] bg-[#b8c9d0]'}`} />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

export function InsightsSection() {
  const track = useRef<HTMLDivElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const [selected, setSelected] = useState<(typeof articles)[number] | null>(null)

  useLayoutEffect(() => {
    const scroller = track.current
    if (scroller && window.matchMedia('(min-width: 64rem)').matches) {
      scroller.scrollLeft = scroller.clientWidth * 0.159
    }
  }, [])

  return (
    <section className={`${serif} scroll-mt-24 bg-[#f1f7fb] pt-[clamp(4rem,6.6vw,7.875rem)] pb-[clamp(3.5rem,4.25vw,5rem)]`} id="insights">
      <div className={container}>
        <h2 className={`${heading} text-center`}>Explore Our Latest Blogs</h2>
        <div aria-hidden="true" className="mx-auto mt-5 h-[5px] w-[82px] rounded-full bg-[#06a8e6]" />
        <div aria-label="Scrollable blog articles" className="no-scrollbar mt-[clamp(2rem,2.65vw,3.125rem)] flex gap-[clamp(1rem,1.6vw,1.9rem)] overflow-x-auto focus-visible:outline-sky-600" ref={track} role="region" tabIndex={0}>
          {articles.map((article) => (
            <article className="flex w-[min(83%,24rem)] shrink-0 flex-col overflow-hidden rounded-[22px] bg-[#101e29] text-white lg:w-[32.16%]" key={article.title}>
              <img alt="" className="aspect-[110/63] w-full object-cover" src={article.image} />
              <div className="flex flex-1 flex-col px-[clamp(1.125rem,1.45vw,1.75rem)] pt-[clamp(1.5rem,2.4vw,2.875rem)] pb-[clamp(1rem,1.45vw,1.75rem)]">
                <p className="text-[clamp(.875rem,.95vw,1.125rem)] font-bold text-[#7ed9ff]">{article.category}</p>
                <h3 className="mt-3 text-[clamp(1.25rem,1.6vw,1.875rem)] leading-tight font-bold">{article.title}</h3>
                <button aria-label={`Read more about ${article.title}`} className="mt-auto flex w-full cursor-pointer items-center justify-between gap-3 pt-5 text-left font-sans text-[clamp(.875rem,1vw,1.1875rem)]" onClick={() => { setSelected(article); dialog.current?.showModal() }} type="button">
                  Read More <span aria-hidden="true" className="grid size-10 place-items-center rounded-full bg-[#09a6e1]">↗</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
      <dialog aria-labelledby="article-title" className="m-auto w-[min(90%,34rem)] rounded-3xl bg-white p-7 shadow-xl backdrop:bg-[#101e29]/60" ref={dialog}>
        <form className="mb-2 text-right" method="dialog"><button className="cursor-pointer rounded-full bg-sky-100 px-4 py-2 font-sans text-sm" type="submit">Close</button></form>
        <h3 className="text-3xl font-bold" id="article-title">{selected?.title}</h3>
        <p className="mt-4 text-lg leading-relaxed text-slate-700">{selected?.description}</p>
      </dialog>
    </section>
  )
}

export function FaqSection() {
  const [category, setCategory] = useState<keyof typeof faq>('General')
  const [search, setSearch] = useState('')
  const query = search.trim().toLowerCase()
  const questions = query
    ? Object.values(faq).flat().filter(([question, answer]) => `${question} ${answer}`.toLowerCase().includes(query))
    : faq[category]

  return (
    <section className="scroll-mt-24 bg-white" id="faq">
      <div className="relative isolate overflow-hidden bg-[#0a5273] py-[clamp(3rem,3.9vw,4.625rem)] text-white">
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
        <div aria-label="FAQ categories" className="mt-[clamp(1.5rem,2.5vw,3rem)] flex flex-wrap gap-x-[clamp(1rem,2.25vw,2.7rem)] border-b border-[#dbe5ef]" role="group">
          {(Object.keys(faq) as (keyof typeof faq)[]).map((name) => (
            <button aria-pressed={!query && category === name} className={`cursor-pointer border-b-4 px-1.5 pt-1 pb-3 text-[clamp(1rem,1.05vw,1.25rem)] ${!query && category === name ? 'border-[#0ea8e1] font-bold text-[#0089ca]' : 'border-transparent text-[#667a95]'}`} key={name} onClick={() => { setCategory(name); setSearch('') }} type="button">{name}</button>
          ))}
        </div>
        <div className="mt-[clamp(.5rem,.95vw,1.125rem)]">
          {questions.map(([question, answer]) => (
            <details className="group border-b border-[#dbe5ef]" key={question}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-[clamp(1.25rem,1.63vw,1.9375rem)] text-[clamp(1rem,1.25vw,1.5rem)] font-bold text-[#073557] [&::-webkit-details-marker]:hidden">
                {question}<span aria-hidden="true" className="shrink-0 text-lg text-[#07577a] group-open:rotate-180">⌄</span>
              </summary>
              <p className="max-w-3xl pb-6 leading-relaxed text-slate-600">{answer}</p>
            </details>
          ))}
          {!questions.length && <p className="py-8 text-slate-600" role="status">No matching questions found.</p>}
        </div>
      </div>
    </section>
  )
}

const metrics = [
  [{ icon: '🏪', value: '58,000+', label: 'Total Merchants' }, { icon: '🔄', value: '13,85,500+', label: 'Monthly Transactions' }],
  [{ icon: '💳', value: '₹5,000+', label: 'Average Transaction Value' }, { icon: '👥', value: '350+', label: 'Total Employees' }],
]

function ImpactMetrics({ items }: { items: (typeof metrics)[number] }) {
  return (
    <dl className="divide-y divide-[#b5e5fa]">
      {items.map(({ icon, value, label }) => (
        <div className="flex flex-col py-[clamp(1.5rem,2.25vw,2.7rem)] first:pt-0 last:pb-0 lg:last:pt-[4.4vw]" key={label}>
          <span aria-hidden="true" className="mx-auto grid size-[clamp(3.625rem,5vw,6rem)] place-items-center rounded-full border border-[#b5e5fa] bg-[#ddf1fc] text-[clamp(1.5rem,2.15vw,2.5rem)]">{icon}</span>
          <dt className="order-2 mt-3 text-[clamp(1rem,1.12vw,1.3125rem)] text-[#365775]">{label}</dt>
          <dd className={`${heading} order-1 mt-[clamp(1rem,1.8vw,2.125rem)] text-[#095b83]`}>{value}</dd>
        </div>
      ))}
    </dl>
  )
}

export function ImpactSection() {
  return (
    <section aria-labelledby="impact-heading" className={`${serif} bg-linear-to-br from-[#edf7fc] via-[#fbfdfd] to-[#dff1fc] py-[clamp(3.5rem,4.2vw,5rem)] text-center`}>
      <div className={container}>
        <p className="text-[clamp(.875rem,1vw,1.1875rem)] font-bold tracking-[.13em] text-[#0088c5] uppercase">Our Impact Across India</p>
        <h2 className={`${heading} mt-5`} id="impact-heading">Connecting India. Empowering Growth.</h2>
        <p className="mt-4 text-[clamp(1rem,1.12vw,1.3125rem)] text-[#54708f]">Building a stronger digital ecosystem, together.</p>
        <div className="mt-[clamp(2.5rem,6.65vw,7.9rem)] grid grid-cols-2 items-start gap-x-4 gap-y-9 lg:grid-cols-[1fr_2fr_1fr] lg:gap-x-[2%]">
          <ImpactMetrics items={metrics[0]} />
          <img alt="Map of India showing state boundaries" className="col-span-2 row-start-1 mx-auto w-full max-w-[610px] lg:col-span-1 lg:col-start-2" src={india} />
          <ImpactMetrics items={metrics[1]} />
        </div>
        <p className="mt-[clamp(2.5rem,3.8vw,4.5rem)] border-t border-[#b5e5fa] pt-7 text-[clamp(1.0625rem,1.25vw,1.5rem)] font-bold tracking-wider text-[#005c86]">One Nation. Endless Digital Possibilities.</p>
      </div>
    </section>
  )
}
