import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'

/** Card that leans towards the pointer, with a strip of light sliding over it. */
export default function Tilt({ children, className = '' }) {
  const still = useReducedMotion()
  const x = useMotionValue(0), y = useMotionValue(0)
  const spring = { stiffness: 140, damping: 18 }
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-9, 9]), spring)
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [7, -7]), spring)
  const shine = useSpring(useTransform(x, [-0.5, 0.5], [-60, 60]), spring)
  const shineX = useTransform(shine, (v) => `${v}%`)
  if (still) return <div className={className}>{children}</div>
  const move = (e) => {
    if (e.pointerType !== 'mouse') return
    const b = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - b.left) / b.width - 0.5); y.set((e.clientY - b.top) / b.height - 0.5)
  }
  return (
    <div style={{ perspective: 1100 }} onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0) }}>
      <motion.div className={`relative ${className}`} style={{ rotateX, rotateY }}>
        {children}
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden"><motion.span className="absolute inset-0 bg-[linear-gradient(105deg,transparent_40%,rgb(232_236_232/.13)_50%,transparent_60%)]" style={{ x: shineX }} /></span>
      </motion.div>
    </div>
  )
}
