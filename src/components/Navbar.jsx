import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navItems, site } from '../data/site'
import { useActiveSection } from '../lib/helpers'
import Monogram from './Monogram'
import { PageProgress } from './Motion'
import { ResumeButton, SocialLinks } from './Primitives'

export default function Navbar() {
  const active = useActiveSection()
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    // Keeps the keyboard inside the menu while it is open.
    const behind = document.querySelectorAll('main, footer')
    behind.forEach((el) => { el.inert = true })
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(false); toggle.current?.focus() } }
    const wide = window.matchMedia('(min-width: 1024px)')
    const onWide = () => wide.matches && setOpen(false)
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => { document.body.style.overflow = ''; behind.forEach((el) => { el.inert = false }); window.removeEventListener('keydown', onKey); wide.removeEventListener('change', onWide) }
  }, [open])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${solid || open ? `border-line ${open ? 'bg-void' : 'bg-void/85 backdrop-blur-md'}` : 'border-transparent'}`}>
      <PageProgress />
      <nav aria-label="Main" className="wrap flex h-16 items-center justify-between gap-6">
        <a href="#home" onClick={() => setOpen(false)} className="group flex min-h-11 items-center gap-3.5 font-display text-xl font-bold tracking-[0.04em] uppercase"><Monogram className="w-9 transition-colors group-hover:text-accent" /><span aria-hidden="true" className="h-6 w-px bg-moss/70" />{site.brand}</a>

        <ul className="hidden lg:flex">
          {navItems.map(({ id, label }) => (
            <li key={id}>
              <a href={`#${id}`} aria-current={active === id ? 'location' : undefined} className={`relative flex h-16 items-center px-3.5 text-[0.9375rem] transition-colors ${active === id ? 'text-accent' : 'text-ink/85 hover:text-accent'}`}>
                {label}
                {active === id && <motion.span layoutId="nav-line" className="absolute inset-x-3.5 -bottom-px h-0.5 bg-accent" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <SocialLinks className="hidden xl:flex" />
          <ResumeButton compact className="max-sm:hidden" />
          <button ref={toggle} type="button" className="-mr-2.5 grid size-11 place-items-center lg:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" className="h-[calc(100dvh-4rem)] overflow-y-auto bg-void px-5 py-6 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <ul className="divide-y divide-line border-y border-line">
              {navItems.map(({ id, label }, i) => (
                <motion.li key={id} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}>
                  <a href={`#${id}`} onClick={() => setOpen(false)} aria-current={active === id ? 'location' : undefined} className={`block py-3 font-display text-[1.75rem] font-semibold tracking-tight ${active === id ? 'text-accent' : ''}`}>{label}</a>
                </motion.li>
              ))}
            </ul>
            <div className="mt-6 flex items-center gap-3"><ResumeButton /><SocialLinks boxed /></div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
