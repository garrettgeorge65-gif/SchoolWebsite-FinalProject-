import mount from '../mount.jsx'
import { PageHero, Section } from '../components/Layout.jsx'

const VALUES = [['Excellence', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.'], ['Integrity', 'Sed do eiusmod tempor incididunt ut labore et dolore.'], ['Service', 'Ut enim ad minim veniam, quis nostrud exercitation.'], ['Community', 'Duis aute irure dolor in reprehenderit in voluptate.']]
const STAFF = [['Dr. Marissa Baptiste', 'Principal'], ['Mr. Andre Mohammed', 'Vice Principal'], ['Ms. Keisha Alleyne', 'Dean of Sixth Form'], ['Mr. Ravi Persad', 'Head of Sciences']]
const TIMELINE = [['1962', 'Palmview opens with 60 students.'], ['1988', 'Sixth Form programme introduced.'], ['2010', 'New science and technology block.'], ['2025', 'Digital learning across all forms.']]

function About() {
  return (
    <>
      <PageHero eyebrow="About us" title="Six decades of learning in Tunapuna" img="img/hero.webp"
        intro="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Our story, our mission and the people who lead us." />
      <Section id="mission" eyebrow="Mission" title="Why we exist">
        <div className="grid gap-10 md:grid-cols-2">
          <p className="text-lg leading-relaxed">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus. Our mission is to nurture curious, capable and compassionate young people ready to serve Trinidad and Tobago and the wider Caribbean.</p>
          <ol className="space-y-4 border-l-2 border-gold pl-6">
            {TIMELINE.map(([y, t]) => <li key={y}><span className="font-display text-xl font-semibold text-forest">{y}</span><p>{t}</p></li>)}
          </ol>
        </div>
      </Section>
      <Section id="values" eyebrow="Values" title="What guides us">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map(([t, d]) => <li key={t} className="card"><h3 className="text-xl">{t}</h3><p className="mt-2 text-ink/80">{d}</p></li>)}
        </ul>
      </Section>
      <Section id="leadership" eyebrow="Leadership" title="Meet our team">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STAFF.map(([n, r]) => (
            <li key={n} className="card text-center">
              <div aria-hidden="true" className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-forest font-display text-2xl text-gold">
                {n.split(' ').slice(1).map((w) => w[0]).join('')}
              </div>
              <h3 className="mt-4 text-lg">{n}</h3><p className="text-ink/70">{r}</p>
            </li>
          ))}
        </ul>
      </Section>
    </>
  )
}
mount(About)
