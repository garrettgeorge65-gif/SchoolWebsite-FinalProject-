import mount from '../mount.jsx'
import { PageHero, Section } from '../components/Layout.jsx'

const STEPS = [['Enquire', 'Lorem ipsum dolor sit amet, contact the office or attend Open House.'], ['Apply', 'Submit the application form with SEA results and school reports.'], ['Interview', 'Students and parents meet with a member of staff.'], ['Enrol', 'Accept your offer and complete registration by 30 June.']]
const FAQ = [['When do applications open?', 'Lorem ipsum dolor sit amet, applications for September 2027 open on 4 January 2027.'], ['Do you accept transfer students?', 'Yes. Consectetur adipiscing elit, transfers are considered when spaces are available.'], ['Is there a uniform?', 'Yes. Sed do eiusmod tempor, uniforms are available from the school bookstore.'], ['Are scholarships available?', 'Ut enim ad minim veniam, a limited number of need-based bursaries are offered each year.']]

function Admissions() {
  return (
    <>
      <PageHero eyebrow="Admissions" title="Join the Palmview family" img="img/library.webp"
        intro="Everything you need to know about applying for the 2027–2028 school year." />
      <Section id="steps" eyebrow="How to apply" title="Four simple steps">
        <ol className="grid gap-6 md:grid-cols-4">
          {STEPS.map(([t, d], i) => (
            <li key={t} className="card">
              <span aria-hidden="true" className="grid h-10 w-10 place-items-center rounded-full bg-gold font-bold">{i + 1}</span>
              <h3 className="mt-4 text-xl">{t}</h3><p className="mt-2 text-ink/80">{d}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section id="dates" eyebrow="Key dates" title="2027 admissions calendar">
        <dl className="grid gap-4 sm:grid-cols-3">
          {[['4 Jan 2027', 'Applications open'], ['16 Jan 2027', 'Open House'], ['31 Mar 2027', 'Applications close']].map(([d, l]) => (
            <div key={l} className="rounded-md bg-forest p-6 text-white"><dt className="text-white/75">{l}</dt><dd className="font-display text-2xl">{d}</dd></div>
          ))}
        </dl>
      </Section>
      <Section id="faq" eyebrow="FAQ" title="Common questions">
        <div className="space-y-3">
          {FAQ.map(([q, a]) => (
            <details key={q} className="card group p-0">
              <summary className="flex cursor-pointer list-none items-center justify-between p-5 font-semibold">
                {q}<span aria-hidden="true" className="text-xl text-forest transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="px-5 pb-5 text-ink/80">{a}</p>
            </details>
          ))}
        </div>
        <a href="contact.html" className="btn-primary mt-8">Ask the admissions office</a>
      </Section>
    </>
  )
}
mount(Admissions)
