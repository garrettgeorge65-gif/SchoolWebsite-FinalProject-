import { useEffect, useState } from 'react'

const QUOTES = [
  { q: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Palmview gave me the confidence to pursue engineering.', a: 'Aaliyah R.', r: 'Class of 2024' },
  { q: 'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. The teachers know every student by name.', a: 'Mr. & Mrs. Ramdial', r: 'Parents' },
  { q: 'Ut enim ad minim veniam, quis nostrud exercitation. Sixth form prepared me for university life.', a: 'Keron J.', r: 'Class of 2023' },
]

export default function Carousel() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const go = (n) => setI((n + QUOTES.length) % QUOTES.length)
  useEffect(() => {
    if (paused || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setI((x) => (x + 1) % QUOTES.length), 6000)
    return () => clearInterval(t)
  }, [paused])
  const s = QUOTES[i]
  return (
    <div className="card relative bg-forest-light p-8 md:p-12" role="region" aria-roledescription="carousel" aria-label="Testimonials"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <figure aria-live="polite" aria-roledescription="slide" aria-label={`${i + 1} of ${QUOTES.length}`} className="min-h-[150px] md:min-h-[110px]">
        <blockquote className="font-display text-2xl leading-snug text-forest-dark md:text-3xl">“{s.q}”</blockquote>
        <figcaption className="mt-5 font-semibold">{s.a} <span className="font-normal text-ink/70">· {s.r}</span></figcaption>
      </figure>
      <div className="mt-6 flex items-center gap-3">
        <button className="rounded-full bg-white p-3 shadow hover:bg-gold-light" onClick={() => go(i - 1)} aria-label="Previous testimonial">←</button>
        <button className="rounded-full bg-white p-3 shadow hover:bg-gold-light" onClick={() => go(i + 1)} aria-label="Next testimonial">→</button>
        <div className="ml-2 flex gap-2">
          {QUOTES.map((_, n) => (
            <button key={n} onClick={() => go(n)} aria-label={`Go to testimonial ${n + 1}`} aria-current={n === i}
              className={`h-2.5 rounded-full transition-all ${n === i ? 'w-8 bg-forest' : 'w-2.5 bg-forest/30'}`} />
          ))}
        </div>
      </div>
    </div>
  )
}
