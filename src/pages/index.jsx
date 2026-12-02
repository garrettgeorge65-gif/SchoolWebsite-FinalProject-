import mount from '../mount.jsx'
import { Section } from '../components/Layout.jsx'
import Carousel from '../components/Carousel.jsx'

const STATS = [['1962', 'Founded'], ['850+', 'Students'], ['94%', 'CSEC pass rate'], ['32', 'Subjects offered']]
const TILES = [['Admissions', 'admissions.html'], ['Term Dates', 'news.html'], ['Curriculum', 'academics.html']]
const PILLARS = [
  ['Mind', 'A strong academic foundation for independent thinking and innovation.'],
  ['Body', 'Sporting opportunities to build physical skills and teamwork.'],
  ['Spirit', 'Connecting students to a higher mission and purpose-driven life.'],
  ['Character', 'Building integrity and holding each other to the highest standards.'],
]
const PROGRAMS = [
  { t: 'Lower School', d: 'Forms 1–3. Lorem ipsum dolor sit amet, a broad foundation in core subjects.', img: 'img/library.webp', alt: 'Study area in the school library with tall bookshelves' },
  { t: 'CSEC Programme', d: 'Forms 4–5. Consectetur adipiscing elit, guided subject choices and exam prep.', img: 'img/lab.webp', alt: 'Science laboratory with microscopes and glassware on benches' },
  { t: 'Sixth Form (CAPE)', d: 'Lower and Upper Six. Sed do eiusmod tempor, university-ready learning.', img: 'img/sports.webp', alt: 'School sports field with running track under a blue sky' },
]

function Home() {
  return (
    <>
      <section className="on-dark relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-forest-dark text-white" aria-labelledby="hero-title">
        <img src="img/hero.webp" alt="Palmview Academy campus with palm trees at golden hour" fetchpriority="high"
          className="absolute inset-0 -z-10 h-full w-full object-cover" width="1600" height="900" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-forest-dark/75 via-forest/55 to-black/90" />
        <div className="container-x flex flex-1 flex-col items-center justify-center pb-10 pt-44 text-center lg:pt-52">
          <p className="eyebrow">Palmview Academy · Tunapuna</p>
          <h1 id="hero-title" className="mt-4 max-w-4xl text-5xl font-medium !text-white md:text-7xl">Compassion, Honesty and Gratitude</h1>
          <a href="about.html" className="btn-gold mt-9 px-10 text-sm font-semibold uppercase tracking-[0.2em]">Learn more</a>
          <ul className="mt-12 grid w-full max-w-3xl gap-3 sm:grid-cols-3">
            {TILES.map(([l, h]) => (
              <li key={l}><a href={h} className="block border border-white/25 border-b-gold bg-forest-dark/60 px-6 py-4 text-lg backdrop-blur transition-colors hover:bg-gold">{l}</a></li>
            ))}
          </ul>
        </div>
        <div className="container-x pb-10">
          <div className="relative border-t border-white/40">
            <span aria-hidden="true" className="absolute -top-px left-0 h-[3px] w-1/4 bg-white" />
            <ul className="grid gap-6 pt-8 sm:grid-cols-2 lg:grid-cols-4">
              {PILLARS.map(([t, d]) => (
                <li key={t} className="text-center">
                  <h2 className="text-sm font-semibold uppercase tracking-[0.25em] !text-white">{t}</h2>
                  <p className="mx-auto mt-3 max-w-[16rem] text-[15px] leading-relaxed text-white/85">{d}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="on-dark bg-forest py-20 text-white" aria-labelledby="welcome">
        <div className="container-x grid items-center gap-12 md:grid-cols-[1.4fr_1fr]">
          <div>
            <span className="rule" />
            <h2 id="welcome" className="mt-5 text-4xl !text-white md:text-5xl">Welcome to Palmview</h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90">Thank you for taking the time to look at our school. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Situated in the heart of Tunapuna, we provide an exceptionally caring and ambitious environment where every student is known, challenged and supported.</p>
            <p className="mt-4 max-w-xl text-white/80">Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Our children become resilient, confident and kind.</p>
            <p className="mt-6 font-semibold">Dr. Marissa Baptiste<span className="block font-normal text-white/70">Principal</span></p>
          </div>
          <img src="img/principal.webp" alt="Portrait of the school principal" loading="lazy" decoding="async" width="900" height="1200"
            className="mx-auto aspect-[3/4] w-full max-w-sm rounded-md border-b-4 border-gold object-cover" />
        </div>
      </section>

      <section aria-label="School at a glance" className="container-x -mt-10 relative">
        <dl className="grid grid-cols-2 overflow-hidden rounded-md bg-white shadow-lg ring-1 ring-black/5 md:grid-cols-4">
          {STATS.map(([n, l]) => (
            <div key={l} className="border-black/10 p-6 text-center [&:nth-child(n+3)]:border-t md:[&:nth-child(n+3)]:border-t-0 md:[&:not(:first-child)]:border-l even:border-l">
              <dt className="text-sm text-ink/70">{l}</dt>
              <dd className="font-display text-3xl font-semibold text-forest">{n}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Section id="programmes" eyebrow="Our programmes" title="A path for every stage">
        <div className="grid gap-6 md:grid-cols-3">
          {PROGRAMS.map((p) => (
            <article key={p.t} className="overflow-hidden rounded-md bg-white shadow-sm ring-1 ring-black/5">
              <img src={p.img} alt={p.alt} loading="lazy" decoding="async" width="1600" height="900" className="aspect-[16/10] w-full object-cover" />
              <div className="border-t-4 border-gold p-6">
                <h3 className="text-xl">{p.t}</h3>
                <p className="mt-2 text-ink/80">{p.d}</p>
                <a href="academics.html" className="mt-4 inline-block font-semibold text-forest underline-offset-4 hover:underline">Learn more<span className="sr-only"> about {p.t}</span> →</a>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="voices" eyebrow="Community" title="What our families say">
        <Carousel />
      </Section>

      <section className="on-dark mt-20 bg-gold text-white" aria-labelledby="cta">
        <div className="container-x flex flex-col items-start justify-between gap-6 py-14 md:flex-row md:items-center">
          <div>
            <h2 id="cta" className="text-3xl !text-white md:text-4xl">Open House: Saturday 16 January</h2>
            <p className="mt-2 text-white/90">Tour the campus and meet our teachers. Duis aute irure dolor in reprehenderit.</p>
          </div>
          <a href="news.html" className="inline-flex shrink-0 items-center rounded-sm bg-white px-8 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-gold hover:bg-forest-dark hover:text-white">See all events</a>
        </div>
      </section>
    </>
  )
}
mount(Home)
