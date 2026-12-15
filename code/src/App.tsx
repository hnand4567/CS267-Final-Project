import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'

const art = {
  logo: '70e028909993c241.svg',
  logoDark: 'b455d31784306c9e.svg',
  hero: '6513815407e1ff9a.svg',
  unicorn: 'eb1465dd59806390.svg',
  starsRight: '68f10e80e37b3a17.svg',
  starsLeft: 'e5fe0afb8c9f9a50.svg',
  asterisk: '8d4579fa31b6445f.svg',
  bell: '5b4bc3c610552200.svg',
  payments: 'a4a75b35fae758ff.svg',
  laptop: '8862aa6352556139.svg',
  dashboard: '32a92a8a3012bc1e.svg',
  quote: 'd3f6db34702a1b4c.svg',
  janice: '5a0b2f926ee0085c.png',
  gradient: 'ca3a31e736e6ac5e.svg',
  twitter: 'f58394938973ec7c.svg',
  facebook: 'a3dcb048a0f83fa8.svg',
  instagram: 'dbcb8456af5b7878.svg',
  youtube: '5f4665160cefa73f.svg',
} as const

const features = [
  { icon: 'asterisk', title: 'AI-powered matching', text: 'Phasellus ac mi magna. Sed scelerisque, turpis vitae consequat vehicula, sem turpis pretium tellus, tempor posuere turpis est ac velit.' },
  { icon: 'bell', title: 'Immediate notifications', text: 'Mauris id vestibulum metus, ut pretium lacus. Phasellus ac mi magna. Sed scelerisque, turpis vitae consequat vehicula, sem turpis pretium tellus, tempor posuere turpis est ac velit.' },
  { icon: 'payments', title: 'Protected payments', text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris id vestibulum metus, ut pretium lacus.' },
] as const

const footerGroups: { title: string; links: { label: string; href?: string; icon?: keyof typeof art }[] }[] = [
  { title: 'Company', links: [{ label: 'About', href: '#about' }, { label: 'News & Press' }, { label: 'Careers' }, { label: 'Contact' }] },
  { title: 'Support', links: [{ label: 'Customer Support' }, { label: 'Community Forum' }, { label: 'Knowledge Base' }] },
  { title: 'Follow', links: [{ label: 'Twitter', icon: 'twitter' }, { label: 'Facebook', icon: 'facebook' }, { label: 'Instagram', icon: 'instagram' }, { label: 'YouTube', icon: 'youtube' }] },
  { title: 'Resources', links: [{ label: 'Privacy Policy' }, { label: 'Terms of Use' }] },
]

const container = 'mx-auto w-[calc(100%-48px)] max-w-[1200px] min-[1440px]:w-full'
const footerLink = 'relative inline-flex min-h-11 items-center gap-4 text-left hover:underline lg:min-h-0 lg:before:absolute lg:before:inset-x-0 lg:before:-inset-y-[3px] lg:before:content-[""]'

function Art({ name, alt = '', className = '' }: { name: keyof typeof art; alt?: string; className?: string }) {
  const [failed, setFailed] = useState(false)
  if (failed) return alt ? <span role="img" aria-label={alt} className={className}>{alt}</span> : null
  return <img src={`/assets/${art[name]}`} alt={alt} className={className} onError={() => setFailed(true)} />
}

function Pill({ children, onClick, kind }: { children: ReactNode; onClick: () => void; kind: 'teal' | 'outline' | 'white' }) {
  const styles = {
    teal: 'min-w-[130px] border-teal bg-teal text-ink hover:bg-[#78eff0]',
    outline: 'min-w-[104px] border-white text-white hover:bg-white hover:text-ink',
    white: 'min-w-[130px] border-white bg-white text-ink hover:border-teal hover:bg-teal',
  }
  return <button type="button" onClick={onClick} className={`inline-flex min-h-11 items-center justify-center rounded-3xl border-2 px-3 font-display text-[18px] leading-[18px] font-bold tracking-[0.9px] uppercase transition-colors ${styles[kind]}`}>{children}</button>
}

type Panel = { kind: 'pricing' } | { kind: 'trial' } | { kind: 'footer'; title: string }

export default function App() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [panel, setPanel] = useState<Panel>({ kind: 'trial' })
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (dialog.current?.open) {
      const focusTarget = panel.kind === 'trial' && !submitted ? 'input' : '[data-close]'
      dialog.current.querySelector<HTMLElement>(focusTarget)?.focus()
    }
  }, [panel, submitted])

  function open(next: Panel) {
    setPanel(next)
    if (!dialog.current?.open) dialog.current?.showModal()
  }

  function startTrial() {
    open({ kind: 'trial' })
  }

  function submitTrial(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
    dialog.current?.querySelector<HTMLButtonElement>('[data-close]')?.focus()
  }

  return (
    <div id="top" className="bg-white font-sans text-ink">
      <header className="bg-mythos text-white">
        <div className={`${container} flex min-h-[76px] flex-wrap items-center justify-between gap-x-6 py-2`}>
          <a href="#top" className="inline-flex min-h-11 items-center" aria-label="Mythos home"><Art name="logo" alt="Mythos" /></a>
          <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-x-5 font-display text-[16px] leading-none font-bold tracking-[0.8px] uppercase sm:gap-x-10">
            <a href="#features" className="inline-flex min-h-11 items-center hover:underline">Features</a>
            <button type="button" className="min-h-11 uppercase hover:underline" onClick={() => open({ kind: 'pricing' })}>Pricing</button>
            <a href="#about" className="inline-flex min-h-11 items-center hover:underline">About</a>
          </nav>
        </div>
      </header>

      <main>
        <section aria-labelledby="hero-title" className="relative isolate bg-mythos text-white">
          <Art name="hero" className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover" />
          <div className={`${container} grid gap-10 pt-12 pb-14 md:grid-cols-[minmax(0,594fr)_minmax(0,483fr)] md:gap-[min(8.54vw,123px)] md:pt-10 md:pb-20`}>
            <div className="max-w-[594px] md:pt-[68px]">
              <h1 id="hero-title" className="font-display text-[clamp(46px,5.4vw,72px)] leading-none font-bold">Find that elusive unicorn.</h1>
              <p className="mt-5 text-[24px] leading-[1.28] lg:text-[28px] lg:leading-[36px]">Mythos will enable you to discover the newest startups to invest in. Powered by AI, used by millions of humans.</p>
              <div className="mt-10 flex flex-wrap gap-5">
                <Pill kind="teal" onClick={startTrial}>Free Trial</Pill>
                <Pill kind="outline" onClick={() => open({ kind: 'pricing' })}>Pricing</Pill>
              </div>
            </div>
            <div className="relative mx-auto aspect-[483/486] w-full max-w-[360px] self-start md:max-w-[483px]">
              <Art name="unicorn" alt="Illustrated white unicorn with a teal mane and tail" className="absolute top-0 left-0 w-[79.66%]" />
              <Art name="starsRight" className="absolute top-[17.06%] right-[-1.11%] w-[18.43%] rotate-90" />
              <Art name="starsLeft" className="absolute top-[29.18%] left-[68.24%] w-[18.46%]" />
            </div>
          </div>
        </section>

        <section id="features" aria-labelledby="features-title" className="py-14 lg:py-20">
          <h2 id="features-title" className="sr-only">Features</h2>
          <div className={`${container} grid gap-10 md:grid-cols-3 lg:gap-[min(5.56vw,80px)]`}>
            {features.map(({ icon, title, text }) => (
              <article key={title}>
                <div className="h-12"><Art name={icon} /></div>
                <h3 className="mt-2.5 font-display text-[24px] leading-none font-bold">{title}</h3>
                <p className="mt-2.5 text-[18px] leading-[23.4px]">{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="matching-title" className="bg-berry py-14 text-center text-white lg:py-20">
          <div className={container}>
            <h2 id="matching-title" className="font-display text-[clamp(34px,4vw,48px)] leading-[1.1] font-bold">Angel investment matching in real time.</h2>
            <p className="mx-auto mt-5 max-w-[998px] text-[24px] leading-[31.2px]">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris id vestibulum <br className="hidden lg:block" />metus, ut pretium lacus. Phasellus ac mi magna. Sed scelerisque, turpis vitae.</p>
            <div className="relative mx-auto mt-[41px] aspect-[792/465] max-w-[792px]">
              <Art name="laptop" className="w-full" />
              <Art name="dashboard" alt="Mythos investment dashboard with a match list and activity chart" className="absolute top-[7.14%] left-[11.36%] w-[77.29%]" />
            </div>
          </div>
        </section>

        <section id="about" aria-labelledby="testimonial-title" className="py-14 lg:py-20">
          <h2 id="testimonial-title" className="sr-only">Testimonial</h2>
          <figure className="mx-auto w-[calc(100%-48px)] max-w-[796px]">
            <Art name="quote" />
            <blockquote className="mt-[30px] font-display text-[clamp(28px,4vw,36px)] leading-[1.3] font-bold">
              <p>When I first started Evermindly, it was a bootstrapped business. However, we were quickly running out of money. Thanks to Mythos, we were matched with investors for our seed funding and have now secured a Series A round!</p>
            </blockquote>
            <figcaption className="mt-[41px] flex items-center gap-5 text-[24px] leading-[1.3] sm:gap-[30px]">
              <Art name="janice" alt="Portrait of Janice Hsu" className="size-20 shrink-0 rounded-full object-cover sm:size-[120px]" />
              <div><p>Janice Hsu</p><p>Founder and CEO, Evermindly</p></div>
            </figcaption>
          </figure>
        </section>

        <section aria-labelledby="cta-title" className="relative isolate bg-mythos py-14 text-center text-white lg:py-20">
          <Art name="gradient" className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover" />
          <div className={container}>
            <h2 id="cta-title" className="font-display text-[clamp(34px,4vw,48px)] leading-none font-bold">Get started with Mythos today</h2>
            <p className="mt-5 text-[28px] leading-[36px]">Find the next undiscovered unicorn with a free 14-day trial.</p>
            <div className="mt-10"><Pill kind="white" onClick={startTrial}>Free Trial</Pill></div>
          </div>
        </section>
      </main>

      <footer className={`${container} py-14 lg:py-20`}>
        <h2 className="sr-only">Footer</h2>
        <a href="#top" className="inline-block align-top" aria-label="Mythos home"><Art name="logoDark" alt="Mythos" /></a>
        <p className="mt-2.5 text-[18px] leading-[18px]">© 2026 Mythos, LLC</p>
        <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-4 lg:gap-3">
          {footerGroups.map(({ title, links }) => (
            <section key={title} aria-label={title} className="leading-[1.3]">
              <h3 className="font-display text-[22px] font-bold">{title}</h3>
              <ul className="mt-1.5 flex flex-col gap-1.5 text-[18px]">
                {links.map(({ label, href, icon }) => <li key={label}>
                  {href ? <a href={href} className={footerLink}>{label}</a> : (
                    <button type="button" onClick={() => open({ kind: 'footer', title: label })} className={footerLink}>
                      {icon && <span className="flex w-[18px] shrink-0 items-center"><Art name={icon} /></span>}{label}
                    </button>
                  )}
                </li>)}
              </ul>
            </section>
          ))}
        </div>
      </footer>

      <dialog ref={dialog} aria-labelledby="panel-title" className="fixed inset-0 m-auto max-h-[calc(100dvh-32px)] w-[calc(100%-32px)] max-w-[520px] overflow-auto rounded-3xl bg-white p-6 text-ink shadow-2xl backdrop:bg-ink/70 sm:p-9" onClick={(event) => { if (event.target === event.currentTarget) { const bounds = event.currentTarget.getBoundingClientRect(); if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) event.currentTarget.close() } }}>
        <div className="flex items-start justify-between gap-3">
          <h2 id="panel-title" className="font-display text-[34px] leading-tight font-bold">{panel.kind === 'pricing' ? 'Pricing' : panel.kind === 'trial' ? 'Free Trial' : panel.title}</h2>
          <button data-close type="button" aria-label="Close dialog" onClick={() => dialog.current?.close()} className="grid size-11 shrink-0 place-items-center rounded-full bg-[#eef0ff] text-2xl hover:bg-[#dfe4ff]">×</button>
        </div>
        {panel.kind === 'pricing' && <div className="mt-5 space-y-4 text-[18px] leading-[1.4]">
          <h3 className="font-display text-[24px] font-bold">Free 14-day trial</h3>
          <p>Explore AI-powered matching, immediate notifications, and protected payments.</p>
          <p>Paid plans and billing aren’t available in this preview.</p>
          <Pill kind="teal" onClick={startTrial}>Free Trial</Pill>
        </div>}
        {panel.kind === 'trial' && (submitted ? <p role="status" className="mt-5 text-[18px] leading-[1.4] [overflow-wrap:anywhere]">Trial form completed for <strong>{email}</strong>. No account was created and no email was sent.</p> : (
          <form onSubmit={submitTrial} className="mt-5 space-y-4 text-[18px] leading-[1.4]">
            <p>Try the 14-day trial signup. Your email stays in this preview and isn’t sent anywhere.</p>
            <label className="block font-display font-bold">Email address
              <input type="email" required autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} className="mt-1 block min-h-11 w-full rounded-lg border border-ink px-3 font-sans font-normal" placeholder="you@example.com" />
            </label>
            <button type="submit" className="min-h-11 rounded-3xl bg-teal px-5 font-display font-bold hover:bg-[#78eff0]">Continue</button>
          </form>
        ))}
        {panel.kind === 'footer' && <p className="mt-5 text-[18px] leading-[1.4]">This link doesn’t have a destination in the Mythos preview.</p>}
      </dialog>
    </div>
  )
}
