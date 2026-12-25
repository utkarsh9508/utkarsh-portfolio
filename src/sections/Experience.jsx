import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { experience } from '../data/experience'
import { visible } from '../lib/helpers'
import scene from '../assets/scene-timeline.webp'
import sceneSm from '../assets/scene-timeline-sm.webp'
import Backdrop from '../components/Backdrop'
import GhostWord from '../components/GhostWord'
import SectionHeading from '../components/SectionHeading'
import { ease, inView, item, list } from '../components/Motion'
import { Brackets } from '../components/Motion'
import { Reveal, Todo } from '../components/Primitives'

export default function Experience() {
  const track = useRef(null)
  const { scrollYProgress } = useScroll({ target: track, offset: ['start 65%', 'end 65%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 140, damping: 30 })

  return (
    <section id="experience" aria-labelledby="experience-title" className="relative isolate border-y border-line bg-second py-24 md:py-36">
      <Backdrop large={scene} small={sceneSm} strength={0.42} fade="var(--color-second)" />
      <GhostWord reverse>Timeline</GhostWord>
      <div className="wrap">
        <SectionHeading id="experience-title" index="04" label="Timeline" lines={['Every step', 'builds the story.']} />
        <div ref={track} className="relative mt-16">
          <div aria-hidden="true" className="absolute inset-y-2 left-[5px] w-px bg-line md:left-[calc(33.333%+5px)]"><motion.div className="h-full w-px origin-top bg-accent" style={{ scaleY }} /></div>
          <ol className="space-y-16 md:space-y-20">
            {visible(experience).map((e) => (
              <Reveal as="li" key={e.organisation} className="relative grid gap-4 pl-8 md:grid-cols-3 md:gap-0 md:pl-0">
                <motion.span aria-hidden="true" className={`absolute top-2 left-0 size-[11px] md:left-[33.333%] ${e.placeholder ? 'border border-moss bg-second' : 'bg-accent'}`} initial={{ scale: 0, rotate: 45 }} whileInView={{ scale: 1, rotate: 0 }} viewport={{ once: true, margin: '0px 0px -35% 0px' }} transition={{ duration: 0.7, ease }} />
                <div className="w-fit border border-line bg-second/90 px-5 py-4 md:mr-10 md:max-w-[19rem] md:self-start">
                  <p className="label text-accent">{e.kind}</p>
                  <p className="mt-3 font-display text-2xl leading-tight font-semibold">{e.duration || <Todo>Add the dates</Todo>}</p>
                  {e.place && <p className="mt-2 text-mute">{e.place}</p>}
                </div>
                <div className="border border-line bg-card/93 p-6 sm:p-8 md:col-span-2 md:ml-12">
                  <h3 className={`text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.02] font-semibold tracking-tight ${e.placeholder && !e.photo ? 'text-mute' : ''}`}>{e.organisation}</h3>
                  <p className="mt-3 text-xl font-medium text-accent">{e.role || <Todo>Add what you did there</Todo>}</p>
                  {e.photo && <div className="group relative mt-6 aspect-[27/25] max-w-[27rem] overflow-hidden"><img src={e.photo} alt={e.photoAlt || ''} loading="lazy" width="810" height="750" className="h-full w-full object-cover saturate-[.72] transition-[filter] duration-500 group-hover:saturate-100" /><Brackets /></div>}
                  {e.responsibilities.length > 0 && (
                    <><h4 className="mt-7 font-medium">Responsibilities</h4>
                    <motion.ul {...inView} variants={list} className="mt-3 max-w-[40rem] border-t border-line">{e.responsibilities.map((r) => <motion.li variants={item} key={r} className="border-b border-line py-3.5 text-mute">{r}</motion.li>)}</motion.ul></>
                  )}
                  {e.accomplishments.length > 0
                    ? <div className="mt-6"><h4 className="font-medium">Outcomes</h4><ul className="mt-2 list-disc space-y-1 pl-5 text-mute marker:text-accent">{e.accomplishments.map((a) => <li key={a}>{a}</li>)}</ul></div>
                    : !e.placeholder && <div className="mt-6"><Todo>Add an accomplishment you can verify</Todo></div>}
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
