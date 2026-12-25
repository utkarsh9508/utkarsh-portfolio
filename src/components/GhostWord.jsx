import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

/** Huge outlined word behind a section. It slides sideways as you scroll, and light runs through it. */
export default function GhostWord({ children, reverse = false, className = 'top-10 md:top-14' }) {
  const ref = useRef(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], still ? ['0%', '0%'] : reverse ? ['-22%', '6%'] : ['14%', '-26%'])
  return (
    <div ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-x-0 -z-10 overflow-hidden ${className}`}>
      <motion.p style={{ x }} className="ghost w-max font-display leading-[0.95] font-bold whitespace-nowrap uppercase">{children}</motion.p>
    </div>
  )
}
