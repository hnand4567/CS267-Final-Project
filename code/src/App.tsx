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
  {
    icon: 'asterisk',
    title: 'Biomimicry',
    text: 'What can we learn from nature? Explore how people use ideas from plants, animals, and ecosystems to solve real-world problems.',
  },
  {
    icon: 'bell',
    title: 'Industrial Symbiosis',
    text: 'What if one organization’s waste could become another’s resource? Discover how materials and resources can be reused in creative ways.',
  },
  {
    icon: 'payments',
    title: 'Rapid Prototyping',
    text: 'Have an idea? Build a quick model, test it, learn what works, and make it better. That’s how ideas become solutions.',
  },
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
          <a href="#top" className="inline-flex min-h-11 items-center font-display text-2xl font-bold tracking-tight text-white" aria-label="FieldLab HCD home">FieldLab <span className="ml-1 font-normal text-[#A8B59A]">HCD</span></a>
          <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-x-5 font-display text-[16px] leading-none font-bold tracking-[0.8px] uppercase sm:gap-x-10">
            <a href="#explore" className="inline-flex min-h-11 items-center hover:underline">Explore</a>
            <a href="#big-ideas" className="inline-flex min-h-11 items-center hover:underline">Big Ideas</a>
            <a href="#places" className="inline-flex min-h-11 items-center hover:underline">Places to Learn</a>
          </nav>
        </div>
      </header>
      

      <main>
        
        <section id="explore" aria-labelledby="hero-title" className="bg-[#F7F4EA] text-[#333A34]">
          <div className={`${container} grid items-center gap-10 py-16 md:grid-cols-2 lg:py-24`}>
            <div className="max-w-[600px]">
              <p className="mb-4 font-display text-sm font-bold uppercase tracking-[2px] text-[#C47C59]">
                A field guide to creativity, nature & design
              </p>

              <h1 id="hero-title" className="font-display text-[clamp(46px,5.4vw,72px)] leading-none font-bold text-[#294C3A]">
                Big ideas start with curiosity.
              </h1>

              <p className="mt-6 text-[21px] leading-relaxed">
                Explore what you learned at Kids College, discover how nature inspires design, and find new ways to make a difference in your community.
              </p>

              <a
                href="#big-ideas"
                className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-[#294C3A] px-7 font-display font-bold text-white transition-colors hover:bg-[#3D654D]"
              >
                Start exploring ↓
              </a>
            </div>

            <div className="overflow-hidden rounded-2xl bg-[#A8B59A]">
              <img
                src={`${import.meta.env.BASE_URL}images/fieldlab-hero.jpeg`}
                alt="Monarch butterfly resting on a pink coneflower"
                className="h-full min-h-[280px] w-full object-cover"
              />
            </div>
            
          </div>
        </section>

        
                
        <section id="big-ideas" aria-labelledby="features-title" className="bg-[#FFFEFA] py-16 lg:py-24">
          <div className={container}>
            <div className="mb-12 max-w-2xl">
              <p className="mb-3 font-display text-sm font-bold uppercase tracking-[2px] text-[#C47C59]">
                What we explored
              </p>
              <h2 id="features-title" className="font-display text-[clamp(36px,4vw,52px)] leading-tight font-bold text-[#294C3A]">
                Three big ideas. Endless possibilities.
              </h2>
              <p className="mt-4 text-[20px] leading-relaxed text-[#333A34]">
                During Kids College, we explored how nature, creativity, and sustainability can inspire us to think differently about the world around us.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              <article className="rounded-2xl bg-[#F7F4EA] p-7">
                <span className="text-4xl" aria-hidden="true">🌿</span>
                <h3 className="mt-5 font-display text-2xl font-bold text-[#294C3A]">
                  Biomimicry
                </h3>
                <p className="mt-3 text-lg leading-relaxed text-[#333A34]">
                  Learning from nature to solve human problems. Plants, animals, and ecosystems have developed amazing ways to survive that can inspire new inventions.
                </p>
                <p className="mt-5 border-t border-[#A8B59A] pt-4 text-base leading-relaxed text-[#333A34]">
                  <strong>Think about:</strong> How might the shape of a bird's wing inspire a better airplane?
                </p>
              </article>

              <article className="rounded-2xl bg-[#F7F4EA] p-7">
                <span className="text-4xl" aria-hidden="true">♻️</span>
                <h3 className="mt-5 font-display text-2xl font-bold text-[#294C3A]">
                  Industrial Symbiosis
                </h3>
                <p className="mt-3 text-lg leading-relaxed text-[#333A34]">
                  When one organization's leftover materials or resources become useful to another. Instead of throwing things away, we find creative ways to reuse them.
                </p>
                <p className="mt-5 border-t border-[#A8B59A] pt-4 text-base leading-relaxed text-[#333A34]">
                  <strong>Think about:</strong> How can leftover wood from one business become a resource for another?
                </p>
              </article>

              <article className="rounded-2xl bg-[#F7F4EA] p-7">
                <span className="text-4xl" aria-hidden="true">🛠️</span>
                <h3 className="mt-5 font-display text-2xl font-bold text-[#294C3A]">
                  Rapid Prototyping
                </h3>
                <p className="mt-3 text-lg leading-relaxed text-[#333A34]">
                  Making a quick, simple version of an idea so we can test it, learn from it, and improve it. The first version doesn't have to be perfect!
                </p>
                <p className="mt-5 border-t border-[#A8B59A] pt-4 text-base leading-relaxed text-[#333A34]">
                  <strong>Think about:</strong> How could you build a model of an invention using cardboard?
                </p>
              </article>
            </div>
          </div>
        </section>


        <section id="community" aria-labelledby="community-title" className="bg-[#294C3A] py-16 text-[#FFFEFA] lg:py-24">
          <div className={`${container} grid items-center gap-12 md:grid-cols-2`}>
            <div>
              <p className="mb-3 font-display text-sm font-bold uppercase tracking-[2px] text-[#C47C59]">
                Learning in our community
              </p>

              <h2 id="community-title" className="font-display text-[clamp(36px,4vw,52px)] leading-tight font-bold">
                Sustainability starts close to home.
              </h2>

              <p className="mt-6 text-[20px] leading-relaxed">
                What if the materials we usually throw away could become something useful? That's one of the questions behind industrial symbiosis.
              </p>

              <p className="mt-4 text-[20px] leading-relaxed">
                In Walla Walla, the Pacific Education Institute's PERCA facility offers a real-world opportunity to explore sustainability, resource recovery, and creative approaches to waste.
              </p>

              <p className="mt-4 text-[20px] leading-relaxed">
                Connecting classroom ideas to places in our own community helps us see that sustainability isn't just a concept. It's something we can practice.
              </p>

              <a href="#places" className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-[#C47C59] px-7 font-display font-bold text-white transition-colors hover:bg-[#d18e6e]">
                Explore local places ↓
              </a>
            </div>

            <div className="rounded-2xl bg-[#A8B59A] p-4">
              <img
                src={`${import.meta.env.BASE_URL}images/windmills.png`}
                alt="A picture of windmills"
                className="aspect-[4/3] w-full rounded-xl object-cover"
              />
              <p className="mt-3 text-center text-sm font-semibold text-[#294C3A]">
               Walla Walla has its own set of windmills that generate renewable energy for the community, just south of the city.
               {/* original text: Discover how resources can find new life. */}
              </p>
            </div>
          </div>
        </section>

       
        
        <section id="places" aria-labelledby="places-title" className="bg-[#F7F4EA] py-16 lg:py-24">
          <div className={container}>
            <div className="mb-12 max-w-2xl">
              <p className="mb-3 font-display text-sm font-bold uppercase tracking-[2px] text-[#C47C59]">
                Your next adventure
              </p>
              <h2 id="places-title" className="font-display text-[clamp(36px,4vw,52px)] leading-tight font-bold text-[#294C3A]">
                Learning doesn't stop here.
              </h2>
              <p className="mt-4 text-[20px] leading-relaxed text-[#333A34]">
                Explore places around Walla Walla where you can discover more about nature, sustainability, and the world around you.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              <article className="overflow-hidden rounded-2xl bg-[#FFFEFA] shadow-sm">
                <div className="h-48 overflow-hidden bg-[#A8B59A]">
                  <img
                    src={`${import.meta.env.BASE_URL}images/pioneerpark3.png`}
                    alt="Birds at Pioneer Park Aviary"
                    className="h-full w-full object-cover"
                  />
                </div>
                //
                <div className="p-6">
                  <h3 className="font-display text-2xl font-bold text-[#294C3A]">
                    Pioneer Park Aviary
                  </h3>
                  <p className="mt-3 leading-relaxed text-[#333A34]">
                    Meet birds from different environments and observe the adaptations that help them survive. What could their features teach us about design?
                  </p>
                </div>
              </article>

              <article className="overflow-hidden rounded-2xl bg-[#FFFEFA] shadow-sm">
                <div className="h-48 overflow-hidden bg-[#A8B59A]">
                  <img
                    src={`${import.meta.env.BASE_URL}images/wwccWaterCenter1.png`}
                    alt="Nature and water at the Water & Environmental Center"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl font-bold text-[#294C3A]">
                    Water & Environmental Center
                  </h3>
                  <p className="mt-3 leading-relaxed text-[#333A34]">
                    Discover local environmental education opportunities and learn more about water, ecosystems, and sustainability.
                  </p>
                </div>
              </article>

              <article className="overflow-hidden rounded-2xl bg-[#FFFEFA] shadow-sm">
                <div className="h-48 overflow-hidden bg-[#A8B59A]">
                  <img
                    src={`${import.meta.env.BASE_URL}images/percaWaterImage.png`}
                    alt="Sustainability and resource recovery at PERCA"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl font-bold text-[#294C3A]">
                    PERCA
                  </h3>
                  <p className="mt-3 leading-relaxed text-[#333A34]">
                    Explore how sustainability and resource recovery connect to real-world challenges in our community.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        
        
        <section aria-labelledby="cta-title" className="bg-[#294C3A] py-16 text-center text-[#FFFEFA] lg:py-24">
          <div className={`${container} mx-auto`}>
            <p className="mb-3 font-display text-sm font-bold uppercase tracking-[2px] text-[#C47C59]">
              Your journey continues
            </p>

            <h2 id="cta-title" className="font-display text-[clamp(36px,4vw,52px)] leading-tight font-bold">
              Stay curious. Keep exploring.
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-[21px] leading-relaxed">
              Every great idea begins with a question. Look closer, think creatively, and discover what you can create.
            </p>

            <a href="#top" className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-[#C47C59] px-7 font-display font-bold text-white transition-colors hover:bg-[#d18e6e]">
              Back to the beginning ↑
            </a>
          </div>
        </section>

      </main>

      
      <footer className="bg-[#F7F4EA] px-6 py-12 text-[#333A34]">
        <div className="mx-auto max-w-[1200px]">
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <a href="#top" className="font-display text-3xl font-bold text-[#294C3A]">
                FieldLab HCD
              </a>
              <p className="mt-4 max-w-md leading-relaxed">
                A learning companion inspired by nature, creativity, and sustainability. Revisit what you learned and discover what comes next.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-bold text-[#294C3A]">
                Explore FieldLab
              </h2>
              <ul className="mt-4 space-y-3">
                <li><a href="#explore" className="hover:underline">Explore</a></li>
                <li><a href="#big-ideas" className="hover:underline">Big Ideas</a></li>
                <li><a href="#community" className="hover:underline">Our Community</a></li>
                <li><a href="#places" className="hover:underline">Places to Learn</a></li>
              </ul>
            </div>
          </div>

          <div className="mt-10 border-t border-[#A8B59A] pt-6 text-sm">
            <p>FieldLab HCD · A learning companion for curious minds.</p>
          </div>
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
