import { useEffect, useRef, useState } from 'react'

/**
 * Ambient room tone synthesised with the Web Audio API (no audio files):
 * filtered brown noise that slowly breathes, a low hum, and an occasional soft cup clink.
 * Off by default; browsers require a click before any sound.
 */
export default function Sound() {
  const [on, setOn] = useState(false)
  const rig = useRef(null)

  const build = () => {
    const ac = new (window.AudioContext || window.webkitAudioContext)()
    const master = ac.createGain()
    master.gain.value = 0
    master.connect(ac.destination)

    // Brown noise
    const len = ac.sampleRate * 4
    const buf = ac.createBuffer(1, len, ac.sampleRate)
    const d = buf.getChannelData(0)
    let last = 0
    for (let i = 0; i < len; i++) {
      last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02
      d[i] = last * 3.5
    }
    const noise = ac.createBufferSource()
    noise.buffer = buf
    noise.loop = true
    const lp = ac.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.value = 520
    const ng = ac.createGain()
    ng.gain.value = 0.55
    noise.connect(lp).connect(ng).connect(master)

    // Slow breathing on the filter
    const lfo = ac.createOscillator()
    const lfoG = ac.createGain()
    lfo.frequency.value = 0.07
    lfoG.gain.value = 180
    lfo.connect(lfoG).connect(lp.frequency)

    // Low hum
    const hum = ac.createOscillator()
    const hg = ac.createGain()
    hum.frequency.value = 55
    hg.gain.value = 0.05
    hum.connect(hg).connect(master)

    noise.start()
    lfo.start()
    hum.start()

    const clink = () => {
      if (ac.state !== 'running') return
      const t = ac.currentTime
      const f = 2200 + Math.random() * 900
      for (const [mul, vol] of [[1, 0.05], [2.76, 0.025]]) {
        const o = ac.createOscillator()
        const g = ac.createGain()
        o.type = 'sine'
        o.frequency.value = f * mul
        g.gain.setValueAtTime(0, t)
        g.gain.linearRampToValueAtTime(vol, t + 0.004)
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.9)
        o.connect(g).connect(master)
        o.start(t)
        o.stop(t + 1)
      }
    }
    const timer = setInterval(() => Math.random() < 0.6 && clink(), 7000)
    return { ac, master, timer }
  }

  const toggle = async () => {
    if (!rig.current) rig.current = build()
    const { ac, master } = rig.current
    if (!on) {
      await ac.resume()
      master.gain.cancelScheduledValues(ac.currentTime)
      master.gain.linearRampToValueAtTime(0.5, ac.currentTime + 3)
      setOn(true)
    } else {
      master.gain.cancelScheduledValues(ac.currentTime)
      master.gain.linearRampToValueAtTime(0, ac.currentTime + 1.2)
      setTimeout(() => ac.suspend(), 1300)
      setOn(false)
    }
  }

  useEffect(
    () => () => {
      if (rig.current) {
        clearInterval(rig.current.timer)
        rig.current.ac.close()
      }
    },
    [],
  )

  return (
    <button className={`sound ${on ? 'is-on' : ''}`} onClick={toggle} aria-pressed={on} aria-label={on ? 'Turn ambient sound off' : 'Turn ambient sound on'}>
      <span className="sound-bars" aria-hidden="true">
        <i /><i /><i /><i />
      </span>
      <span>{on ? 'Room tone on' : 'Room tone off'}</span>
    </button>
  )
}
