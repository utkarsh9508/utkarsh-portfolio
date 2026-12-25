import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { site } from '../data/site'
import { ResumeButton, SocialLinks, buttonStyles } from '../components/Primitives'
import { Decode, ease } from '../components/Motion'
import Seal from '../components/Seal'
import WindowType from '../components/WindowType'
import city from '../assets/city.webp'
import citySm from '../assets/city-sm.webp'
import towers from '../assets/city-front.webp'
import towersSm from '../assets/city-front-sm.webp'

const rise = { hide: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }
const line = { hide: { y: '108%' }, show: { y: 0, transition: { duration: 0.7, ease } } }

// Slow air traffic: [height, seconds, starting point, direction]
const traffic = [[330, 46, -8, 1], [420, 58, -31, -1], [520, 40, -22, 1], [610, 64, -50, -1], [260, 70, -40, 1]]
// Columns of light rising between the towers: [left %, width %, seconds]
const shafts = [[8, 5, 9], [27, 3.5, 13], [47, 6, 11], [63, 3, 8], [88, 5, 12]]

const Picture = ({ large, small }) => (
  <picture>
    <source media="(max-width: 768px)" srcSet={small} />
    <img src={large} alt="" data-hero-art width="2400" height="1350" fetchPriority="high" className="absolute inset-0 h-full w-full" />
  </picture>
)

export default function Hero() {
  const still = useReducedMotion()
  const { scrollY } = useScroll()
  const cityY = useTransform(scrollY, [0, 900], ['0%', still ? '0%' : '12%'])
  const typeY = useTransform(scrollY, [0, 900], [0, still ? 0 : 260])
  const copyY = useTransform(scrollY, [0, 900], ['0%', still ? '0%' : '10%'])
  const copyFade = useTransform(scrollY, [0, 760], [1, still ? 1 : 0.1])

  // If the device can't keep up (under about 25 frames a second), drop the mist, light beams and aircraft.
  const [light, setLight] = useState(false)
  useEffect(() => {
    if (still) return
    let frame, count = 0, from = 0
    const step = (now) => {
      from ||= now
      if (now - from < 2000) { count++; frame = requestAnimationFrame(step) }
      else if (count < 50 && !document.hidden) setLight(true)
    }
    const wait = setTimeout(() => { frame = requestAnimationFrame(step) }, 3500)
    return () => { clearTimeout(wait); cancelAnimationFrame(frame) }
  }, [still])

  // On a computer the words drift against the city as the pointer moves, so they sit deep in the scene.
  const px = useMotionValue(0)
  const sx = useSpring(px, { stiffness: 50, damping: 18 })
  const cityX = useTransform(sx, (v) => v * -26)
  const manX = useTransform(sx, (v) => v * -44)
  const typeX = useTransform(sx, (v) => v * 18)
  useEffect(() => {
    if (still || !window.matchMedia('(pointer: fine)').matches) return
    const move = (e) => { if (window.scrollY < window.innerHeight) px.set(e.clientX / window.innerWidth - 0.5) }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [still])

  return (
    <section id="home" aria-labelledby="hero-title" className="relative flex min-h-svh flex-col justify-end overflow-hidden">
      <motion.div aria-hidden="true" className="absolute inset-0 origin-[50%_40%] [container-type:size]" initial={still ? false : { scale: 1.06 }} animate={{ scale: 1 }} transition={{ duration: 2.6, ease }}>
        <motion.div className="stage" style={{ y: cityY }}>
          <motion.div className="absolute inset-0" style={{ x: cityX, scale: 1.04 }}>
            <Picture large={city} small={citySm} />
            {!light && shafts.map(([l, w, s]) => <span key={l} className="shaft" style={{ left: `${l}%`, width: `${w}%`, animationDuration: `${s}s`, animationDelay: `${-l / 7}s` }} />)}
          </motion.div>
        </motion.div>
        <div className="absolute inset-x-0 top-0 h-[62%] bg-linear-to-b from-void/80 via-void/45 to-transparent" />
        <motion.div className="absolute inset-x-0 top-16 h-[21svh] lg:h-[31svh] landscape:max-lg:opacity-35" style={{ x: typeX, y: typeY }}>
          <WindowType words={site.skylineWords} span={0.85} className="h-full w-full opacity-85" />
        </motion.div>
        <motion.div className="stage" style={{ y: cityY }}>
          <motion.div className="absolute inset-0" style={{ x: cityX, scale: 1.04 }}>
            {!still && !light && traffic.map(([y, secs, delay, way]) => (
              <span key={y} className="craft" style={{ top: `${y / 13.5}%`, animationDuration: `${secs}s`, animationDelay: `${delay}s`, animationDirection: way > 0 ? 'normal' : 'reverse' }}><i /></span>
            ))}
            <Picture large={towers} small={towersSm} />
          </motion.div>
        </motion.div>
        {!light && <div className="mist" />}
        {site.heroPhoto && (
          <motion.div className="hero-man" style={{ x: manX }}>
            <span className="hero-light" />
            <motion.img src={site.heroPhoto} alt="" data-hero-art width="620" height="1250" className="relative h-full w-auto" initial={still ? false : { opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease }} />
          </motion.div>
        )}
        <div className="absolute inset-0 bg-[linear-gradient(to_top,#0a0d0b_4%,rgb(10_13_11/.92)_34%,rgb(10_13_11/.66)_56%,transparent_74%)] lg:bg-[linear-gradient(to_top,#0a0d0b_1%,rgb(10_13_11/.5)_30%,transparent_58%),radial-gradient(75%_75%_at_12%_82%,rgb(10_13_11/.92)_0%,rgb(10_13_11/.7)_45%,transparent_100%)]" />
      </motion.div>

      <motion.div style={{ y: copyY, opacity: copyFade }} className="wrap relative pt-[52svh] pb-7 lg:pt-[40svh]">
        <motion.div initial={still ? false : 'hide'} animate="show" transition={{ staggerChildren: 0.05 }}>
          <motion.p variants={rise} className="label text-accent"><Decode text="00 / Initialization" /></motion.p>
          <h1 id="hero-title" className="mt-3">
            <motion.span variants={rise} className="block text-[clamp(1.6rem,2.4vw,2.25rem)] leading-tight font-semibold">{site.name}<span className="sr-only">. </span></motion.span>
            <span className="mt-3 block text-[min(13.5vw,8.6svh)] leading-[0.94] font-bold tracking-[-0.045em] uppercase md:text-[clamp(2.6rem,min(5.6vw,10.5svh),6.25rem)]">
              {site.headline.map((l, i) => <span key={l} className="-my-[0.05em] block overflow-hidden py-[0.05em]"><motion.span variants={line} className={`block ${i === site.headline.length - 1 ? 'emerald' : 'metal'}`}>{l} </motion.span></span>)}
            </span>
          </h1>
          <motion.p variants={rise} className="label mt-6 text-ink">{site.designations.join(' | ')}</motion.p>
          <motion.p variants={rise} className="mt-3 max-w-[31rem] text-lg leading-relaxed text-ink/90">{site.intro}</motion.p>
          <motion.div variants={rise} className="mt-7 flex flex-wrap items-center gap-3">
            <a href="#projects" className={buttonStyles.primary}>Explore my work</a>
            <ResumeButton />
            <SocialLinks boxed />
          </motion.div>
          <motion.div variants={rise} className="absolute right-[29rem] bottom-32 hidden opacity-75 xl:block"><Seal className="size-28" /></motion.div>
          <motion.div variants={rise} className="mt-8 flex items-center justify-between gap-6 border-t border-ink/20 pt-4">
            {site.availability && <p className="flex items-center gap-3 text-[0.9375rem]"><span aria-hidden="true" className="status" />{site.availability}</p>}
            <a href="#about" aria-label="Scroll to About" className="ml-auto grid size-11 place-items-center overflow-hidden border border-ink/35 transition-colors hover:border-accent hover:text-accent">
              <motion.span animate={still ? undefined : { y: [0, 5, 0] }} transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}><ArrowDown size={19} aria-hidden="true" /></motion.span>
            </a>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}
