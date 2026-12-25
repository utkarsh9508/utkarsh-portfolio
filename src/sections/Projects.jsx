import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { projects } from '../data/projects'
import { visible } from '../lib/helpers'
import scene from '../assets/scene-missions.webp'
import sceneSm from '../assets/scene-missions-sm.webp'
import Backdrop from '../components/Backdrop'
import GhostWord from '../components/GhostWord'
import ProjectDetails from '../components/ProjectDetails'
import SectionHeading from '../components/SectionHeading'
import { Brackets, Decode, followLight } from '../components/Motion'
import { Reveal, Todo } from '../components/Primitives'
import { GitHubIcon } from '../components/BrandIcons'

const number = (i) => `Mission ${String(i + 1).padStart(3, '0')}`
const Value = ({ value, todo }) => value || <Todo>{todo}</Todo>

function Status({ value }) {
  if (!value) return <Todo>Add status</Todo>
  return <span className="label flex items-center gap-2.5 text-accent"><span aria-hidden="true" className="size-2 bg-accent" />{value}</span>
}

/** Lets a click anywhere on a card open it, except on its own links or while selecting text. */
const opens = (open) => ({
  'data-open': true,
  onClick: (e) => { if (!e.target.closest('a, button') && !window.getSelection()?.toString()) open() },
})

function Links({ project: p, open }) {
  const link = 'inline-flex min-h-11 items-center gap-2.5 font-medium underline decoration-moss decoration-1 underline-offset-[6px] transition-colors hover:text-accent hover:decoration-accent'
  return (
    <div className="flex flex-wrap items-center gap-x-7 gap-y-2">
      <button type="button" className={link} onClick={open}>View details<span className="sr-only"> of {p.title}</span></button>
      {p.github ? <a className={link} href={p.github} target="_blank" rel="noreferrer"><GitHubIcon size={18} /> Source code<span className="sr-only"> for {p.title}</span></a> : p.placeholder && <Todo>Add GitHub link</Todo>}
      {p.demo ? <a className={link} href={p.demo} target="_blank" rel="noreferrer">Live demo<span className="sr-only"> of {p.title}</span> <ArrowUpRight size={18} aria-hidden="true" /></a> : p.placeholder && <Todo>Add demo link</Todo>}
    </div>
  )
}

function Briefing({ project: p, stacked, open }) {
  return (
    <>
      <p className="text-mute"><Value value={p.description} todo="Add a short description" /></p>
      <dl className="grid gap-4 border-t border-line pt-5">
        {[['Problem', p.problem, 'Add the problem it solves'], ['My contribution', p.contribution, 'Add what you built'], ['Built with', p.tech.join(', '), 'Add technologies']].map(([k, v, todo]) => (
          <div key={k} className={`grid gap-x-6 gap-y-1 ${stacked ? '' : 'sm:grid-cols-[8.5rem_1fr]'}`}><dt className="font-medium">{k}</dt><dd className="text-mute"><Value value={v} todo={todo} /></dd></div>
        ))}
      </dl>
      <Links project={p} open={open} />
    </>
  )
}

function Thumb({ project: p, className }) {
  return (
    <div className={`relative overflow-hidden bg-second ${className}`}>
      <img src={p.image} alt={p.imageAlt || ''} loading="lazy" width="1400" height="875" className="absolute inset-0 h-full w-full object-cover object-left" />
      <div className="absolute inset-0 bg-void/20 transition-opacity duration-500 group-hover:opacity-0" />
      <Brackets />
    </div>
  )
}

function Featured({ project, open }) {
  return (
    <article {...opens(open)} className="group grid cursor-pointer lg:grid-cols-12">
      <Thumb project={project} className="aspect-16/10 lg:col-span-8 lg:col-start-1 lg:row-start-1 lg:aspect-auto lg:min-h-[41rem]" />
      <div onPointerMove={followLight} className="lit relative space-y-5 border border-line bg-card p-6 transition-colors duration-300 group-hover:border-moss sm:p-9 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:my-12 lg:self-center">
        <div className="flex flex-wrap items-center justify-between gap-3"><p className="label text-gold"><Decode text={number(0)} /></p><Status value={project.status} /></div>
        <h3 className="text-[clamp(2rem,3.4vw,3rem)] leading-[1.02] font-semibold tracking-tight">{project.title}</h3>
        <Briefing project={project} open={open} />
      </div>
    </article>
  )
}

function Card({ project, i, open }) {
  return (
    <article {...opens(open)} onPointerMove={followLight} className="lit group cursor-pointer relative flex h-full flex-col border border-line bg-card transition-colors duration-300 hover:border-moss">
      <Thumb project={project} className="aspect-16/10" />
      <div className="flex flex-1 flex-col gap-5 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3"><p className="label text-gold"><Decode text={number(i)} /></p><Status value={project.status} /></div>
        <h3 className="text-3xl leading-tight font-semibold tracking-tight">{project.title}</h3>
        <Briefing project={project} stacked open={open} />
      </div>
    </article>
  )
}

export default function Projects() {
  const all = visible(projects)
  const [first, ...rest] = all
  const [chosen, setChosen] = useState(null)
  return (
    <section id="projects" aria-labelledby="projects-title" className="relative isolate py-24 md:py-36">
      <Backdrop large={scene} small={sceneSm} strength={0.5} />
      <GhostWord>Missions</GhostWord>
      <div className="wrap">
        <SectionHeading id="projects-title" index="03" label="Missions" lines={['Ideas turned', 'into reality.']} />
        {first ? (
          <>
            <Reveal className="mt-14"><Featured project={first} open={() => setChosen(0)} /></Reveal>
            {rest.length > 0 && <ul className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{rest.map((p, i) => <Reveal as="li" key={p.title} delay={(i % 3) * 0.08}><Card project={p} i={i + 1} open={() => setChosen(i + 1)} /></Reveal>)}</ul>}
          </>
        ) : (
          <p className="mt-10 max-w-xl text-xl text-mute">The first projects are being prepared. Until then, <a className="text-ink underline decoration-accent underline-offset-4" href="#contact">get in touch</a>.</p>
        )}
      </div>
      <AnimatePresence>{chosen !== null && <ProjectDetails key={chosen} project={all[chosen]} label={number(chosen)} onClose={() => setChosen(null)} />}</AnimatePresence>
    </section>
  )
}
