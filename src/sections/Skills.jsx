import { skillGroups } from '../data/skills'
import WindowType from '../components/WindowType'
import room from '../assets/room.webp'
import scene from '../assets/scene-arsenal.webp'
import sceneSm from '../assets/scene-arsenal-sm.webp'
import Backdrop from '../components/Backdrop'
import SectionHeading from '../components/SectionHeading'
import { followLight } from '../components/Motion'
import { Reveal } from '../components/Primitives'

// The wall screen spells out the shorter skill names, one after another.
const screenWords = skillGroups.flatMap((g) => g.skills.map((s) => s.name)).filter((n) => n.length <= 10)

function Skill({ skill: s }) {
  return (
    <li title={s.note} className="flex min-h-11 items-center gap-3.5 border-t border-line py-2">
      <s.icon size={19} strokeWidth={1.5} className="shrink-0 text-accent" aria-hidden="true" />
      <span className="min-w-0 flex-1 leading-snug font-medium">{s.name}{s.level && <span className="block text-[0.9375rem] font-normal text-mute">{s.level}</span>}</span>
    </li>
  )
}

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="relative isolate border-y border-line bg-second pb-24 md:pb-32">
      <Backdrop large={scene} small={sceneSm} strength={0.5} fade="var(--color-second)" className="top-[clamp(15rem,36vw,35rem)]" />
      <div aria-hidden="true" className="relative h-[clamp(17rem,40vw,39rem)] overflow-hidden [container-type:inline-size]">
        <div className="room">
          <img src={room} alt="" loading="lazy" width="1800" height="900" className="absolute inset-0 h-full w-full" />
          <WindowType words={screenWords} cell={[3, 3]} minCell={2} gap={1} fill={0.42} hold={2800} ambient={0.03} className="absolute top-[30.5%] left-[37.6%] h-[23%] w-[24.8%]" />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(to_top,#151c17_0%,rgb(21_28_23/.6)_24%,transparent_50%),linear-gradient(to_bottom,#0a0d0b_0%,transparent_22%)]" />
      </div>
      <div className="wrap relative -mt-10 lg:-mt-24">
        <SectionHeading id="skills-title" index="02" label="Arsenal" lines={['Tools of', 'the trade.']} />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g, i) => (
            <Reveal key={g.id} delay={(i % 3) * 0.06} onPointerMove={followLight} className="lit relative border border-line bg-card p-6">
              <h3 className="flex min-h-[3.25rem] items-end pb-4 text-xl leading-tight font-semibold">{g.name}</h3>
              <ul>{g.skills.map((s) => <Skill key={s.name} skill={s} />)}</ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
