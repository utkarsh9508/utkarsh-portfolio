import { motion } from 'framer-motion'
import { Download, Plus } from 'lucide-react'
import { site } from '../data/site'
import { notify, publicFile } from '../lib/helpers'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'

const button = 'inline-flex min-h-12 items-center justify-center gap-3 px-6 font-mono text-[0.875rem] tracking-[0.06em] uppercase transition-colors duration-200'
export const buttonStyles = {
  primary: `${button} notch sweep text-void`,
  ghost: `${button} border border-ink/35 bg-void/50 text-ink hover:border-accent hover:text-accent`,
}

/** Quiet scroll reveal for a block. */
export function Reveal({ children, delay = 0, as = 'div', ...rest }) {
  const Tag = motion[as]
  return (
    <Tag initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }} {...rest}>
      {children}
    </Tag>
  )
}

/** Marks something still to fill in. Never shown when showPlaceholders is false. */
export function Todo({ children }) {
  if (!site.showPlaceholders) return null
  return (
    <span className="inline-flex w-fit items-center gap-2 border border-dashed border-gold/60 bg-void/70 px-2.5 py-0.5 text-[0.9375rem] text-gold">
      <Plus size={14} aria-hidden="true" />{children}
    </span>
  )
}

export function ResumeButton({ compact = false, className = '' }) {
  const style = compact
    ? `inline-flex min-h-11 items-center gap-2 border border-accent/60 px-4 font-mono text-[0.8125rem] tracking-[0.06em] text-accent uppercase transition-colors hover:bg-accent hover:text-void ${className}`
    : `${buttonStyles.ghost} ${className}`
  const inner = <><Download size={compact ? 15 : 17} aria-hidden="true" /> {compact ? 'Resume' : 'Download resume'}</>
  if (site.resume) return <a className={style} href={publicFile(site.resume)} download>{inner}</a>
  if (!site.showPlaceholders) return null
  return <button type="button" className={style} onClick={() => notify('No resume here yet. Put resume.pdf in public/ and set resume in src/data/site.js.')}>{inner}</button>
}

export function SocialLinks({ boxed = false, className = '' }) {
  const items = [
    { name: 'GitHub', href: site.github, Icon: GitHubIcon },
    { name: 'LinkedIn', href: site.linkedin, Icon: LinkedInIcon },
  ].filter((i) => i.href || site.showPlaceholders)
  const style = `grid place-items-center text-ink transition-colors hover:text-accent ${boxed ? 'size-12 border border-ink/35 bg-void/50 hover:border-accent' : 'size-11'}`
  if (!items.length) return null
  return (
    <ul className={`flex ${boxed ? 'gap-3' : ''} ${className}`}>
      {items.map(({ name, href, Icon }) => (
        <li key={name}>
          {href
            ? <a className={style} href={href} target="_blank" rel="noreferrer" aria-label={`${name} profile`}><Icon size={19} /></a>
            : <button type="button" className={style} aria-label={`${name} link not added yet`} onClick={() => notify(`Add your ${name} link in src/data/site.js.`)}><Icon size={19} /></button>}
        </li>
      ))}
    </ul>
  )
}
