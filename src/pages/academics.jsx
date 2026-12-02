import { lazy, Suspense, useState } from 'react'
import mount from '../mount.jsx'
import { PageHero, Section } from '../components/Layout.jsx'

const Modal = lazy(() => import('../components/Modal.jsx'))

const DEPTS = [
  ['Sciences', 'Biology, Chemistry, Physics, Integrated Science'],
  ['Mathematics', 'Mathematics, Additional Maths, Pure Maths'],
  ['Languages', 'English A & B, Spanish, French'],
  ['Technology', 'Information Technology, Computer Science, EDPM'],
  ['Humanities', 'Caribbean History, Geography, Social Studies'],
  ['Arts & PE', 'Visual Arts, Music, Theatre Arts, Physical Education'],
]
const FACILITIES = [
  { title: 'Library & Learning Commons', img: 'img/library.webp', alt: 'Bright library with wooden shelves and study tables', long: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Over 12,000 books, quiet study rooms and a digital research hub open until 6 pm.' },
  { title: 'Science Laboratories', img: 'img/lab.webp', alt: 'Science lab with microscopes and glassware', long: 'Sed do eiusmod tempor incididunt ut labore. Three fully equipped labs for Biology, Chemistry and Physics practicals for CSEC and CAPE SBAs.' },
  { title: 'Sports Grounds', img: 'img/sports.webp', alt: 'Sports field with running track and goalposts', long: 'Ut enim ad minim veniam. A full-size football field, running track and covered courts for basketball, netball and volleyball.' },
]

function Academics() {
  const [open, setOpen] = useState(null)
  return (
    <>
      <PageHero eyebrow="Academics" title="Rigorous, caring, Caribbean-focused" img="img/lab.webp"
        intro="From Form 1 through Upper Six, students follow the CXC CSEC and CAPE curricula." />
      <Section id="departments" eyebrow="Departments" title="Subjects we offer">
        <div className="overflow-x-auto rounded-md ring-1 ring-black/10">
          <table className="w-full min-w-[520px] bg-white text-left">
            <caption className="sr-only">Academic departments and their subjects</caption>
            <thead className="bg-forest text-white"><tr><th scope="col" className="p-4">Department</th><th scope="col" className="p-4">Subjects</th></tr></thead>
            <tbody>
              {DEPTS.map(([d, s]) => <tr key={d} className="border-t border-black/5 even:bg-paper"><th scope="row" className="p-4 font-semibold">{d}</th><td className="p-4">{s}</td></tr>)}
            </tbody>
          </table>
        </div>
      </Section>
      <Section id="facilities" eyebrow="Facilities" title="Spaces to learn and grow">
        <ul className="grid gap-6 md:grid-cols-3">
          {FACILITIES.map((f) => (
            <li key={f.title}>
              <button onClick={() => setOpen(f)} className="group block w-full overflow-hidden rounded-md bg-white text-left shadow-sm ring-1 ring-black/5" aria-haspopup="dialog">
                <img src={f.img} alt={f.alt} loading="lazy" decoding="async" width="1600" height="900" className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <span className="block p-5"><span className="block font-display text-xl text-forest-dark">{f.title}</span><span className="text-sm font-semibold text-forest">View details →</span></span>
              </button>
            </li>
          ))}
        </ul>
      </Section>
      {open && <Suspense fallback={null}><Modal item={open} onClose={() => setOpen(null)} /></Suspense>}
    </>
  )
}
mount(Academics)
