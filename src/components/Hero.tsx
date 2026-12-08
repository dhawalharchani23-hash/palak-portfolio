import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { heroSlides, person, projects } from '../data/portfolio'

export default function Hero() {
  const [i, setI] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => setI((v) => (v + 1) % heroSlides.length), 6500)
    return () => window.clearInterval(id)
  }, [])

  const slide = heroSlides[i]

  return (
    <section id="top" className="relative isolate min-h-[100svh] overflow-hidden bg-ink text-white">
      {/* Cinematic background — original renders from the portfolio */}
      <AnimatePresence initial={false}>
        <motion.img
          key={slide.src}
          src={slide.src}
          alt={`${slide.project} — ${slide.caption}`}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
          style={{ objectPosition: slide.position }}
          className="absolute inset-0 -z-20 h-full w-full object-cover"
          fetchPriority={i === 0 ? 'high' : 'auto'}
        />
      </AnimatePresence>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/90 via-ink/45 to-ink/10" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/20 to-ink/30" />

      <div className="mx-auto flex min-h-[100svh] max-w-[1600px] flex-col justify-end px-5 pb-10 pt-28 sm:px-8 lg:px-12 lg:pb-14">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="label mb-5 text-white/70"
        >
          Transportation Design Portfolio &rsquo;26
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[clamp(3.2rem,11vw,10rem)] font-medium uppercase leading-[0.9] tracking-[0.02em]"
        >
          Palak
          <br />
          Yadav
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="label mt-6 text-white/85"
        >
          Transportation Designer
        </motion.p>

        <div className="mt-8 grid items-end gap-10 lg:grid-cols-[minmax(0,34rem)_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9 }}
          >
            <p className="font-display text-2xl italic leading-snug text-white sm:text-3xl">
              &ldquo;Before a car exists, it&rsquo;s an idea.&rdquo;
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70">
              B.Des Transportation Design student at World University of Design, based in Delhi,
              India. Sketching, clay and digital form-making for compact EVs, crossovers and
              luxury sedans.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="label bg-white px-7 py-4 text-ink transition-colors hover:bg-burgundy hover:text-white"
              >
                Explore My Work
              </a>
              <a
                href="#about"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="label border border-white/50 px-7 py-4 text-white transition-colors hover:border-white hover:bg-white/10"
              >
                About Me
              </a>
            </div>
          </motion.div>

          {/* Quick links to each project + slide indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="hidden justify-self-end lg:block"
          >
            <ul className="space-y-3 text-right">
              {projects.map((p) => (
                <li key={p.slug}>
                  <Link
                    to={`/project/${p.slug}`}
                    className="group inline-flex items-baseline gap-4 text-white/70 transition-colors hover:text-white"
                  >
                    <span className="label">{p.number}</span>
                    <span className="font-display text-2xl">{p.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex justify-end gap-2" role="tablist" aria-label="Hero images">
              {heroSlides.map((s, idx) => (
                <button
                  key={s.src}
                  type="button"
                  role="tab"
                  aria-selected={idx === i}
                  aria-label={`Show ${s.project} — ${s.caption}`}
                  onClick={() => setI(idx)}
                  className={`h-[2px] transition-all duration-500 ${
                    idx === i ? 'w-14 bg-white' : 'w-7 bg-white/35 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>
            <p className="label mt-3 text-right text-white/55">
              {slide.project} &middot; {slide.caption}
            </p>
          </motion.div>
        </div>
      </div>

      <span className="sr-only">{person.name}</span>
    </section>
  )
}
