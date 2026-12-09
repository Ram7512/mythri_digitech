import mythriLogo from '../assets/mythri-logo.png'
import { footerGroups } from '../data/footer'

function Footer() {
  return (
    <footer className="border-t border-sky-800 bg-linear-to-br from-[#092f49] via-[#0b263c] to-[#101e29] px-5 pt-12 pb-6 text-white sm:px-8 lg:px-12 lg:pt-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-2 gap-x-6 gap-y-9 border-b border-white/15 pb-10 lg:grid-cols-[1.65fr_1fr_1fr_1fr] lg:gap-10">
          <div className="col-span-2 max-w-sm lg:col-span-1">
            <a aria-label="Mythri Digitech home" className="inline-flex rounded-lg bg-white px-4 py-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300" href="#home">
              <img alt="Mythri Digitech Solutions Private Limited" className="h-12 w-auto max-w-52 object-contain" height={48} src={mythriLogo} />
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-slate-200">
              Digital payments, banking, and everyday services for individuals and businesses.
            </p>
            <a className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-lg border border-sky-300/50 px-4 text-sm font-semibold text-sky-100 transition-colors hover:border-sky-200 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300" href="#contact">
              Get in touch <span aria-hidden="true">↗</span>
            </a>
          </div>

          <nav aria-label="Footer navigation" className="contents">
            {footerGroups.map((group) => (
              <div className="min-w-0" key={group.title}>
                <h2 className="text-sm font-semibold text-white">{group.title}</h2>
                <ul className="mt-3 grid gap-2">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <a className="inline-block rounded-sm py-1 text-sm text-slate-200 transition-colors hover:text-sky-300 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300" href={link.href}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 pt-5 text-xs text-slate-300">
          <p>© {new Date().getFullYear()} Mythri Digitech Solutions Private Limited. All rights reserved.</p>
          <a className="inline-flex items-center gap-2 rounded-sm py-1 font-medium text-sky-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300" href="#home">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
