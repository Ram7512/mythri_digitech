import { footerGroups } from '../data/footer'

function Footer() {
  return (
    <footer className="bg-slate-950 px-5 pb-8 pt-14 text-white sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <a aria-label="Mythri home" className="inline-flex items-center gap-2.5" href="#home">
              <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-teal-500 to-blue-700 text-lg font-bold text-white">M</span>
              <span className="text-lg font-extrabold tracking-[0.12em] text-white">MYTHRI<span className="text-teal-400">.</span></span>
            </a>
            <p className="mt-5 text-sm leading-6 text-slate-400">
              Practical digital services to help people and businesses take their next step with confidence.
            </p>
            <a className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-teal-300 hover:text-teal-200" href="#contact">
              Get in touch <span aria-hidden="true">↗</span>
            </a>
          </div>

          {footerGroups.map((group) => (
            <div key={group.title}>
              <h2 className="text-sm font-semibold text-white">{group.title}</h2>
              <ul className="mt-5 grid gap-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a className="text-sm text-slate-400 transition hover:text-teal-300" href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-3 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Mythri Digital. All rights reserved.</p>
          <p>Made for clearer, more connected everyday services.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
