import { useEffect, useRef } from 'react'
import { prefersReduced } from '../hooks/useMotion'

/** Slow rising steam, drawn as soft additive blobs. Pauses when off-screen. */
export default function Steam() {
  const ref = useRef(null)

  useEffect(() => {
    if (prefersReduced()) return
    const c = ref.current
    const ctx = c.getContext('2d')
    let w, h, raf, visible = true
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    const resize = () => {
      w = c.clientWidth
      h = c.clientHeight
      c.width = w * dpr
      c.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(c)

    const make = (initial) => ({
      x: w * (0.5 + (Math.random() - 0.5) * 0.35),
      y: initial ? Math.random() * h : h * 1.05,
      r: 60 + Math.random() * 120,
      vy: 0.18 + Math.random() * 0.28,
      ph: Math.random() * 6.28,
      sw: 0.2 + Math.random() * 0.4,
      life: initial ? Math.random() : 0,
    })
    const ps = Array.from({ length: 26 }, () => make(true))

    const draw = (t) => {
      raf = requestAnimationFrame(draw)
      if (!visible) return
      ctx.clearRect(0, 0, w, h)
      ctx.globalCompositeOperation = 'lighter'
      for (const p of ps) {
        p.y -= p.vy
        p.life += 0.0016
        p.x += Math.sin(t / 2600 + p.ph) * p.sw
        if (p.life >= 1 || p.y < -p.r) Object.assign(p, make(false))
        const a = Math.sin(Math.PI * p.life) * 0.07
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * (1 + p.life))
        g.addColorStop(0, `rgba(240,214,176,${a})`)
        g.addColorStop(1, 'rgba(240,214,176,0)')
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r * (1 + p.life), 0, 6.283)
        ctx.fill()
      }
    }
    raf = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={ref} className="steam" aria-hidden="true" />
}
