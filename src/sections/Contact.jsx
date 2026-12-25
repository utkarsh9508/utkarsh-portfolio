import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUp, Send } from 'lucide-react'
import { site } from '../data/site'
import signal from '../assets/signal.webp'
import signalSm from '../assets/signal-sm.webp'
import SectionHeading from '../components/SectionHeading'
import { DrawLine } from '../components/Motion'
import { Reveal, ResumeButton, Todo, buttonStyles } from '../components/Primitives'

const empty = { name: '', email: '', subject: '', message: '' }
const DRAFT = 'transmission-draft'
const readDraft = () => {
  try { return { ...empty, ...JSON.parse(sessionStorage.getItem(DRAFT)) } } catch { return empty }
}

function check(v) {
  const e = {}
  if (!v.name.trim()) e.name = 'Enter your name.'
  if (!/^\S+@\S+\.\S+$/.test(v.email.trim())) e.email = 'Enter an email address like name@example.com.'
  if (!v.subject.trim()) e.subject = 'Enter a subject.'
  if (v.message.trim().length < 10) e.message = 'Write at least 10 characters.'
  return e
}

function Form() {
  const [values, setValues] = useState(readDraft)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null) // { ok, text }
  const [busy, setBusy] = useState(false)

  // Keeps an unsent message if the page reloads.
  useEffect(() => { try { sessionStorage.setItem(DRAFT, JSON.stringify(values)) } catch { /* private mode */ } }, [values])

  const change = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: undefined })
  }

  // Checks one field when the visitor leaves it, but only if something was typed.
  const leave = (e) => { const { name, value } = e.target; if (value.trim()) setErrors((old) => ({ ...old, [name]: check(values)[name] })) }

  async function submit(e) {
    e.preventDefault()
    if (busy) return
    const form = e.currentTarget
    setStatus(null)
    const found = check(values)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) { form.elements[first].focus(); return }
    if (form.elements._gotcha.value) return // filled in by a bot

    if (site.formEndpoint) {
      setBusy(true)
      const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 20000)
      try {
        const res = await fetch(site.formEndpoint, { method: 'POST', signal: stop.signal, headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(values) })
        if (!res.ok) throw new Error(String(res.status))
        setValues(empty)
        setStatus({ ok: true, text: "Message sent. I'll reply to the address you gave." })
      } catch {
        setStatus({ text: `The message didn't go through. Check your connection and try again${site.email ? `, or write to ${site.email}` : ''}.` })
      } finally { clearTimeout(timer); setBusy(false) }
    } else if (site.email) {
      const subject = encodeURIComponent(values.subject)
      const body = encodeURIComponent(`${values.message}\n\n${values.name}\n${values.email}`)
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
      setStatus({ ok: true, text: `Your email app should open with the message ready to send. If it doesn't, write to ${site.email}.` })
    } else {
      setStatus({ text: site.showPlaceholders ? 'Not sent: the form has no destination yet. Add your email or form address in src/data/site.js.' : "Not sent: this form isn't taking messages yet." })
    }
  }

  const field = (name, label, props = {}) => {
    const Tag = props.rows ? 'textarea' : 'input'
    return (
      <div>
        <label htmlFor={`contact-${name}`} className="mb-2 block font-medium">{label}</label>
        <Tag id={`contact-${name}`} name={name} className="field" value={values[name]} onChange={change} onBlur={leave} aria-required="true" aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `contact-${name}-error` : undefined} {...props} />
        {errors[name] && <p id={`contact-${name}-error`} className="mt-1.5 text-gold">{errors[name]}</p>}
      </div>
    )
  }

  return (
    <form noValidate onSubmit={submit} aria-busy={busy} aria-labelledby="form-title" className="relative border border-line bg-void/88">
      <DrawLine className="inset-x-0 -top-px" />
      <div className="flex items-center justify-between border-b border-line px-6 py-4 sm:px-8">
        <h3 id="form-title" className="text-xl font-semibold">New transmission</h3>
        <span aria-hidden="true" className="status" />
      </div>
      <div className="space-y-5 p-6 sm:p-8">
        <div className="grid gap-5 sm:grid-cols-2">
          {field('name', 'Name', { autoComplete: 'name' })}
          {field('email', 'Email', { type: 'email', autoComplete: 'email' })}
        </div>
        {field('subject', 'Subject')}
        {field('message', 'Message', { rows: 5 })}
        <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        <button type="submit" disabled={busy} className={`${buttonStyles.primary} w-full disabled:opacity-60`}><motion.span aria-hidden="true" animate={busy ? { x: [0, 10, 0], y: [0, -6, 0] } : { x: 0, y: 0 }} transition={busy ? { duration: 1.1, repeat: Infinity, ease: 'easeInOut' } : undefined}><Send size={17} /></motion.span> {busy ? 'Sending' : 'Send message'}</button>
        <p role="status" className={status ? (status.ok ? 'text-accent' : 'text-gold') : 'sr-only'}>{status?.text}</p>
      </div>
    </form>
  )
}

export default function Contact() {
  const root = useRef(null)
  const { scrollYProgress } = useScroll({ target: root, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-7%', '7%'])
  const rows = [
    { label: 'Email', value: site.email, href: `mailto:${site.email}` },
    { label: 'LinkedIn', value: site.linkedin, href: site.linkedin },
    { label: 'GitHub', value: site.github, href: site.github },
  ].filter((r) => r.value || site.showPlaceholders)

  return (
    <section ref={root} id="contact" aria-labelledby="contact-title" className="relative isolate overflow-hidden border-t border-line py-24 md:py-36">
      <motion.picture aria-hidden="true" className="absolute inset-0 -z-20" style={{ y, scale: 1.16 }}>
        <source media="(max-width: 768px)" srcSet={signalSm} />
        <img src={signal} alt="" loading="lazy" width="2000" height="1000" className="h-full w-full object-cover object-[36%_50%]" />
      </motion.picture>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,#0a0d0b_0%,rgb(10_13_11/.78)_22%,rgb(10_13_11/.76)_65%,#0a0d0b_100%)]" />
      <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading id="contact-title" index="07" label="Transmission" lines={["Let's build", 'something', 'meaningful.']} />
          <p className="mt-8 max-w-[30rem] text-xl leading-relaxed">Have an interesting idea, an opportunity or a project in mind? Let's connect.</p>
          {rows.length > 0 && (
            <dl className="mt-10 border-t border-ink/25">
              {rows.map((r) => (
                <div key={r.label} className="flex flex-wrap items-center max-sm:gap-0 max-sm:pt-3 gap-x-6 border-b border-ink/25 py-2.5">
                  <dt className="w-full font-medium sm:w-24">{r.label}</dt>
                  <dd className="flex min-h-11 min-w-0 basis-full items-center break-all sm:flex-1">
                    {r.value ? <a className="text-accent underline underline-offset-4 hover:text-ink" href={r.href} {...(r.label !== 'Email' && { target: '_blank', rel: 'noreferrer' })}>{r.value.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}</a> : <Todo>Add in src/data/site.js</Todo>}
                  </dd>
                </div>
              ))}
            </dl>
          )}
          <div className="mt-8"><ResumeButton /></div>
        </div>
        <div>
          <Reveal><Form /></Reveal>
          <a href="#home" className="group mt-8 ml-auto flex min-h-11 w-fit items-center gap-3 font-medium transition-colors hover:text-accent">Return to top <ArrowUp size={18} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-1" /></a>
        </div>
      </div>
    </section>
  )
}
