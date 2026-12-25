import { motion } from 'framer-motion'
import { education } from '../data/education'
import { site } from '../data/site'
import scene from '../assets/scene-background.webp'
import sceneSm from '../assets/scene-background-sm.webp'
import Backdrop from '../components/Backdrop'
import GhostWord from '../components/GhostWord'
import SectionHeading from '../components/SectionHeading'
import { DrawLine, inView, item, list } from '../components/Motion'
import { Reveal, Todo } from '../components/Primitives'

export default function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="relative isolate py-24 md:py-36">
      <Backdrop large={scene} small={sceneSm} strength={0.5} />
      <GhostWord>Foundation</GhostWord>
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-16">
        <SectionHeading id="education-title" index="05" label="Background" lines={['The', 'foundation.']} className="lg:col-span-5" />
        <ol className="space-y-16 lg:col-span-7">
          {education.map((e) => {
            const fields = e.fields.filter((f) => f.value || site.showPlaceholders)
            return (
              <Reveal as="li" key={e.degree} className="relative border border-line bg-card/93 p-6 sm:p-9">
                <DrawLine vertical className="inset-y-0 left-0" />
                <p className="label flex items-center gap-3 text-accent"><span aria-hidden="true" className="status" />{e.status}</p>
                <h3 className="mt-4 text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.08] font-semibold tracking-tight">{e.degree}</h3>
                <p className="mt-3 text-xl text-mute">{e.institution}</p>
                {fields.length > 0 && (
                  <motion.dl {...inView} variants={list} className="mt-8 border-t border-line">
                    {fields.map((f) => <motion.div variants={item} key={f.label} className="grid gap-x-8 gap-y-1 border-b border-line py-4 sm:grid-cols-[13rem_1fr]"><dt className="text-mute">{f.label}</dt><dd>{Array.isArray(f.value) ? <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2">{f.value.map((v) => <li key={v}>{v}</li>)}</ul> : f.value || <Todo>Add {f.label === 'CGPA' ? 'CGPA' : f.label.toLowerCase()}</Todo>}</dd></motion.div>)}
                  </motion.dl>
                )}
              </Reveal>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
