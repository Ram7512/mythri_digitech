import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import type { BlogArticle } from '../types/community'

type ArticleSelection = {
  id: string
  repeated: boolean
}

type BlogSectionProps = {
  articles: BlogArticle[]
  renderCards: (toggleArticle: (id: string) => void, repeated: boolean, expandedId?: string) => ReactNode
}

const articleParameter = 'blog'

function readSelection(): ArticleSelection | null {
  const id = new URLSearchParams(window.location.search).get(articleParameter)
  if (!id) return null

  const entry = window.history.state?.mythriBlog as ArticleSelection | undefined
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  return { id, repeated: !reducedMotion && entry?.id === id && entry.repeated }
}

export default function BlogSection({ articles, renderCards }: BlogSectionProps) {
  const track = useRef<HTMLDivElement>(null)
  const firstGroup = useRef<HTMLDivElement>(null)
  const savedScroll = useRef<number | null>(null)
  const [selection, setSelection] = useState(readSelection)
  const selected = articles.some(({ id }) => id === selection?.id) ? selection : null

  useLayoutEffect(() => {
    if (track.current && window.matchMedia('(min-width: 64rem)').matches) {
      track.current.scrollLeft = track.current.clientWidth * 0.159
    }
  }, [])

  useLayoutEffect(() => {
    const scroller = track.current
    const descriptions = firstGroup.current?.querySelectorAll<HTMLElement>('[data-blog-description]')
    if (!scroller || !descriptions?.length) return

    const updateHeight = () => {
      const height = Math.max(...Array.from(descriptions, (description) => description.offsetHeight))
      scroller.style.setProperty('--blog-description-height', `${height + 1}px`)
    }

    updateHeight()
    const observer = new ResizeObserver(updateHeight)
    descriptions.forEach((description) => observer.observe(description))
    return () => observer.disconnect()
  }, [articles])


  useEffect(() => {
    const syncArticle = () => setSelection(readSelection())
    window.addEventListener('popstate', syncArticle)
    return () => window.removeEventListener('popstate', syncArticle)
  }, [])

  useLayoutEffect(() => {
    const scroller = track.current
    if (!scroller) return

    if (!selected) {
      if (savedScroll.current !== null) scroller.scrollLeft = savedScroll.current
      savedScroll.current = null
      return
    }

    savedScroll.current ??= scroller.scrollLeft
    const card = scroller.querySelector('[data-expanded-article]')
    if (!card) return

    const viewport = scroller.getBoundingClientRect()
    const article = card.getBoundingClientRect()
    if (article.left < viewport.left) scroller.scrollLeft += article.left - viewport.left
    if (article.right > viewport.right) scroller.scrollLeft += article.right - viewport.right
  }, [selected])


  useEffect(() => {
    const scroller = track.current
    const group = firstGroup.current
    if (!scroller || !group || selected || articles.length < 2) return

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let previousTime = 0
    let remainder = 0

    const advance = (time: number) => {
      const step = previousTime ? Math.min(time - previousTime, 50) * 0.035 + remainder : 0
      previousTime = time
      remainder = step % 1

      const width = group.offsetWidth
      if (width && !document.hidden && !motion.matches) {
        scroller.scrollLeft = (scroller.scrollLeft + Math.floor(step)) % width
      }

      frame = requestAnimationFrame(advance)
    }

    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      previousTime = 0
      if (entry.isIntersecting) frame = requestAnimationFrame(advance)
    })

    observer.observe(scroller)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [articles.length, selected])

  function toggleArticle(id: string, repeated: boolean) {
    const url = new URL(window.location.href)
    const previousEntry = window.history.state?.mythriBlog as ArticleSelection | undefined

    if (selected?.id === id && selected.repeated === repeated) {
      if (previousEntry?.id === id) {
        window.history.back()
      } else {
        url.searchParams.delete(articleParameter)
        window.history.replaceState(window.history.state, '', url)
        setSelection(null)
      }
      return
    }

    const next = { id, repeated }
    url.searchParams.set(articleParameter, id)
    const historyState = { ...window.history.state, mythriBlog: next }
    if (previousEntry?.id === selected?.id && selected) {
      window.history.replaceState(historyState, '', url)
    } else {
      window.history.pushState(historyState, '', url)
    }
    setSelection(next)
  }

  return (
    <section className="scroll-mt-24 bg-[#f4faff] pt-[clamp(4rem,6.6vw,7.875rem)] pb-[clamp(3.5rem,4.25vw,5rem)] font-['Times_New_Roman',serif]" id="insights">
      <div className="mx-auto w-[90%] max-w-[1710px]">
        <h2 className="text-center text-[clamp(2rem,2.65vw,3.125rem)] leading-[1.12] font-bold">Explore Our Latest Blogs</h2>
        <div aria-hidden="true" className="mx-auto mt-5 h-[5px] w-[82px] rounded-full bg-[#0ea5e9]" />
        <div aria-label="Scrollable blog articles" className="@container no-scrollbar mt-[clamp(2rem,2.65vw,3.125rem)] flex items-stretch overflow-x-auto focus-visible:outline-sky-600" ref={track} role="region" tabIndex={0}>
          <div className="flex shrink-0 items-stretch gap-[clamp(1rem,1.6vw,1.9rem)] pr-[clamp(1rem,1.6vw,1.9rem)]" ref={firstGroup}>
            {renderCards((id) => toggleArticle(id, false), false, selected?.repeated === false ? selected.id : undefined)}
          </div>
          <div className="flex shrink-0 items-stretch gap-[clamp(1rem,1.6vw,1.9rem)] pr-[clamp(1rem,1.6vw,1.9rem)] motion-reduce:hidden">
            {renderCards((id) => toggleArticle(id, true), true, selected?.repeated ? selected.id : undefined)}
          </div>
        </div>
      </div>
    </section>
  )
}

type BlogCardProps = {
  article: BlogArticle
  onToggle: (id: string) => void
  repeated: boolean
  expanded: boolean
}

export function BlogCard({ article, onToggle, repeated, expanded }: BlogCardProps) {
  const hiddenCopy = repeated && !expanded
  const tabIndex = hiddenCopy ? -1 : undefined
  const contentId = `blog-${article.id}${repeated ? '-repeated' : ''}`
  const titleId = `${contentId}-title`
  const label = expanded ? 'Read Less' : 'Read More'

  return (
    <article
      aria-hidden={hiddenCopy || undefined}
      className="flex w-[min(83cqw,24rem)] shrink-0 flex-col overflow-hidden rounded-[22px] bg-[#101e29] text-white lg:w-[32.16cqw]"
      data-expanded-article={expanded ? '' : undefined}
    >
      <div className={`grid h-[max(calc(min(83cqw,24rem)*63/110),calc(var(--blog-description-height,0px)+clamp(6rem,10vw,11rem)))] w-full shrink-0 overflow-hidden transition-[grid-template-rows] lg:h-[max(calc(32.16cqw*63/110),calc(var(--blog-description-height,0px)+clamp(6rem,10vw,11rem)))] duration-500 ease-in-out motion-reduce:transition-none ${expanded ? 'grid-rows-[calc(100%_-_var(--blog-description-height,0px))_var(--blog-description-height,0px)]' : 'grid-rows-[100%_0px]'}`}>
        <button
          aria-controls={contentId}
          aria-expanded={expanded}
          aria-label={`${label}: ${article.title}`}
          className="min-h-0 w-full cursor-pointer overflow-hidden focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-sky-400"
          onClick={() => onToggle(article.id)}
          onMouseDown={hiddenCopy ? (event) => event.preventDefault() : undefined}
          tabIndex={tabIndex}
          type="button"
        >
          <img alt="" className={`size-full object-cover transition-transform duration-500 ease-in-out motion-reduce:transition-none ${expanded ? '-translate-y-1.5 scale-110' : 'hover:scale-105'}`} src={article.image} />
        </button>
        <div
          aria-hidden={!expanded}
          aria-labelledby={titleId}
          className={`min-h-0 shrink-0 overflow-clip px-[clamp(1.125rem,1.45vw,1.75rem)] transition-opacity duration-500 ease-in-out motion-reduce:transition-none ${expanded ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
          id={contentId}
          role="region"
        >
          <p data-blog-description className={`pt-3 pb-2 text-[clamp(1.125rem,1.2vw,1.375rem)] leading-relaxed text-slate-100 transition-transform duration-500 ease-in-out motion-reduce:translate-y-0 motion-reduce:transition-none ${expanded ? 'translate-y-0' : 'translate-y-4'}`}>{article.description}</p>
        </div>
      </div>
      <div className="px-[clamp(1.125rem,1.45vw,1.75rem)] pt-[clamp(1.5rem,2.4vw,2.875rem)]">
        <p className="text-[clamp(.875rem,.95vw,1.125rem)] font-bold text-[#7ed9ff]">{article.category}</p>
        <h3 className="mt-3 text-[clamp(1.25rem,1.6vw,1.875rem)] leading-tight font-bold" id={titleId}>{article.title}</h3>
      </div>
      <div className="mt-auto px-[clamp(1.125rem,1.45vw,1.75rem)] pb-[clamp(1rem,1.45vw,1.75rem)]">
        <button aria-controls={contentId} aria-expanded={expanded} aria-label={`${label}: ${article.title}`} className="flex w-full cursor-pointer items-center justify-between gap-3 pt-5 text-left font-[Arial,sans-serif] text-[clamp(.875rem,1vw,1.1875rem)]" onClick={() => onToggle(article.id)} onMouseDown={hiddenCopy ? (event) => event.preventDefault() : undefined} tabIndex={tabIndex} type="button">
          {label} <span aria-hidden="true" className="grid size-10 place-items-center rounded-full bg-[#0ea5e9]">{expanded ? '×' : '↗'}</span>
        </button>
      </div>
    </article>
  )
}
