import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { achievements } from '../data/achievements'
import { visible } from '../lib/helpers'
import scene from '../assets/scene-intelligence.webp'
import sceneSm from '../assets/scene-intelligence-sm.webp'
import Backdrop from '../components/Backdrop'
import GhostWord from '../components/GhostWord'
import SectionHeading from '../components/SectionHeading'
import { ease, followLight } from '../components/Motion'
import { Reveal } from '../components/Primitives'

/** A case-file card. Details not supplied yet appear blacked out. */
function File({ a }) {
  return (
    <article className="flex h-full flex-col transition-transform duration-300 ease-out hover:-translate-y-1.5">
      <p className={`label w-fit border border-b-0 border-line bg-card px-4 pt-2 pb-1.5 ${a.placeholder ? 'text-mute' : 'text-gold'}`}>{a.type}</p>
      <div onPointerMove={followLight} className="lit relative flex flex-1 flex-col border border-line bg-card p-6">
        <h3 className="text-2xl leading-tight font-semibold">{a.title}</h3>
        {a.placeholder ? (
          <motion.dl initial="hide" whileInView="show" viewport={{ once: true, amount: 0.5 }} className="mt-6 space-y-2.5 text-mute">
            {[['Issued by', '9rem'], ['Date', '5.5rem'], ['Details', '11rem']].map(([k, w], i) => <div key={k} className="flex items-center gap-4"><dt className="w-20 shrink-0">{k}</dt><dd className="min-w-0 flex-1"><motion.span className="redacted origin-left" style={{ width: w }} variants={{ hide: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.7, delay: 0.25 + i * 0.14, ease } } }} /><span className="sr-only">Not added yet</span></dd></div>)}
          </motion.dl>
        ) : (
          <>
            <p className="mt-3">{[a.issuer, a.date].filter(Boolean).join(', ')}</p>
            {a.description && <p className="mt-3 text-mute">{a.description}</p>}
            {a.results && <dl className="mt-4 border-t border-line">{a.results.map(([k, v]) => <div key={k + v} className="flex flex-wrap justify-between gap-x-5 border-b border-line py-2.5"><dt className="text-mute">{k}</dt><dd>{v}</dd></div>)}</dl>}
            {a.link && <a className="mt-auto inline-flex min-h-11 w-fit items-center gap-2 pt-4 font-medium text-accent underline underline-offset-4" href={a.link} target="_blank" rel="noreferrer">View certificate<span className="sr-only">: {a.title}</span> <ArrowUpRight size={18} aria-hidden="true" /></a>}
          </>
        )}
      </div>
    </article>
  )
}

export default function Achievements() {
  const list = visible(achievements)
  if (!list.length) return null
  const wide = [0, 4, 2][list.length % 3] // fill every row: four files go two by two, five go two then three
  return (
    <section id="achievements" data-nav="education" aria-labelledby="achievements-title" className="relative isolate border-t border-line bg-second py-24 md:py-36">
      <Backdrop large={scene} small={sceneSm} strength={0.5} fade="var(--color-second)" />
      <GhostWord reverse>Progress</GhostWord>
      <div className="wrap">
        <SectionHeading id="achievements-title" index="06" label="Intelligence" lines={['Progress is', 'the proof.']} />
        <ul className="mt-14 grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-6">
          {list.map((a, i) => <Reveal as="li" key={a.type + a.title} delay={(i % 3) * 0.06} className={i < wide ? 'lg:col-span-3' : 'lg:col-span-2'}><File a={a} /></Reveal>)}
        </ul>
      </div>
    </section>
  )
}
