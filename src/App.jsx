import { useEffect, useRef, useState } from 'react'
import { useMotion, useLantern, useHeroScroll } from './hooks/useMotion'
import Steam from './components/Steam'
import Sound from './components/Sound'
import Dripper from './components/Dripper'
import { site, mapsUrl, mapsEmbed } from './data/site'
import { drinks, bakes } from './data/menu'

function useOpenNow() {
  const calc = () => {
    const h = Number(
      new Intl.DateTimeFormat('en-GB', { hour: 'numeric', hour12: false, timeZone: site.timezone }).format(new Date()),
    ) % 24
    return h >= site.hours.open && h < site.hours.close
  }
  const [open, setOpen] = useState(calc)
  useEffect(() => {
    const id = setInterval(() => setOpen(calc()), 60000)
    return () => clearInterval(id)
  }, [])
  return open
}

// Stand-in photographs (CC0). Replace the files in public/photos with the café's own shots.
const heroFrames = [
  { src: 'photo-m61713103', pos: '58% 45%', alt: 'Filter coffee dripping into a glass server on a scale, warm low light' },
  { src: 'photo-c141', pos: '35% 55%', alt: 'Milk poured from a steel pitcher into a dark cup, held in two hands' },
  { src: 'photo-m61713028', pos: '60% 50%', alt: 'Espresso running from a portafilter at a chrome machine' },
]

function Menu({ title, items }) {
  return (
    <div className="menu-col" data-reveal>
      <h3 className="menu-title">{title}</h3>
      <ul>
        {items.map((it) => (
          <li key={it.name} className="menu-item">
            <div className="menu-head">
              <span className="menu-name">{it.name}</span>
              {it.tag && <span className="menu-tag">{it.tag}</span>}
            </div>
            <p>{it.note}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function App() {
  const lantern = useRef(null)
  const open = useOpenNow()
  useMotion()
  useLantern(lantern)
  useHeroScroll()

  return (
    <>
      <div className="curtain" aria-hidden="true"><span>Neither light, nor dark</span></div>
      <div className="grain" aria-hidden="true" />
      <div className="lantern" ref={lantern} aria-hidden="true" />

      <header className="nav">
        <a className="nav-mark" href="#top" aria-label="Voch Luys Voch Mut, home">VLVM</a>
        <nav aria-label="Primary">
          <a href="#ritual">Ritual</a>
          <a href="#menu">Menu</a>
          <a href="#regulars">Regulars</a>
          <a href="#visit">Visit</a>
        </nav>
        <Sound />
      </header>

      <main id="top">
        {/* HERO */}
        <section className="hero" id="hero">
          <div className="hero-photos" aria-hidden="false">
            {heroFrames.map((f, i) => (
              <figure key={f.src} className="frame" style={{ '--i': i }}>
                <img
                  src={`/photos/${f.src}.webp`}
                  srcSet={`/photos/${f.src}-960.webp 960w, /photos/${f.src}.webp 1280w`}
                  sizes="100vw"
                  width="1280"
                  height="853"
                  alt={f.alt}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  data-source="stand-in"
                  style={{ objectPosition: f.pos }}
                />
              </figure>
            ))}
          </div>
          <div className="hero-grade" />
          <div className="hero-light" data-speed="0.12" />
          <div className="hero-steam" data-speed="0.2"><Steam /></div>
          <div className="hero-flare" aria-hidden="true" />
          <div className="hero-copy" data-speed="-0.08">
            <p className="eyebrow" data-enter style={{ '--d': '0.2s' }}>Coffee in a Yerevan courtyard</p>
            <h1>
              <span className="line"><span data-enter style={{ '--d': '0.5s' }}>Voch Luys</span></span>
              <span className="line"><span data-enter style={{ '--d': '0.8s' }}><em>Voch</em> Mut</span></span>
            </h1>
            <p className="tagline" data-enter style={{ '--d': '1.3s' }}>Neither light, nor dark.</p>
          </div>
          <div className="hero-foot" data-enter style={{ '--d': '1.7s' }}>
            <span className={`status ${open ? 'is-open' : ''}`}>
              <i aria-hidden="true" /> {open ? 'Open now' : 'Closed now'} · {site.hours.label}
            </span>
            <span className="hide-sm">{site.address}, {site.city}</span>
            <a className="scroll-cue" href="#ritual">Descend <b aria-hidden="true" /></a>
          </div>
        </section>

        {/* RITUAL */}
        <section className="ritual" id="ritual">
          <div className="wrap ritual-grid">
            <div className="ritual-art" data-reveal>
              <div data-speed="0.06"><Dripper /></div>
            </div>
            <div className="ritual-copy">
              <p className="eyebrow" data-reveal>The ritual</p>
              <h2 data-reveal>One cup.<br /><em>Poured by hand.</em></h2>
              <p className="lede" data-reveal>
                No machine decides for us. Water meets coffee in slow circles, and each cup takes the time it takes.
              </p>
              <ol className="steps" data-reveal>
                <li><b>Bloom</b><span>The grounds wake. Thirty quiet seconds.</span></li>
                <li><b>Pour</b><span>Slow, steady circles. Nothing rushed.</span></li>
                <li><b>Rest</b><span>About three minutes in all, then the first sip.</span></li>
              </ol>
            </div>
          </div>
        </section>

        {/* MENU */}
        <section className="menu" id="menu">
          <div className="menu-bg" data-speed="0.1" aria-hidden="true">Brew</div>
          <div className="wrap">
            <p className="eyebrow" data-reveal>The short list</p>
            <h2 data-reveal>Drinks &amp; <em>bakes</em></h2>
            <div className="menu-grid">
              <Menu title="At the bar" items={drinks} />
              <Menu title="From the oven" items={bakes} />
            </div>
          </div>
        </section>

        {/* REGULARS */}
        <section className="regulars" id="regulars">
          <div className="wrap regulars-inner">
            <p className="eyebrow" data-reveal>The neighbourhood</p>
            <blockquote data-reveal>
              Come once and you are a guest. <em>Come twice</em> and we know your order.
            </blockquote>
            <p className="lede" data-reveal>
              A small room, a few tables under the open sky, the same faces most mornings. Bring a book, a friend, or nothing at all. Nobody is in a hurry here.
            </p>
          </div>
          <div className="rule" data-speed="-0.1" aria-hidden="true" />
        </section>

        {/* VISIT */}
        <section className="visit" id="visit">
          <div className="wrap visit-grid">
            <div className="visit-copy">
              <p className="eyebrow" data-reveal>Find the courtyard</p>
              <h2 data-reveal>
                {site.address}
                <br />
                <em>Martiros Saryan St</em>
              </h2>
              <dl className="facts" data-reveal>
                <div><dt>City</dt><dd>{site.city}, Armenia</dd></div>
                <div><dt>Hours</dt><dd>{site.hours.label}</dd></div>
                <div>
                  <dt>Now</dt>
                  <dd className={`status ${open ? 'is-open' : ''}`}><i aria-hidden="true" /> {open ? 'Open' : 'Closed'}</dd>
                </div>
              </dl>
              <div className="actions" data-reveal>
                <a className="btn primary" href={mapsUrl} target="_blank" rel="noreferrer">Get directions</a>
                {site.contact.phone && <a className="btn" href={`tel:${site.contact.phone}`}>Call</a>}
                <a className="btn" href={`mailto:${site.contact.email}`}>E-mail</a>
                <a className="btn" href={site.contact.instagram} target="_blank" rel="noreferrer">Instagram</a>
              </div>
            </div>
            <div className="map" data-reveal>
              <iframe
                title="Map to Voch Luys Voch Mut on Martiros Saryan St, Yerevan"
                src={mapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <span>{site.address}, {site.city} · {site.hours.label}</span>
        <a href="#top">Back to the light ↑</a>
      </footer>
    </>
  )
}
