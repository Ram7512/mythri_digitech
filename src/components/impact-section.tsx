import { useEffect, useRef, useState, type ReactNode } from 'react'
import type { ImpactMetric, IndiaRegion } from '../types/community'

type ImpactSectionProps = {
  renderMetricGroups: (progress: number) => ReactNode
  renderRegions: (selectedId: string, selectRegion: (region: IndiaRegion) => void) => ReactNode
  regions: IndiaRegion[]
  regionOptions: ReactNode
  viewBox: string
}

const heading = 'text-[clamp(2rem,2.65vw,3.125rem)] leading-[1.12] font-bold'
const numberFormat = new Intl.NumberFormat('en-IN')

export default function ImpactSection({ renderMetricGroups, renderRegions, regions, regionOptions, viewBox }: ImpactSectionProps) {
  const section = useRef<HTMLElement>(null)
  const [progress, setProgress] = useState(0)
  const [selected, setSelected] = useState<IndiaRegion>()

  useEffect(() => {
    const target = section.current
    if (!target) return

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let start: number | undefined

    const tick = (time: number) => {
      start ??= time
      const elapsed = Math.min((time - start) / 1800, 1)
      setProgress(motion.matches ? 1 : 1 - (1 - elapsed) ** 3)
      if (elapsed < 1 && !motion.matches) frame = requestAnimationFrame(tick)
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      frame = requestAnimationFrame(tick)
    }, { threshold: 0.08 })

    observer.observe(target)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section aria-labelledby="impact-heading" className="bg-linear-to-br from-[#f0f9ff] via-white to-[#e0f2fe] py-[clamp(3.5rem,4.2vw,5rem)] text-center font-['Times_New_Roman',serif]" ref={section}>
      <div className="mx-auto w-[90%] max-w-[1710px]">
        <p className="text-[clamp(.875rem,1vw,1.1875rem)] font-bold tracking-[.13em] text-[#0088c5] uppercase">Our Impact Across India</p>
        <h2 className={`${heading} mt-5`} id="impact-heading">Connecting India. Empowering Growth.</h2>
        <p className="mt-4 text-[clamp(1rem,1.12vw,1.3125rem)] text-[#54708f]">Building a stronger digital ecosystem, together.</p>
        <div className="mt-[clamp(2.5rem,6.65vw,7.9rem)] grid grid-cols-2 items-start gap-x-4 gap-y-9 lg:grid-cols-[1fr_2fr_1fr] lg:gap-x-[2%]">
          {renderMetricGroups(progress)}
          <div className="col-span-2 row-start-1 mx-auto w-full max-w-[610px] lg:col-span-1 lg:col-start-2">
            <svg aria-label="India states and union territories" className="w-full" role="group" viewBox={viewBox}>
              {renderRegions(selected?.id ?? '', setSelected)}
            </svg>
            <p aria-live="polite" className="mx-auto mt-3 min-h-7 text-lg font-bold text-[#095b83]">
              {selected?.name ?? 'Select a state or union territory'}
            </p>
            <label className="mx-auto mt-2 flex max-w-xs flex-col gap-1 text-left font-sans text-sm text-sky-900">
              State or union territory
              <select className="w-full rounded-lg border border-sky-200 bg-white px-3 py-2" onChange={(event) => setSelected(regions.find(({ id }) => id === event.target.value))} value={selected?.id ?? ''}>
                <option value="">Choose a region</option>
                {regionOptions}
              </select>
            </label>
          </div>
        </div>
        <p className="mt-[clamp(2.5rem,3.8vw,4.5rem)] border-t border-[#bae6fd] pt-7 text-[clamp(1.0625rem,1.25vw,1.5rem)] font-bold tracking-wider text-[#005c86]">One Nation. Endless Digital Possibilities.</p>
      </div>
    </section>
  )
}

export function ImpactCounter({ metric, progress }: { metric: ImpactMetric; progress: number }) {
  const { icon, value, prefix = '', label } = metric
  return (
    <div className="flex flex-col py-[clamp(1.5rem,2.25vw,2.7rem)] first:pt-0 last:pb-0 lg:last:pt-[clamp(3rem,4.4vw,5.25rem)]">
      <span aria-hidden="true" className="mx-auto grid size-[clamp(3.625rem,5vw,6rem)] place-items-center rounded-full border border-[#bae6fd] bg-[#e0f2fe] text-[clamp(1.5rem,2.15vw,2.5rem)]">{icon}</span>
      <dt className="order-2 mt-3 text-[clamp(1rem,1.12vw,1.3125rem)] text-[#365775]">{label}</dt>
      <dd className={`${heading} order-1 mt-[clamp(1rem,1.8vw,2.125rem)] text-[clamp(1.4rem,3.4vw,3.125rem)] tabular-nums text-[#095b83]`}>
        <span aria-hidden="true">{prefix}{numberFormat.format(Math.floor(progress * value))}+</span>
        <span className="sr-only">{prefix}{numberFormat.format(value)}+</span>
      </dd>
    </div>
  )
}

export function IndiaMapRegion({ region, selected, onSelect }: { region: IndiaRegion; selected: boolean; onSelect: (region: IndiaRegion) => void }) {
  return (
    <path
      aria-label={region.name}
      aria-pressed={selected}
      className={`cursor-pointer stroke-white stroke-[0.85px] transition-colors hover:fill-sky-400 focus-visible:fill-sky-400 focus-visible:stroke-sky-900 motion-reduce:transition-none ${selected ? 'fill-sky-600' : 'fill-[#bae6fd]'}`}
      d={region.path}
      fillRule="evenodd"
      onClick={() => onSelect(region)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onSelect(region)
        }
      }}
      role="button"
      tabIndex={0}
      vectorEffect="non-scaling-stroke"
    >
      <title>{region.name}</title>
    </path>
  )
}
