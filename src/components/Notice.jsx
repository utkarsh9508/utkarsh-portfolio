import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

/** Small message at the bottom of the screen. Fire it with a "notice" window event. */
export default function Notice() {
  const [text, setText] = useState('')
  useEffect(() => {
    let timer
    const show = (e) => {
      setText(e.detail)
      clearTimeout(timer)
      timer = setTimeout(() => setText(''), 5000)
    }
    window.addEventListener('notice', show)
    return () => { window.removeEventListener('notice', show); clearTimeout(timer) }
  }, [])
  return (
    <div role="status" className="pointer-events-none fixed inset-x-4 bottom-6 z-[70] flex justify-center">
      <AnimatePresence>
        {text && (
          <motion.p key={text} className="max-w-lg bg-ink px-5 py-3 font-medium text-void shadow-2xl" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}>
            {text}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}
