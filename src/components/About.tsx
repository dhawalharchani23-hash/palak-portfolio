import { useState } from 'react'
import Reveal from './Reveal'
import Lightbox from './Lightbox'
import { person } from '../data/portfolio'

export default function About() {
  const [open, setOpen] = useState(false)

  return (
    <section id="about" className="scroll-mt-16 bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <p className="label text-burgundy">About</p>
            <div className="mt-8 max-w-[420px]">
              <img
                src="/crops/profile.webp"
                alt="Palak Yadav standing beside a clay model of a car"
                width={364}
                height={333}
                loading="lazy"
                decoding="async"
                className="h-auto w-full shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)]"
              />
              <p className="mt-5 text-sm">
                <span className="font-semibold">{person.name}</span>
                <span className="text-warm"> &middot; {person.role}</span>
              </p>
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="label mt-4 border-b border-ink/30 pb-1 text-ink/70 transition-colors hover:border-burgundy hover:text-burgundy"
              >
                View original profile sheet
              </button>
            </div>
          </Reveal>

          <div className="lg:col-span-8">
            <Reveal>
              <h2 className="font-display text-[clamp(2.2rem,5vw,4.4rem)] italic leading-[1.05]">
                &ldquo;{person.quote}&rdquo;
              </h2>
            </Reveal>

            <div className="mt-16 grid gap-12 sm:grid-cols-2 xl:grid-cols-3">
              <Reveal delay={0.05}>
                <h3 className="label mb-5 text-warm">Education</h3>
                <ul className="space-y-6">
                  {person.education.map((e) => (
                    <li key={e.years}>
                      <p className="text-xs tracking-wide text-warm">{e.years}</p>
                      <p className="mt-1 font-display text-2xl leading-tight">{e.title}</p>
                      <p className="mt-1 text-sm text-ink/70">{e.place}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal delay={0.12}>
                <h3 className="label mb-5 text-warm">Experience</h3>
                <ul className="space-y-6">
                  {person.experience.map((e) => (
                    <li key={e.when}>
                      <p className="text-xs tracking-wide text-warm">{e.when}</p>
                      <p className="mt-1 font-display text-2xl leading-tight">{e.place}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal delay={0.19}>
                <h3 className="label mb-5 text-warm">Skills</h3>
                <ul className="space-y-2">
                  {person.skills.map((s) => (
                    <li key={s} className="flex items-center gap-3 text-sm text-ink/80">
                      <span className="h-px w-5 bg-burgundy" aria-hidden />
                      {s}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      </div>

      {open && (
        <Lightbox
          pages={[2]}
          start={0}
          onClose={() => setOpen(false)}
          caption="Original profile sheet"
        />
      )}
    </section>
  )
}
