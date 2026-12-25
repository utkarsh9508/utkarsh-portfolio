import { useEffect, useState } from 'react'
import { site } from '../data/site'

/** Drops placeholder items when showPlaceholders is off. */
export const visible = (items) => items.filter((i) => site.showPlaceholders || !i.placeholder)

/** Link to a file in public/, whatever folder the site is hosted in. */
export const publicFile = (name) => `${import.meta.env.BASE_URL}${name}`

/** Shows a short message at the bottom of the screen. */
export const notify = (text) => window.dispatchEvent(new CustomEvent('notice', { detail: text }))

/** Id of the section crossing the middle of the screen. */
export function useActiveSection() {
  const [active, setActive] = useState('home')
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.dataset.nav || e.target.id)),
      { rootMargin: '-45% 0px -54% 0px' },
    )
    document.querySelectorAll('main > section').forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])
  return active
}
