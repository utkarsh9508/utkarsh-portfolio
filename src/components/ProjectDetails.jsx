import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, ChevronRight, X } from 'lucide-react'
import { ease } from './Motion'
import { GitHubIcon } from './BrandIcons'

/** The path data takes through the project, step by step. */
function Flow({ steps }) {
  return (
    <ol aria-label="How it works" className="flex flex-wrap items-center gap-x-1.5 gap-y-2">
      {steps.map((s, i) => (
        <li key={s} className="flex items-center gap-1.5">
          {i > 0 && <ChevronRight size={15} aria-hidden="true" className="shrink-0 text-moss" />}
          <span className={`border px-2.5 py-1 text-[0.9375rem] leading-snug ${i === steps.length - 1 ? 'border-moss text-accent' : 'border-line'}`}>{s}</span>
        </li>
      ))}
    </ol>
  )
}

/** Full briefing for one project, opened from its card. Closes with the button, Escape or a click outside. */
export default function ProjectDetails({ project: p, label, onClose }) {
  const close = useRef(null)
  const shut = useRef(onClose)
  shut.current = onClose

  useEffect(() => {
    const from = document.activeElement, page = document.getElementById('root'), root = document.documentElement
    const gap = window.innerWidth - root.clientWidth
    // The page behind can't be scrolled or reached with the keyboard while this is open.
    page.inert = true
    root.style.overflow = 'hidden'; document.body.style.paddingRight = `${gap}px`
    close.current?.focus({ preventScroll: true })
    const key = (e) => { if (e.key === 'Escape') shut.current() }
    window.addEventListener('keydown', key)
    return () => {
      window.removeEventListener('keydown', key)
      page.inert = false
      root.style.overflow = ''; document.body.style.paddingRight = ''
      from?.focus?.({ preventScroll: true })
    }
  }, [])

  const link = 'inline-flex min-h-11 items-center gap-2.5 font-medium underline decoration-moss decoration-1 underline-offset-[6px] transition-colors hover:text-accent hover:decoration-accent'
  const rows = [['Problem', p.problem], ['My contribution', p.contribution]].filter(([, v]) => v)

  return createPortal(
    <motion.div className="fixed inset-0 z-[60] overflow-y-auto overscroll-contain bg-void/88 p-3 sm:p-6 lg:p-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <motion.div role="dialog" aria-modal="true" aria-labelledby="details-title" className="relative mx-auto max-w-[76rem] border border-moss bg-card" initial={{ y: 28 }} animate={{ y: 0 }} exit={{ y: 16 }} transition={{ duration: 0.45, ease }}>
        <div className="sticky top-0 z-10 flex min-h-14 items-center justify-between gap-4 border-b border-line bg-card pr-1.5 pl-6 sm:pl-9">
          <p className="label text-gold">{label}</p>
          <div className="flex items-center gap-4">
            {p.status && <p className="label flex items-center gap-2.5 text-accent max-sm:hidden"><span aria-hidden="true" className="size-2 bg-accent" />{p.status}</p>}
            <button ref={close} type="button" onClick={onClose} aria-label="Close project details" className="grid size-11 place-items-center transition-colors hover:text-accent"><X size={22} aria-hidden="true" /></button>
          </div>
        </div>
        <div className="grid lg:grid-cols-2">
          <div className="lg:border-r lg:border-line">
            <img src={p.image} alt={p.imageAlt || ''} width="1400" height="875" className="aspect-16/10 w-full object-cover object-left" />
            <div className="hidden space-y-5 p-9 lg:block"><Proof project={p} /></div>
          </div>
          <div className="space-y-5 p-6 sm:p-9">
            <h2 id="details-title" className="text-[clamp(1.8rem,2.9vw,2.6rem)] leading-[1.05] font-semibold tracking-tight">{p.title}</h2>
            <p className="text-ink/90">{p.description}</p>
            <dl className="space-y-4 border-t border-line pt-5">
              {rows.map(([k, v]) => <div key={k}><dt className="font-medium">{k}</dt><dd className="mt-1 text-mute">{v}</dd></div>)}
              <div><dt className="font-medium">Built with</dt><dd className="mt-1 font-mono text-[0.9375rem] text-accent">{p.tech.join(', ')}</dd></div>
            </dl>
            {(p.github || p.demo) && (
              <div className="flex flex-wrap items-center gap-x-7 gap-y-1">
                {p.github && <a className={link} href={p.github} target="_blank" rel="noreferrer"><GitHubIcon size={18} /> Source code<span className="sr-only"> for {p.title}</span></a>}
                {p.demo && <a className={link} href={p.demo} target="_blank" rel="noreferrer">Live demo<span className="sr-only"> of {p.title}</span> <ArrowUpRight size={18} aria-hidden="true" /></a>}
              </div>
            )}
            <div className="space-y-5 border-t border-line pt-5 lg:hidden"><Proof project={p} /></div>
          </div>
        </div>
      </motion.div>
    </motion.div>,
    document.body,
  )
}

function Proof({ project: p }) {
  return (
    <>
      {p.highlights?.length > 0 && (
        <div>
          <h3 className="font-sans font-medium">Under the hood</h3>
          <ul className="mt-2 space-y-2 text-mute">{p.highlights.map((h) => <li key={h} className="relative pl-5 before:absolute before:top-[0.65em] before:left-0 before:size-1.5 before:bg-accent">{h}</li>)}</ul>
        </div>
      )}
      {p.flow?.length > 0 && <Flow steps={p.flow} />}
    </>
  )
}
