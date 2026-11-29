import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react'
import './site.css'
import {
  about, applications, clients, colours, config, contact, contractors, families, heroWords, img, nav, pages,
  partners, projects, projectsIntro, services, solutions, statements, stats, ui, whatHow, why,
  type FamilyKey, type L, type Lang, type Page,
} from './content'

type T = (l: L) => string

function readPage(): Page {
  const h = window.location.hash.replace('#', '')
  return (pages as readonly string[]).includes(h) ? (h as Page) : 'home'
}

function readLang(): Lang {
  try {
    const s = window.localStorage.getItem('minco-lang')
    if (s === 'ar' || s === 'en') return s
  } catch { /* storage unavailable */ }
  return 'en'
}

const Arrow = () => (
  <svg className="arrow" viewBox="0 0 34 12" fill="none" aria-hidden="true">
    <path d="M0 6h32M27 1l5 5-5 5" stroke="currentColor" strokeWidth="1.4" />
  </svg>
)

const Ext = ({ href, children, className }: { href: string; children: ReactNode; className?: string }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>
)

export default function App() {
  const [page, setPage] = useState<Page>(readPage)
  const [lang, setLang] = useState<Lang>(readLang)
  const [menu, setMenu] = useState(false)
  const t: T = (l) => l[lang]

  useEffect(() => {
    const on = () => { setPage(readPage()); setMenu(false); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    try { window.localStorage.setItem('minco-lang', lang) } catch { /* ignore */ }
  }, [lang])

  useEffect(() => {
    if (!menu) return
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [menu])

  return (
    <div className="site" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <header className="bar">
        <div className="bar-in wrap">
          <a className="brand" href="#home" aria-label="MINCO">
            <img src={img.logoWhite} alt="MINCO aluminum factory" />
          </a>
          <div className="bar-tools">
            <button id="lang-toggle" className="lang" onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} aria-label="Language">
              {lang === 'en' ? <><b>EN</b> <span>/ ع</span></> : <><b>ع</b> <span>/ EN</span></>}
            </button>
            <button id="menu-open" className="grid-btn" onClick={() => setMenu(true)} aria-label={t(ui.menu)} aria-expanded={menu}>
              {Array.from({ length: 9 }, (_, i) => <i key={i} />)}
            </button>
          </div>
        </div>
      </header>

      {menu && (
        <div className="menu wrap" role="dialog" aria-modal="true" aria-label={t(ui.menu)}>
          <button id="menu-close" className="menu-close" onClick={() => setMenu(false)} aria-label={t(ui.close)} autoFocus />
          <nav>
            {pages.map((p) => (
              <a key={p} href={`#${p}`} aria-current={p === page ? 'page' : undefined} onClick={() => setMenu(false)}>{t(nav[p])}</a>
            ))}
          </nav>
          <div className="menu-tiles">
            <a className="tile" href="#contact" onClick={() => setMenu(false)}>
              <div><h4>{t(ui.requestQuote)}</h4><small>{t(contractors.title)}</small></div><Arrow />
            </a>
            <Ext className="tile" href={config.profilePdf}>
              <div><h4>{t(ui.companyProfile)}</h4><small>MINCO 2025–2026</small></div><Arrow />
            </Ext>
            {config.estimatorUrl && (
              <Ext className="tile" href={config.estimatorUrl}>
                <div><h4>{t(ui.estimator)}</h4><small>MINCO Estimator</small></div><Arrow />
              </Ext>
            )}
          </div>
        </div>
      )}

      <main>
        {page === 'home' && <Home t={t} />}
        {page === 'about' && <About t={t} />}
        {page === 'services' && <Services t={t} />}
        {page === 'systems' && <Systems t={t} />}
        {page === 'projects' && <Projects t={t} />}
        {page === 'contact' && <Contact t={t} lang={lang} />}
      </main>

      <Footer t={t} />
    </div>
  )
}

/* ---------------------------------------------------------------------- Home */
function Home({ t }: { t: T }) {
  const [on, setOn] = useState(0)
  useEffect(() => {
    const id = window.setInterval(() => setOn((i) => (i + 1) % heroWords.length), 1900)
    return () => window.clearInterval(id)
  }, [])

  return (
    <>
      <section className="hero on-dark">
        <div className="hero-in wrap">
          <div className="hero-art">
            <img src={img.hero} alt="" />
            <svg viewBox="0 0 100 125" fill="none" aria-hidden="true">
              <path pathLength={1} d="M8 118V22l34-16v112" stroke="currentColor" strokeWidth="0.35" />
              <path pathLength={1} d="M42 6l50 24v88" stroke="currentColor" strokeWidth="0.35" />
              <path pathLength={1} d="M8 54l34-10 50 16M8 86l34-6 50 10" stroke="currentColor" strokeWidth="0.25" />
            </svg>
          </div>
          <div className="hero-copy">
            <h1>MINCO</h1>
            <div className="lines">
              <div>{t(ui.tagline)}</div>
              <div className="words">
                {heroWords.map((w, i) => (
                  <span key={w.en} className={i === on ? 'on' : ''}>
                    {t(w)}{i < heroWords.length - 1 && <i> ・</i>}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="statements on-dark">
        <div className="wrap stack">
          <p className="statement">{t(statements[0])}</p>
          <div className="statement">
            <p>{t(statements[1])}</p>
            <a className="pill" href="#about">{t(ui.readMore)}</a>
          </div>
        </div>
      </section>

      <section className="panel lift">
        <div className="wrap sec">
          <Stats t={t} />
          <div className="why">
            <h2 className="h-xl">{t(why.title)}</h2>
            <div className="why-list">
              {why.items.map((w) => (
                <div key={w.h.en}><h3>{t(w.h)}</h3><p>{t(w.p)}</p></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="page-body">
        <div className="wrap sec">
          <div className="sec-head">
            <h2 className="h-xl">{t(nav.systems)} <span className="accent">MINCO</span></h2>
            <a className="pill" href="#systems">{t(ui.allSystems)}</a>
          </div>
          <div className="tiles four">
            {applications.slice(0, 4).map((a) => (
              <a key={a.name.en} className="sys" href="#systems">
                <img src={a.src} alt="" loading="lazy" /><span className="cap">{t(a.name)}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="panel" style={{ borderRadius: 'var(--r-xl)' }}>
        <div className="wrap sec split">
          <div className="boxed"><img src={img.pSec} alt={t(projects[0].name)} loading="lazy" /></div>
          <div className="txt">
            <h2 className="h-xl">{t(projectsIntro.title)}</h2>
            <p className="lead">{t(projectsIntro.p)}</p>
            <a className="pill" href="#projects">{t(ui.seeMore)}</a>
          </div>
        </div>
      </section>

      <section className="page-body">
        <div className="wrap sec namerows">
          <div>
            <h4>{t({ en: 'Our clients', ar: 'عملاؤنا' })}</h4>
            <ul>{clients.map((c) => <li key={c}>{c}</li>)}</ul>
          </div>
          <div>
            <h4>{t({ en: 'System & glass partners', ar: 'شركاؤنا في الأنظمة والزجاج' })}</h4>
            <ul>{partners.map((c) => <li key={c}>{c}</li>)}</ul>
          </div>
        </div>
      </section>
    </>
  )
}

function Stats({ t }: { t: T }) {
  return (
    <div className="stats">
      {stats.map((s) => (
        <div className="stat" key={s.value}><b>{s.value}</b><span>{t(s.label)}</span></div>
      ))}
    </div>
  )
}

function Band({ title, sub }: { title: string; sub?: string }) {
  return (
    <section className="band">
      <div className="wrap"><h1>{title}</h1>{sub && <p>{sub}</p>}</div>
    </section>
  )
}

/* --------------------------------------------------------------------- About */
function About({ t }: { t: T }) {
  return (
    <>
      <Band title={t(nav.about)} sub={t(ui.tagline)} />
      <section className="page-body">
        <div className="wrap sec split">
          <div className="txt">
            <h2 className="h-xl">{t(about.whoTitle)}</h2>
            {about.who.map((p) => <p key={p.en} className="lead">{t(p)}</p>)}
            <Ext className="pill" href={config.profilePdf}>{t(ui.companyProfile)}</Ext>
          </div>
          <div className="boxed"><img src={img.fins} alt="" /></div>
        </div>
      </section>
      <section className="panel" style={{ borderRadius: 'var(--r-xl)' }}>
        <div className="wrap sec">
          <div className="sec-head">
            <h2 className="h-xl">{t(about.fleetTitle)}</h2>
          </div>
          <p className="lead" style={{ marginBottom: 54 }}>{t(whatHow[0].p)}</p>
          <Stats t={t} />
          <div className="why">
            <h2 className="h-lg">{t(why.title)}</h2>
            <div className="why-list">
              {why.items.map((w) => <div key={w.h.en}><h3>{t(w.h)}</h3><p>{t(w.p)}</p></div>)}
            </div>
          </div>
        </div>
      </section>
      <section className="page-body">
        <div className="wrap sec namerows">
          <div><h4>{t({ en: 'Our clients', ar: 'عملاؤنا' })}</h4><ul>{clients.map((c) => <li key={c}>{c}</li>)}</ul></div>
          <div><h4>{t({ en: 'System & glass partners', ar: 'شركاؤنا في الأنظمة والزجاج' })}</h4><ul>{partners.map((c) => <li key={c}>{c}</li>)}</ul></div>
        </div>
      </section>
    </>
  )
}

/* ------------------------------------------------------------------ Services */
function Services({ t }: { t: T }) {
  return (
    <>
      <Band title={t(nav.services)} sub={heroWords.map((w) => t(w)).join(' ・ ')} />
      <section className="page-body">
        <div className="wrap sec">
          <div className="mosaic narrow">
            <img className="mo-a" src={img.sysGlazing} alt="" />
            <div className="mo-t1">
              <h2 className="h-xl accent" style={{ color: 'var(--accent)' }}>MINCO</h2>
              <p className="lead" style={{ marginTop: 10 }}>{t(whatHow[0].p)}</p>
            </div>
            <p className="mo-t2">{t(whatHow[1].p)}</p>
            <img className="mo-b" src={img.sysCladding} alt="" loading="lazy" />
            <img className="mo-c" src={img.sysSkylight} alt="" loading="lazy" />
            <img className="mo-d" src={img.sysLouver} alt="" loading="lazy" />
            <p className="mo-t3">{t(ui.tagline)}</p>
          </div>
        </div>
      </section>

      <section className="panel">
        <div className="wrap sec">
          <div className="svc-grid narrow">
            {services.map((s) => (
              <div className="svc" key={s.key}>
                <h3>{t(s.h)}</h3>
                <p>{t(s.p)}</p>
                {s.steps.length > 0 && <ul>{s.steps.map((x) => <li key={x.en}>{t(x)}</li>)}</ul>}
              </div>
            ))}
          </div>
          <div className="trio narrow" style={{ marginTop: 'clamp(60px, 9vw, 120px)' }}>
            <img src={img.geo} alt="" loading="lazy" />
            <img src={img.hero} alt="" loading="lazy" />
            <img src={img.pJanadriyah} alt="" loading="lazy" />
          </div>
        </div>
      </section>

      <section className="page-body">
        <div className="wrap sec">
          <div className="split">
            <div className="boxed"><img src={img.pCustoms} alt="" loading="lazy" /></div>
            <div className="txt">
              <p style={{ fontSize: 12, letterSpacing: '0.2em', textTransform: 'uppercase' }}>{t(contractors.eyebrow)}</p>
              <h2 className="h-xl">{t(contractors.title)}</h2>
              <p className="lead">{t(contractors.p)}</p>
              <a className="pill" href="#contact">{t(ui.requestQuote)}</a>
            </div>
          </div>
          <ol className="steps" style={{ marginTop: 'clamp(50px, 7vw, 90px)' }}>
            {contractors.steps.map((s) => <li key={s.h.en}><h4>{t(s.h)}</h4><p>{t(s.p)}</p></li>)}
          </ol>
          <div style={{ marginTop: 60 }}>
            <h3 className="h-lg" style={{ marginBottom: 22 }}>{t(contractors.packageTitle)}</h3>
            <ul className="checks">{contractors.package.map((c) => <li key={c.en}>{t(c)}</li>)}</ul>
          </div>
        </div>
      </section>
    </>
  )
}

/* ------------------------------------------------------------------- Systems */
const glyphs: Record<FamilyKey, ReactNode> = {
  cw: <path d="M10 8v84M40 8v84M70 8v84M100 8v84M4 30h102M4 62h102" />,
  win: <><path d="M10 12h90v76H10zM55 12v76" /><path d="M24 50h18M36 44l6 6-6 6M86 50H68M74 44l-6 6 6 6" /></>,
  door: <><path d="M26 92V10h58v82M18 92h74" /><path d="M36 20h38v62H36zM68 52v8" /></>,
  sky: <><path d="M6 78l49-56 49 56M6 78h98" /><path d="M30 50v28M55 22v56M80 50v28" /></>,
  clad: <path d="M12 18l86 8M12 34l86 8M12 50l86 8M12 66l86 8M12 82l86 8M12 12v76M98 20v76" />,
  rail: <><path d="M8 30h94M8 86h94" /><path d="M20 30v56M44 30v56M68 30v56M92 30v56" /></>,
}

function Systems({ t }: { t: T }) {
  const [fam, setFam] = useState<FamilyKey | 'all'>('all')
  const cards = useMemo(
    () => families.filter((f) => fam === 'all' || f.key === fam).flatMap((f) => f.codes.map((code) => ({ code, f }))),
    [fam],
  )
  const active = families.find((f) => f.key === fam)
  const total = families.reduce((n, f) => n + f.codes.length, 0)

  return (
    <>
      <Band
        title={t(nav.systems)}
        sub={t({
          en: `${total} MINCO-coded systems, fabricated and installed by our own teams.`,
          ar: `${total} نظاماً بترميز مينكو، نصنّعها ونركّبها بفرقنا.`,
        })}
      />
      <section className="page-body">
        <div className="wrap sec">
          <div className="chips" role="group" aria-label={t(nav.systems)}>
            <button className="chip" aria-pressed={fam === 'all'} onClick={() => setFam('all')}>{t(ui.all)} · {total}</button>
            {families.map((f) => (
              <button key={f.key} className="chip" aria-pressed={fam === f.key} onClick={() => setFam(f.key)}>
                {t(f.name)} · {f.codes.length}
              </button>
            ))}
          </div>
          <p className="fam-note">{active ? t(active.desc) : ''}</p>
          <div className="tiles">
            {cards.map(({ code, f }) => (
              <a key={code} className="sys code" href="#contact" aria-label={`${code}, ${t(f.name)}`}>
                <svg viewBox="0 0 110 100" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">{glyphs[f.key]}</svg>
                <span className="cap"><b>{code}</b><small>{t(f.name)}</small></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="panel">
        <div className="wrap sec">
          <div className="sec-head">
            <h2 className="h-xl">{t({ en: 'Systems we design, fabricate and install', ar: 'أنظمة نصمّمها ونصنّعها ونركّبها' })}</h2>
          </div>
          <div className="svc-grid" style={{ marginBottom: 'clamp(50px, 7vw, 90px)' }}>
            {solutions.map((s) => <div className="svc" key={s.h.en}><h3>{t(s.h)}</h3><p>{t(s.p)}</p></div>)}
          </div>
          <div className="tiles four">
            {applications.map((a) => (
              <a key={a.name.en} className="sys" href="#contact">
                <img src={a.src} alt="" loading="lazy" /><span className="cap">{t(a.name)}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="panel" style={{ borderRadius: 0 }}>
        <div className="wrap sec split" style={{ paddingTop: 0 }}>
          <div className="swatches">
            {colours.swatches.map((s, i) => (
              <div key={s.ral} className={`swatch ${i < 2 ? 'light' : 'dark'}`} style={{ background: s.hex }}>{s.ral}</div>
            ))}
          </div>
          <div className="txt">
            <h2 className="h-xl">{t(colours.title)}</h2>
            <p className="lead">{t(colours.p)}</p>
            <a className="pill" href="#contact">{t(ui.enquire)}</a>
          </div>
        </div>
      </section>
    </>
  )
}

/* ------------------------------------------------------------------ Projects */
function Projects({ t }: { t: T }) {
  return (
    <>
      <Band title={t(projectsIntro.title)} sub={t(projectsIntro.p)} />
      <section className="page-body">
        <div className="wrap sec">
          <div className="pgrid">
            {projects.map((p) => (
              <article className="proj" key={p.name.en}>
                <div className="ph"><img src={p.src} alt="" loading="lazy" /></div>
                <h3>{t(p.name)}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

/* ------------------------------------------------------------------- Contact */
type FormState = Record<keyof typeof contact.fields, string>
const emptyForm: FormState = { name: '', company: '', email: '', mobile: '', project: '', location: '', scope: '', notes: '' }

function Contact({ t, lang }: { t: T; lang: Lang }) {
  const [f, setF] = useState<FormState>(emptyForm)
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'fallback' | 'failed'>('idle')
  const [copied, setCopied] = useState(false)
  const set = (k: keyof FormState) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value })

  const message = useMemo(
    () => [
      'MINCO RFQ',
      ...(Object.keys(contact.fields) as (keyof FormState)[]).filter((k) => f[k]).map((k) => `${contact.fields[k].en}: ${f[k]}`),
    ].join('\n'),
    [f],
  )

  async function submit(e: FormEvent) {
    e.preventDefault()
    setCopied(false)
    if (!config.quoteWebhook) { setState('fallback'); return }
    setState('sending')
    try {
      const res = await fetch(config.quoteWebhook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ event: 'website_rfq', source: 'minco.sa', lang, submitted_at: new Date().toISOString(), ...f }),
      })
      if (!res.ok) throw new Error(String(res.status))
      setState('sent'); setF(emptyForm)
    } catch { setState('failed') }
  }

  async function copy() {
    try { await navigator.clipboard.writeText(message); setCopied(true) } catch { setCopied(false) }
  }

  const input = (k: keyof FormState, type = 'text', required = false) => (
    <div className="field">
      <label htmlFor={`rfq-${k}`}>{t(contact.fields[k])}{required && ' *'}</label>
      <input id={`rfq-${k}`} type={type} value={f[k]} onChange={set(k)} required={required} dir={type === 'text' ? undefined : 'ltr'} />
    </div>
  )

  return (
    <>
      <Band title={t(nav.contact)} sub={t(contractors.title)} />
      <section className="page-body">
        <div className="wrap sec cgrid">
          <div>
            <h2 className="h-xl">{t(contact.title)}</h2>
            <p className="lead" style={{ marginTop: 18 }}>{t(contact.p)}</p>
            <dl className="dl">
              <div><dt>{t({ en: 'Phone / WhatsApp', ar: 'الهاتف / واتساب' })}</dt><dd className="ltr">{config.phone}</dd></div>
              <div><dt>{t({ en: 'General enquiries', ar: 'الاستفسارات العامة' })}</dt><dd className="ltr">{config.email}</dd></div>
              <div><dt>{t({ en: 'Drawings & BOQ', ar: 'المخططات وجدول الكميات' })}</dt><dd className="ltr">{config.rfqEmail}</dd></div>
              <div><dt>{t({ en: 'Factory', ar: 'المصنع' })}</dt><dd>{t(ui.address)}</dd></div>
              <div><dt>{t({ en: 'Working hours', ar: 'ساعات العمل' })}</dt><dd>{t(ui.hours)}</dd></div>
            </dl>
            <div className="links">
              <Ext className="pill solid" href={config.directions}>{t(ui.directions)}</Ext>
              <Ext className="pill" href={config.whatsapp}>WhatsApp</Ext>
              <Ext className="pill" href={config.profilePdf}>{t(ui.companyProfile)}</Ext>
            </div>
          </div>

          <form className="form" onSubmit={submit}>
            <h2 className="h-lg">{t(contact.rfqTitle)}</h2>
            {input('name', 'text', true)}
            {input('company')}
            {input('email', 'email')}
            {input('mobile', 'tel', true)}
            {input('project')}
            {input('location')}
            <div className="field full">
              <label htmlFor="rfq-scope">{t(contact.fields.scope)}</label>
              <select id="rfq-scope" value={f.scope} onChange={set('scope')}>
                <option value="">—</option>
                {contact.scopes.map((s) => <option key={s.en} value={s.en}>{t(s)}</option>)}
              </select>
            </div>
            <div className="field full">
              <label htmlFor="rfq-notes">{t(contact.fields.notes)}</label>
              <textarea id="rfq-notes" value={f.notes} onChange={set('notes')} />
            </div>
            <p className="note">{t(contact.filesNote)}</p>
            <div className="actions">
              <button id="rfq-send" className="pill solid" type="submit" disabled={state === 'sending'}>
                {state === 'sending' ? t(contact.sending) : t(contact.send)}
              </button>
            </div>
            {state === 'sent' && <div className="result" role="status"><p>{t(contact.sent)}</p></div>}
            {(state === 'fallback' || state === 'failed') && (
              <div className="result" role="status">
                <p>{t(state === 'failed' ? contact.failed : contact.fallback)}</p>
                <pre dir="ltr">{message}</pre>
                <div className="actions">
                  <button id="rfq-copy" type="button" className="pill" onClick={copy}>{copied ? t(contact.copied) : t(contact.copy)}</button>
                  <Ext className="pill" href={`${config.whatsapp}?text=${encodeURIComponent(message)}`}>{t(contact.whatsapp)}</Ext>
                </div>
              </div>
            )}
          </form>
        </div>
      </section>

      <section className="panel" style={{ borderRadius: 'var(--r-xl)' }}>
        <div className="wrap sec faq">
          <h2 className="h-xl" style={{ marginBottom: 36 }}>{t(contact.faqTitle)}</h2>
          {contact.faq.map((q) => (
            <details key={q.q.en}><summary>{t(q.q)}</summary><p>{t(q.a)}</p></details>
          ))}
        </div>
      </section>
    </>
  )
}

/* -------------------------------------------------------------------- Footer */
function Footer({ t }: { t: T }) {
  return (
    <footer className="foot on-paper">
      <div className="wrap">
        <div className="foot-card">
          <div className="cta">
            <h3><span className="accent" style={{ color: 'var(--accent)', fontWeight: 600 }}>{t(ui.requestQuote)}</span><span>{t(contractors.title)}</span></h3>
            <a href="#contact">{t(contact.rfqTitle)} <Arrow /></a>
          </div>
          <div className="foot-cols">
            <ul>
              <li><img className="foot-logo" src={img.logoBlack} alt="MINCO aluminum factory" /></li>
              {pages.slice(1, 4).map((p) => <li key={p}><a href={`#${p}`}>{t(nav[p])}</a></li>)}
            </ul>
            <ul>
              {pages.slice(4).map((p) => <li key={p}><a href={`#${p}`}>{t(nav[p])}</a></li>)}
              <li><Ext href={config.profilePdf}>{t(ui.companyProfile)}</Ext></li>
              <li><Ext href={config.review}>{t(ui.review)}</Ext></li>
            </ul>
            <ul>
              <li className="sel" dir="ltr">{config.phoneIntl}</li>
              <li className="sel" dir="ltr">{config.email}</li>
              <li>{t(ui.hours)}</li>
            </ul>
            <ul>
              <li><Ext href={config.map}>{t(ui.address)}</Ext></li>
              <li><Ext href={config.directions}>{t(ui.directions)}</Ext></li>
            </ul>
          </div>
          <div className="foot-social">
            {config.social.map((s) => <Ext key={s.name} href={s.href}>{s.name}</Ext>)}
          </div>
        </div>
        <p className="copyright">©{new Date().getFullYear()} MINCO. {t(ui.rights)}</p>
      </div>
    </footer>
  )
}
