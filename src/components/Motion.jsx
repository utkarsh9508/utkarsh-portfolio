import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'

// Every animation shared between sections lives here.
// All of them switch off when the visitor's device asks for reduced motion.

export const ease = [0.16, 1, 0.3, 1]

/** Parent and child settings for lists whose items arrive one after another. */
export const list = { hide: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } } }
export const item = { hide: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }
export const inView = { initial: 'hide', whileInView: 'show', viewport: { once: true, amount: 0.2 } }

const GLYPHS = 'ABCDEFGHKLMNPRSTUVXYZ0123456789/#+'

/** Technical label that decodes from left to right, once. Screen readers get the plain text. */
export function Decode({ text }) {
  const ref = useRef(null)
  const seen = useInView(ref, { once: true, amount: 0.8 })
  const still = useReducedMotion()
  const [shown, setShown] = useState(still ? text : '')
  useEffect(() => {
    if (still) { setShown(text); return }
    if (!seen) return
    let frame, last = 0
    const start = performance.now(), length = 350 + text.length * 32
    const tick = (now) => {
      const solved = Math.floor(((now - start) / length) * text.length)
      if (solved >= text.length) { setShown(text); return }
      if (now - last > 45) {
        last = now
        setShown([...text].map((c, i) => (i < solved || c === ' ' ? c : i < solved + 6 ? GLYPHS[Math.floor(Math.random() * GLYPHS.length)] : ' ')).join(''))
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [seen, still, text])
  return <span ref={ref}><span className="sr-only">{text}</span><span aria-hidden="true" className="whitespace-pre-wrap">{shown || '\u00a0'}</span></span>
}

/** Picture frame that opens from one side while a thin line of light leads the edge. */
export function Wipe({ children, className = '' }) {
  const still = useReducedMotion()
  if (still) return <div className={className}>{children}</div>
  const move = { duration: 1.3, ease: [0.65, 0, 0.2, 1] }
  return (
    <motion.div className={`relative ${className}`} initial="hide" whileInView="show" viewport={{ once: true, amount: 0.25 }}>
      <motion.div className="h-full w-full" variants={{ hide: { clipPath: 'inset(0% 100% 0% 0%)' }, show: { clipPath: 'inset(0% 0% 0% 0%)', transition: move } }}>{children}</motion.div>
      <motion.span aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-0.5 bg-ink shadow-[0_0_24px_4px_rgb(164_198_168/.5)]" variants={{ hide: { left: '0%', opacity: 1 }, show: { left: '100%', opacity: 0, transition: { left: move, opacity: { delay: 1.05, duration: 0.25 } } } }} />
    </motion.div>
  )
}

/** Line that draws itself. vertical={true} draws downwards. */
export function DrawLine({ vertical = false, className = '' }) {
  const axis = vertical ? 'scaleY' : 'scaleX'
  return <motion.span aria-hidden="true" className={`pointer-events-none absolute block bg-accent ${vertical ? 'w-px origin-top' : 'h-px origin-left'} ${className}`} initial={{ [axis]: 0 }} whileInView={{ [axis]: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, ease }} />
}

/** Four corner brackets that close in when the parent "group" is hovered. */
export function Brackets() {
  const corner = 'absolute size-6 border-ink opacity-0 transition-all duration-300 group-hover:opacity-90'
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0">
      <span className={`${corner} top-1 left-1 border-t border-l group-hover:top-4 group-hover:left-4`} />
      <span className={`${corner} top-1 right-1 border-t border-r group-hover:top-4 group-hover:right-4`} />
      <span className={`${corner} bottom-1 left-1 border-b border-l group-hover:bottom-4 group-hover:left-4`} />
      <span className={`${corner} right-1 bottom-1 border-r border-b group-hover:right-4 group-hover:bottom-4`} />
    </span>
  )
}

/** Moves a card's soft highlight under the pointer. Use with the "lit" class. */
export const followLight = (e) => {
  const box = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--x', `${e.clientX - box.left}px`)
  e.currentTarget.style.setProperty('--y', `${e.clientY - box.top}px`)
}

const Word = ({ progress, from, to, children }) => <motion.span style={{ opacity: useTransform(progress, [from, to], [0.22, 1]) }}>{children} </motion.span>

/** Sentence that lights up word by word as it scrolls into the page. */
export function ReadingLight({ text, className }) {
  const ref = useRef(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 92%', 'end 58%'] })
  if (still) return <p className={className}>{text}</p>
  const words = text.split(' ')
  return <p ref={ref} className={className}>{words.map((w, i) => <Word key={i} progress={scrollYProgress} from={i / words.length} to={(i + 1) / words.length}>{w}</Word>)}</p>
}

/** Thin line along the top of the screen showing how far down the page you are. */
export function PageProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 32 })
  return <motion.span aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 origin-left bg-accent" style={{ scaleX }} />
}
