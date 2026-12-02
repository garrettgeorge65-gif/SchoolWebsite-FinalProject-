import { useState } from 'react'

export const NAV = [
  { href: 'index.html', label: 'Home', id: 'index' },
  { href: 'about.html', label: 'About', id: 'about' },
  { href: 'academics.html', label: 'Academics', id: 'academics' },
  { href: 'admissions.html', label: 'Admissions', id: 'admissions' },
  { href: 'news.html', label: 'News & Events', id: 'news' },
  { href: 'contact.html', label: 'Contact', id: 'contact' },
]

function Crest({ className = 'h-16 w-16' }) {
  return (
    <svg viewBox="0 0 64 72" className={className} fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
      <path d="M32 4 58 12v24c0 17-12 28-26 32C18 64 6 53 6 36V12z" />
      <path d="M32 4v64M6 30h52" strokeWidth="2" />
      <path d="M32 40c-6-6-6-12 0-16 6 4 6 10 0 16z" fill="currentColor" stroke="none" />
    </svg>
  )
}

function Header({ page }) {
  const [open, setOpen] = useState(false)
  const bar = 'border-b border-white/70 pb-1 text-[13px] font-semibold uppercase tracking-[0.2em] hover:border-gold hover:text-white'
  return (
    <header className="absolute inset-x-0 top-0 z-40 text-white" role="banner">
      <div className="container-x grid grid-cols-3 items-start pt-6">
        <div>
          <button className={bar} aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
        </div>
        <a href="index.html" className="justify-self-center text-center" aria-label="Palmview Academy home">
          <Crest className="mx-auto h-14 w-14 md:h-16 md:w-16" />
        </a>
        <div className="justify-self-end">
          <a href="contact.html" className={`${bar} whitespace-nowrap`}>Schedule<span className="hidden sm:inline"> a Tour</span></a>
        </div>
      </div>
      <nav aria-label="Main navigation" className="mt-4 hidden lg:block">
        <ul className="flex justify-center gap-9">
          {NAV.map((n) => (
            <li key={n.id}>
              <a href={n.href} aria-current={page === n.id ? 'page' : undefined}
                className={`block border-b-2 pb-1 text-[13px] font-semibold uppercase tracking-wider transition-colors hover:border-gold ${page === n.id ? 'border-gold' : 'border-transparent'}`}>{n.label}</a>
            </li>
          ))}
        </ul>
      </nav>
      {open && (
        <nav id="site-menu" aria-label="Site menu" className="absolute left-4 top-20 w-[calc(100%-2rem)] max-w-xs rounded-md bg-forest-dark/95 shadow-2xl backdrop-blur lg:hidden">
          <ul className="flex flex-col p-3">
            {NAV.map((n) => (
              <li key={n.id}>
                <a href={n.href} aria-current={page === n.id ? 'page' : undefined}
                  className={`block border-l-4 px-3 py-3 font-semibold uppercase tracking-wide ${page === n.id ? 'border-gold bg-white/10' : 'border-transparent'}`}>{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}

function SideTab({ side, label, children }) {
  const [open, setOpen] = useState(false)
  const pos = side === 'left' ? 'left-0' : 'right-0'
  return (
    <div className={`fixed top-1/3 z-30 hidden xl:block ${pos}`}>
      <button onClick={() => setOpen(!open)} aria-expanded={open} aria-controls={`tab-${side}`}
        className={`border border-white/70 bg-forest-dark/80 px-2 py-5 text-sm font-medium uppercase tracking-widest text-white backdrop-blur hover:bg-gold [writing-mode:vertical-rl] ${side === 'left' ? 'rotate-180 rounded-r-sm' : 'rounded-l-sm'}`}>
        <span className={side === 'left' ? '' : ''}>{label}</span>
      </button>
      {open && (
        <div id={`tab-${side}`} className={`absolute top-0 w-56 rounded-md bg-white p-4 text-ink shadow-xl ${side === 'left' ? 'left-12' : 'right-12'}`}>
          {children}
        </div>
      )}
    </div>
  )
}

const linkCls = 'block border-b border-black/10 py-2 font-medium text-forest hover:text-gold'

function Footer() {
  return (
    <footer className="bg-forest-dark text-white/80" role="contentinfo">
      <div className="container-x grid gap-10 py-14 md:grid-cols-3">
        <div>
          <Crest className="h-14 w-14 text-white" />
          <p className="mt-3 text-2xl font-medium text-white">Palmview Academy</p>
          <p className="mt-2 max-w-xs">Compassion, Honesty and Gratitude. Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </div>
        <nav aria-label="Footer navigation">
          <p className="font-semibold uppercase tracking-wider text-[#ff8a93]">Explore</p>
          <ul className="mt-3 grid grid-cols-2 gap-2">
            {NAV.map((n) => <li key={n.id}><a className="hover:text-white hover:underline" href={n.href}>{n.label}</a></li>)}
          </ul>
        </nav>
        <address className="not-italic">
          <p className="font-semibold uppercase tracking-wider text-[#ff8a93]">Visit us</p>
          <p className="mt-3">12 Eastern Main Road<br />Tunapuna, Trinidad and Tobago</p>
          <p className="mt-2"><a className="hover:text-white" href="tel:+18685550142">(868) 555-0142</a><br />
            <a className="hover:text-white" href="mailto:office@palmview.edu.tt">office@palmview.edu.tt</a></p>
        </address>
      </div>
      <p className="border-t border-white/10 py-5 text-center text-sm">© {new Date().getFullYear()} Palmview Academy. A fictional school created for CPTR 331.</p>
    </footer>
  )
}

export default function Layout({ page, children }) {
  return (
    <>
      <Header page={page} />
      <SideTab side="left" label="Quick Links">
        <a className={linkCls} href="admissions.html">Apply online</a>
        <a className={linkCls} href="news.html">Term dates</a>
        <a className={linkCls} href="academics.html">Curriculum</a>
        <a className={linkCls} href="contact.html">Contact the office</a>
      </SideTab>
      <SideTab side="right" label="Social Media">
        <a className={linkCls} href="https://facebook.com" rel="noopener">Facebook</a>
        <a className={linkCls} href="https://instagram.com" rel="noopener">Instagram</a>
        <a className={linkCls} href="https://youtube.com" rel="noopener">YouTube</a>
      </SideTab>
      <main id="main" tabIndex={-1}>{children}</main>
      <Footer />
    </>
  )
}

export function PageHero({ eyebrow, title, intro, img }) {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-forest-dark text-white" aria-labelledby="page-title">
      {img && <img src={img} alt="" aria-hidden="true" className="absolute inset-0 -z-10 h-full w-full object-cover" fetchpriority="high" />}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-forest-dark/90 via-forest/75 to-[#7a1424]/70" />
      <div className="container-x pb-20 pt-40 text-center md:pb-28 md:pt-52">
        <p className="eyebrow">{eyebrow}</p>
        <h1 id="page-title" className="mx-auto mt-3 max-w-3xl text-4xl font-medium !text-white md:text-6xl">{title}</h1>
        <span className="rule mx-auto mt-6" />
        {intro && <p className="mx-auto mt-6 max-w-2xl text-lg text-white/90">{intro}</p>}
      </div>
    </section>
  )
}

export function Section({ id, eyebrow, title, children, className = '' }) {
  return (
    <section className={`container-x mt-20 ${className}`} aria-labelledby={id}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={id} className="mt-2 text-3xl md:text-4xl">{title}</h2>
      <span className="rule mt-4" />
      <div className="mt-8">{children}</div>
    </section>
  )
}
