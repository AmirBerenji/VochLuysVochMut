import { useEffect } from 'react'

export const prefersReduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Slow, eased parallax for every [data-speed] element, plus [data-reveal] fades. */
export function useMotion() {
  useEffect(() => {
    const reduced = prefersReduced()
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.18 },
    )
    document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el))
    if (reduced) {
      document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('in'))
      return () => io.disconnect()
    }

    const items = [...document.querySelectorAll('[data-speed]')].map((el) => ({
      el,
      speed: parseFloat(el.dataset.speed),
      cur: 0,
    }))
    let raf = 0
    const tick = () => {
      const vh = window.innerHeight
      let moving = false
      for (const it of items) {
        const r = it.el.parentElement.getBoundingClientRect()
        if (r.bottom < -200 || r.top > vh + 200) continue
        const target = (r.top + r.height / 2 - vh / 2) * -it.speed
        it.cur += (target - it.cur) * 0.07
        if (Math.abs(target - it.cur) > 0.1) moving = true
        it.el.style.transform = `translate3d(0, ${it.cur.toFixed(2)}px, 0)`
      }
      raf = moving ? requestAnimationFrame(tick) : 0
    }
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick)
    }
    window.addEventListener('scroll', kick, { passive: true })
    window.addEventListener('resize', kick)
    kick()
    return () => {
      window.removeEventListener('scroll', kick)
      window.removeEventListener('resize', kick)
      cancelAnimationFrame(raf)
      io.disconnect()
    }
  }, [])
}

/** A warm lantern that follows the pointer, lagging behind it. */
export function useLantern(ref) {
  useEffect(() => {
    if (prefersReduced() || !window.matchMedia('(hover: hover)').matches) return
    const el = ref.current
    let x = window.innerWidth / 2,
      y = window.innerHeight / 2,
      tx = x,
      ty = y,
      raf
    const move = (e) => {
      tx = e.clientX
      ty = e.clientY
    }
    const loop = () => {
      x += (tx - x) * 0.06
      y += (ty - y) * 0.06
      el.style.setProperty('--lx', `${x}px`)
      el.style.setProperty('--ly', `${y}px`)
      raf = requestAnimationFrame(loop)
    }
    window.addEventListener('pointermove', move)
    loop()
    el.classList.add('on')
    return () => {
      window.removeEventListener('pointermove', move)
      cancelAnimationFrame(raf)
    }
  }, [ref])
}

/** Scroll-linked hero: the photograph pushes in and darkens, the title blurs away. Sets --p (0..1). */
export function useHeroScroll() {
  useEffect(() => {
    if (prefersReduced()) return
    const hero = document.getElementById('hero')
    let raf = 0
    const update = () => {
      raf = 0
      const p = Math.min(1, Math.max(0, window.scrollY / (hero.offsetHeight * 0.85)))
      hero.style.setProperty('--p', p.toFixed(3))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    update()
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])
}
