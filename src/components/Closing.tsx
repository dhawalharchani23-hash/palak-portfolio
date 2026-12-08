import { useState } from 'react'
import Reveal from './Reveal'
import Lightbox from './Lightbox'
import { person } from '../data/portfolio'

const c = person.contact

export default function Closing() {
  const [open, setOpen] = useState(false)
  const rows = [
    { label: 'Email', value: c.email, href: `mailto:${c.email}` },
    { label: 'Instagram', value: `@${c.instagram}`, href: c.instagramUrl, external: true },
    { label: 'Phone', value: c.phone, href: `tel:${c.phone}` },
    { label: 'Based in', value: c.location },
  ]

  return (
    <>
      <section id="contact" className="scroll-mt-16 bg-ink text-white">
        <div className="mx-auto max-w-[1600px] px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
          <Reveal>
            <p className="label text-white/55">Contact</p>
            <h2 className="mt-4 max-w-3xl font-display text-[clamp(2.4rem,5.5vw,5rem)] leading-[1.02]">
              Have a project, an internship or a conversation in mind?
            </h2>
          </Reveal>

          <ul className="mt-16 divide-y divide-white/15 border-y border-white/15">
            {rows.map((r) => (
              <li key={r.label}>
                {r.href ? (
                  <a
                    href={r.href}
                    {...(r.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="group flex flex-wrap items-baseline justify-between gap-4 py-6 transition-colors hover:text-white"
                  >
                    <span className="label w-32 text-white/50">{r.label}</span>
                    <span className="flex-1 font-display text-3xl text-white/90 transition-colors group-hover:text-white sm:text-4xl">
                      {r.value}
                    </span>
                    <span aria-hidden className="text-white/40 transition-transform group-hover:translate-x-1 group-hover:text-white">
                      →
                    </span>
                  </a>
                ) : (
                  <div className="flex flex-wrap items-baseline justify-between gap-4 py-6">
                    <span className="label w-32 text-white/50">{r.label}</span>
                    <span className="flex-1 font-display text-3xl text-white/90 sm:text-4xl">{r.value}</span>
                    <span aria-hidden className="invisible">→</span>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <footer className="bg-burgundy text-white">
        <div className="mx-auto max-w-[1600px] px-5 py-24 text-center sm:px-8 sm:py-32 lg:px-12">
          <Reveal>
            <h2 className="mx-auto max-w-5xl font-display text-[clamp(2.2rem,6vw,5.6rem)] font-medium uppercase leading-[1.02] tracking-[0.02em]">
              Thank you for exploring my work.
            </h2>
            <p className="mt-6 font-display text-2xl italic text-white/80 sm:text-3xl">
              Let&rsquo;s create something meaningful.
            </p>
          </Reveal>

          <div className="mt-14 flex flex-wrap items-center justify-center gap-x-10 gap-y-5">
            <a href={c.instagramUrl} target="_blank" rel="noopener noreferrer" className="label border-b border-white/40 pb-1 hover:border-white">
              Instagram
            </a>
            <a href={`mailto:${c.email}`} className="label border-b border-white/40 pb-1 hover:border-white">
              Email
            </a>
            <a href={`tel:${c.phone}`} className="label border-b border-white/40 pb-1 hover:border-white">
              Phone
            </a>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="label bg-white px-7 py-4 text-ink transition-colors hover:bg-ink hover:text-white"
            >
              Back to Top ↑
            </button>
          </div>

          <p className="label mt-16 text-white/55">
            &copy; 2026 {person.name} &middot; Transportation Design Portfolio &rsquo;26 &middot;{' '}
            <button type="button" onClick={() => setOpen(true)} className="underline-offset-4 hover:underline">
              Original sign-off page
            </button>
          </p>
        </div>
      </footer>

      {open && <Lightbox pages={[32]} start={0} onClose={() => setOpen(false)} caption="Original sign-off page" />}
    </>
  )
}
