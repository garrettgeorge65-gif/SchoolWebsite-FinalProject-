import { useState } from 'react'
import mount from '../mount.jsx'
import { PageHero, Section } from '../components/Layout.jsx'

const POSTS = [
  { t: 'Palmview wins National Science Fair', c: 'News', d: '2026-11-20', img: 'img/lab.webp', alt: 'Science lab benches', x: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Our Form 5 team took first place.' },
  { t: 'Sports Day 2027 announced', c: 'Events', d: '2026-11-12', img: 'img/sports.webp', alt: 'Running track on the sports field', x: 'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.' },
  { t: 'New library reading programme', c: 'News', d: '2026-10-30', img: 'img/library.webp', alt: 'Library shelves and tables', x: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.' },
  { t: 'Christmas concert and fair', c: 'Events', d: '2026-10-18', img: 'img/hero.webp', alt: 'School campus with palm trees', x: 'Duis aute irure dolor in reprehenderit in voluptate velit esse.' },
]
const EVENTS = [['12 Dec', 'Christmas Concert', 'School Hall, 6:00 pm'], ['16 Jan', 'Open House', 'Main Campus, 9:00 am'], ['20 Feb', 'Inter-House Sports Day', 'Sports Grounds, 8:00 am']]
const fmt = (d) => new Date(d + 'T12:00').toLocaleDateString('en-TT', { day: 'numeric', month: 'long', year: 'numeric' })

function News() {
  const [filter, setFilter] = useState('All')
  const shown = POSTS.filter((p) => filter === 'All' || p.c === filter)
  return (
    <>
      <PageHero eyebrow="News & events" title="What’s happening at Palmview" img="img/sports.webp" intro="Stories, achievements and dates for your calendar." />
      <Section id="latest" eyebrow="Latest" title="School news">
        <div className="mb-6 flex gap-2" role="group" aria-label="Filter posts">
          {['All', 'News', 'Events'].map((f) => (
            <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f}
              className={`rounded-sm px-4 py-2 font-semibold ${filter === f ? 'bg-forest text-white' : 'bg-white ring-1 ring-black/10 hover:bg-forest-light'}`}>{f}</button>
          ))}
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {shown.map((p) => (
            <article key={p.t} className="flex flex-col overflow-hidden rounded-md bg-white shadow-sm ring-1 ring-black/5 sm:flex-row">
              <img src={p.img} alt={p.alt} loading="lazy" decoding="async" width="1600" height="900" className="aspect-video w-full object-cover sm:aspect-auto sm:w-44" />
              <div className="p-5">
                <p className="text-sm text-ink/70"><span className="font-semibold text-forest">{p.c}</span> · <time dateTime={p.d}>{fmt(p.d)}</time></p>
                <h3 className="mt-1 text-xl">{p.t}</h3><p className="mt-2 text-ink/80">{p.x}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>
      <Section id="events" eyebrow="Calendar" title="Upcoming events">
        <ul className="divide-y divide-black/10 rounded-md bg-white ring-1 ring-black/5">
          {EVENTS.map(([d, t, w]) => (
            <li key={t} className="flex items-center gap-5 p-5">
              <span className="w-20 shrink-0 rounded-xl bg-gold-light py-2 text-center font-display font-bold text-forest-dark">{d}</span>
              <div><h3 className="text-lg">{t}</h3><p className="text-ink/70">{w}</p></div>
            </li>
          ))}
        </ul>
      </Section>
    </>
  )
}
mount(News)
