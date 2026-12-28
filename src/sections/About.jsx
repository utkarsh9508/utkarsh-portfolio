import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { about } from '../data/about'
import { site } from '../data/site'
import GhostWord from '../components/GhostWord'
import SectionHeading from '../components/SectionHeading'
import Tilt from '../components/Tilt'
import { ReadingLight, Wipe, inView, item, list } from '../components/Motion'
import { Reveal } from '../components/Primitives'

export default function About() {
  const frame = useRef(null)
  const { scrollYProgress } = useScroll({ target: frame, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-5%', '5%'])

  return (
    <section id="about" aria-labelledby="about-title" className="relative isolate py-24 md:py-36">
      <GhostWord>Identity</GhostWord>
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <figure className="max-w-[27rem] lg:sticky lg:top-28 lg:max-w-none">
            <Tilt className="border border-line bg-card p-3">
              <Wipe><div ref={frame} className="relative aspect-4/5 overflow-hidden bg-second">
                <motion.img src={about.photo} alt={about.photoAlt} loading="lazy" width="880" height="1100" style={{ y, scale: 1.1 }} className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute -inset-px bg-[linear-gradient(to_top,#0a0d0b_4%,rgb(10_13_11/.86)_19%,transparent_40%)]" />
                <figcaption className="absolute inset-x-6 bottom-6">
                  <p className="metal font-display text-[2.6rem] leading-none font-bold tracking-tight uppercase">{site.name}</p>
                  <p className="mt-2 text-ink">{site.designations[0]}</p>
                  <p className="label mt-1 text-accent">VIT Vellore, B.Tech CSE</p>
                </figcaption>
              </div></Wipe>
            </Tilt>
          </figure>
        </Reveal>

        <div className="lg:col-span-7">
          <SectionHeading id="about-title" index="01" label="Identity" lines={['The person', 'behind the', 'system.']} />
          <Reveal as="p" className="mt-10 max-w-[36rem] font-display text-[1.375rem] leading-[1.45] text-ink md:text-[1.625rem]">{about.lead}</Reveal>
          <Reveal className="mt-7 max-w-[38rem] space-y-4 leading-[1.75] text-mute">{about.paragraphs.map((p) => <p key={p}>{p}</p>)}</Reveal>
          <Reveal as="dl" className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-2">
            {about.facts.map((f) => <div key={f.label} className="bg-card px-5 py-4"><dt className="text-[0.9375rem] text-mute">{f.label}</dt><dd className="mt-1 leading-snug font-medium">{f.value}</dd></div>)}
          </Reveal>
          <Reveal className="mt-10">
            <h3 className="text-xl font-semibold">Areas I'm developing</h3>
            <motion.ul {...inView} variants={list} className="mt-4 grid border-t border-line sm:grid-cols-2 sm:gap-x-8">
              {about.developing.map((d) => <motion.li variants={item} key={d} className="border-b border-line py-3">{d}</motion.li>)}
            </motion.ul>
          </Reveal>
          <ReadingLight text={about.statement} className="mt-12 max-w-[38rem] font-display text-[1.6rem] leading-[1.25] text-gold md:text-[2.1rem]" />
        </div>
      </div>
    </section>
  )
}
