import { useState } from 'react'
import mount from '../mount.jsx'
import { PageHero, Section } from '../components/Layout.jsx'

// Replace with your own Formspree form ID (https://formspree.io)
const FORM_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID'

const RULES = {
  name: (v) => (/^[A-Za-zÀ-ÿ' .-]{2,60}$/.test(v.trim()) && v.trim().includes(' ') ? '' : 'Enter your first and last name (letters only).'),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Enter a valid email, for example name@example.com.'),
  phone: (v) => (/^(\+?1[\s-]?)?\(?\d{3}\)?[\s-]?\d{3}[\s-]?\d{4}$/.test(v.trim()) ? '' : 'Enter a 10-digit number, for example (868) 555-0142.'),
  address: (v) => (v.trim().length >= 8 && /\d|[A-Za-z]{3,}/.test(v) ? '' : 'Enter your street address and town (at least 8 characters).'),
  message: (v) => (v.trim().length >= 10 ? '' : 'Your message should be at least 10 characters.'),
}
const FIELDS = [
  ['name', 'Full name', 'text', 'name'],
  ['email', 'Email address', 'email', 'email'],
  ['phone', 'Telephone number', 'tel', 'tel'],
  ['address', 'Home address', 'text', 'street-address'],
]

function Contact() {
  const [vals, setVals] = useState({ name: '', email: '', phone: '', address: '', message: '' })
  const [errs, setErrs] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle')

  const update = (k, v) => {
    setVals((s) => ({ ...s, [k]: v }))
    if (touched[k]) setErrs((e) => ({ ...e, [k]: RULES[k](v) }))
  }
  const blur = (k) => { setTouched((t) => ({ ...t, [k]: true })); setErrs((e) => ({ ...e, [k]: RULES[k](vals[k]) })) }

  const submit = async (e) => {
    e.preventDefault()
    const all = Object.fromEntries(Object.keys(RULES).map((k) => [k, RULES[k](vals[k])]))
    setErrs(all); setTouched({ name: 1, email: 1, phone: 1, address: 1, message: 1 })
    const first = Object.keys(all).find((k) => all[k])
    if (first) { document.getElementById(first)?.focus(); return }
    setStatus('sending')
    try {
      if (FORM_ENDPOINT.includes('YOUR_FORM_ID')) await new Promise((r) => setTimeout(r, 600)) // demo mode
      else {
        const r = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify(vals) })
        if (!r.ok) throw new Error()
      }
      setStatus('sent')
      setVals({ name: '', email: '', phone: '', address: '', message: '' }); setTouched({})
    } catch { setStatus('error') }
  }

  const field = (k, label, type, ac) => (
    <div key={k}>
      <label htmlFor={k} className="font-semibold">{label} <span aria-hidden="true" className="text-red-700">*</span></label>
      {k === 'message'
        ? <textarea id={k} name={k} rows="5" required value={vals[k]} onChange={(e) => update(k, e.target.value)} onBlur={() => blur(k)}
            aria-invalid={!!errs[k]} aria-describedby={errs[k] ? `${k}-err` : undefined} className={`field ${errs[k] ? 'border-red-600' : ''}`} />
        : <input id={k} name={k} type={type} autoComplete={ac} required value={vals[k]} onChange={(e) => update(k, e.target.value)} onBlur={() => blur(k)}
            aria-invalid={!!errs[k]} aria-describedby={errs[k] ? `${k}-err` : undefined} className={`field ${errs[k] ? 'border-red-600' : ''}`} />}
      {errs[k] && <p id={`${k}-err`} role="alert" className="mt-1 text-sm font-semibold text-red-700">{errs[k]}</p>}
    </div>
  )

  return (
    <>
      <PageHero eyebrow="Contact" title="We’d love to hear from you" img="img/hero.webp" intro="Send us a message and the office will reply within two school days." />
      <Section id="form-title" eyebrow="Enquiry form" title="Send a message">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <form onSubmit={submit} noValidate action={FORM_ENDPOINT} method="POST" className="card space-y-5 p-6 md:p-8" aria-describedby="req-note">
            <p id="req-note" className="text-sm text-ink/70">Fields marked * are required.</p>
            <div className="grid gap-5 md:grid-cols-2">{FIELDS.slice(0, 3).map((f) => field(...f))}</div>
            {field(...FIELDS[3])}
            {field('message', 'Message')}
            <button type="submit" className="btn-primary w-full md:w-auto" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send message'}</button>
            <div aria-live="polite">
              {status === 'sent' && <p className="rounded-lg bg-forest-light p-4 font-semibold text-forest-dark">Thank you. Your message has been sent.</p>}
              {status === 'error' && <p className="rounded-lg bg-red-50 p-4 font-semibold text-red-700">Something went wrong. Please try again or call the office.</p>}
            </div>
          </form>
          <aside aria-label="Contact details" className="space-y-6">
            <div className="card"><h3 className="text-xl">Main office</h3>
              <address className="mt-2 not-italic text-ink/80">12 Eastern Main Road<br />Tunapuna, Trinidad and Tobago</address></div>
            <div className="card"><h3 className="text-xl">Phone & email</h3>
              <p className="mt-2"><a className="text-forest underline" href="tel:+18685550142">(868) 555-0142</a><br /><a className="text-forest underline" href="mailto:office@palmview.edu.tt">office@palmview.edu.tt</a></p></div>
            <div className="card"><h3 className="text-xl">Office hours</h3><p className="mt-2 text-ink/80">Monday to Friday, 7:30 am – 3:30 pm</p></div>
          </aside>
        </div>
      </Section>
    </>
  )
}
mount(Contact)
