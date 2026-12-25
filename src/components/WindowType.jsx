import { useEffect, useRef } from 'react'

// Words spelled out in lit windows. Each cell is one window. When the word changes,
// windows switch over in a sweep from left to right, some a little early or late.

const COLORS = ['232,250,238', '190,240,212', '122,226,190', '240,205,138']
const hash = (x, y) => { const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n) }

/** cell: window size in px on a 1440 px wide screen. fill: share of the height a word may use.
    span: share of the width a word may use. ambient: how many windows glow faintly outside the letters. */
export default function WindowType({ words, cell = [6, 9], minCell = 3, gap = 2, fill = 0.8, span = 0.96, hold = 5200, ambient = 0.05, start = true, className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const bloom = document.createElement('canvas')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let cols, rows, cw, ch, W, H, masks, level, delay, tint, frame, last = 0, index = 0, changed = 0, visible = true, ready = false

    const rasterise = (word) => {
      const c = document.createElement('canvas')
      c.width = W; c.height = H
      const g = c.getContext('2d', { willReadFrequently: true })
      const text = word.toUpperCase()
      g.font = '700 200px "Space Grotesk", sans-serif'
      if ('letterSpacing' in g) g.letterSpacing = '-4px'
      const size = Math.min((200 * W * span) / g.measureText(text).width, (H * fill) / 0.7)
      g.font = `700 ${size}px "Space Grotesk", sans-serif`
      if ('letterSpacing' in g) g.letterSpacing = `${-size * 0.02}px`
      g.textAlign = 'center'
      g.fillText(text, W / 2, H / 2 + size * 0.35)
      const data = g.getImageData(0, 0, W, H).data
      const mask = new Uint8Array(cols * rows)
      for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++)
        mask[y * cols + x] = data[(Math.min(H - 1, Math.floor((y + 0.45) * ch)) * W + Math.min(W - 1, Math.floor((x + 0.45) * cw))) * 4 + 3] > 120 ? 1 : 0
      return mask
    }

    const setup = () => {
      const box = canvas.getBoundingClientRect()
      const w = canvas.offsetWidth, h = canvas.offsetHeight
      if (!w || !h || !box) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      W = w; H = h
      const scale = Math.max(minCell / cell[0], Math.min(1.25, window.innerWidth / 1440))
      cw = cell[0] * scale; ch = cell[1] * scale
      cols = Math.ceil(W / cw); rows = Math.ceil(H / ch)
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      bloom.width = Math.max(1, Math.round(W / 12)); bloom.height = Math.max(1, Math.round(H / 12))
      masks = words.map(rasterise)
      level = new Float32Array(cols * rows); delay = new Float32Array(cols * rows); tint = new Uint8Array(cols * rows)
      for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
        const i = y * cols + x
        delay[i] = (x / cols) * 1100 + hash(x, y) * 700
        const t = hash(x + 9, y * 3)
        tint[i] = t > 0.965 ? 3 : t > 0.8 ? 2 : t > 0.45 ? 1 : 0
      }
      ready = true
    }

    const draw = (now, instant) => {
      const g = Math.min(gap, cw * 0.34)
      const current = masks[index], before = masks[(index + masks.length - 1) % masks.length]
      const since = now - changed
      ctx.clearRect(0, 0, W, H)
      const wave = ((now * 0.00016) % 1.5) * cols - cols * 0.2
      for (let i = 0; i < level.length; i++) {
        const x = i % cols, y = (i - x) / cols
        const switched = instant || since > delay[i]
        const on = switched ? current[i] : before[i]
        const h = hash(x, y)
        let goal = 0
        if (on) {
          goal = 0.62 + h * 0.3
          if (hash(x, y + Math.floor(now / 2600 + h * 9)) > 0.965) goal = 0.2 // someone turns a light off
          const d = Math.abs(x + (y - rows / 2) * 0.5 - wave)
          if (d < 16) goal += (1 - d / 16) * 0.4
        } else if (hash(x * 3, y * 5) < ambient) goal = 0.1 + h * 0.14
        if (!instant && switched && since - delay[i] < 140 && (on || h > 0.8)) goal = 1
        level[i] = instant ? goal : level[i] + (goal - level[i]) * 0.2
        const a = level[i]
        if (a < 0.03) continue
        ctx.globalAlpha = Math.min(1, a)
        ctx.fillStyle = `rgb(${COLORS[tint[i]]})`
        ctx.fillRect(x * cw, y * ch, cw - g, ch - g * 1.5)
      }
      // Cheap bloom: a tiny copy stretched back over the letters.
      const b = bloom.getContext('2d')
      b.clearRect(0, 0, bloom.width, bloom.height)
      b.drawImage(canvas, 0, 0, bloom.width, bloom.height)
      ctx.globalCompositeOperation = 'lighter'
      ctx.globalAlpha = 0.55
      ctx.drawImage(bloom, 0, 0, W, H)
      ctx.globalCompositeOperation = 'source-over'
      ctx.globalAlpha = 1
    }

    const tick = (now) => {
      frame = requestAnimationFrame(tick)
      if (!visible || !ready || now - last < 32) return
      last = now
      if (!changed) changed = now - 2000 // the first word is already lit when the page opens
      else if (now - changed > hold) { index = (index + 1) % words.length; changed = now }
      draw(now, false)
    }

    let cancelled = false
    const begin = () => {
      if (cancelled) return
      setup()
      if (!ready) return
      if (still) draw(0, true)
      else if (start) frame = requestAnimationFrame(tick)
    }
    document.fonts.load('700 100px "Space Grotesk"').then(begin, begin)

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
    io.observe(canvas)
    let width = canvas.offsetWidth, timer
    const ro = new ResizeObserver(() => {
      if (!ready || Math.abs(canvas.offsetWidth - width) < 2) return
      width = canvas.offsetWidth
      clearTimeout(timer)
      timer = setTimeout(() => { setup(); if (still) draw(0, true) }, 150)
    })
    ro.observe(canvas)
    return () => { cancelled = true; cancelAnimationFrame(frame); clearTimeout(timer); io.disconnect(); ro.disconnect() }
  }, [start, words.join('|')])

  return <canvas ref={ref} aria-hidden="true" className={className} />
}
