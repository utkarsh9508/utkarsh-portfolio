import { motion } from 'framer-motion'
import { Decode } from './Motion'

/** Small index label plus a heading whose lines rise into place once. */
export default function SectionHeading({ id, index, label, lines, className = '' }) {
  return (
    <div className={className}>
      <p className="label mb-6 text-accent"><Decode text={`${index} / ${label}`} /></p>
      <motion.h2 id={id} className="heading" initial="hide" whileInView="show" viewport={{ once: true, amount: 0.4 }} transition={{ staggerChildren: 0.09 }}>
        {lines.map((line, i) => (
          <span key={line} className="-my-[0.05em] block overflow-hidden py-[0.05em]">
            <motion.span className={`block ${i === lines.length - 1 ? 'emerald' : 'metal'}`} variants={{ hide: { y: '108%' }, show: { y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } } }}>{line} </motion.span>
          </span>
        ))}
      </motion.h2>
    </div>
  )
}
