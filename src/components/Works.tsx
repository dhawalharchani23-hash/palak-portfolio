import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Reveal from './Reveal'
import { projects, type Project } from '../data/portfolio'

function Card({ p, className = '', offset = '' }: { p: Project; className?: string; offset?: string }) {
  const [w, h] = p.coverSize
  const first = p.chapters[0].pages[0]
  const last = p.chapters[p.chapters.length - 1].pages.at(-1)
  return (
    <Reveal className={`${className} ${offset}`}>
      <Link to={`/project/${p.slug}`} className="group block" aria-label={`View project ${p.title}`}>
        <div className="overflow-hidden bg-stone/50">
          <motion.img
            src={p.cover}
            alt={p.coverAlt}
            width={w}
            height={h}
            loading="lazy"
            decoding="async"
            whileHover={{ scale: 1.035 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="block h-auto w-full"
          />
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-[auto_1fr] sm:gap-8">
          <span className="font-display text-5xl leading-none text-burgundy/80">{p.number}</span>
          <div>
            <p className="label text-warm">{p.category}</p>
            <h3 className="mt-2 font-display text-4xl leading-tight sm:text-5xl">{p.title}</h3>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink/70">{p.cardDescription}</p>
            <div className="mt-6 flex items-center gap-5">
              <span className="label inline-flex items-center gap-3 border-b border-ink pb-1 transition-all group-hover:gap-5 group-hover:border-burgundy group-hover:text-burgundy">
                View Project <span aria-hidden>→</span>
              </span>
              <span className="label text-warm/80">
                Pages {first}–{last}
              </span>
            </div>
          </div>
        </div>
      </Link>
    </Reveal>
  )
}

export default function Works() {
  const [emora, mahindra, viraasat] = projects
  return (
    <section id="projects" className="scroll-mt-16 bg-paper pb-24 sm:pb-32">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <Reveal className="flex flex-wrap items-end justify-between gap-6 border-t border-ink/15 pt-16">
          <div>
            <p className="label text-burgundy">Projects</p>
            <h2 className="mt-4 font-display text-[clamp(2.6rem,6vw,5.5rem)] leading-none">
              Selected Works
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-ink/60">
            Three transportation design projects, shown with the original sketches, boards and
            renders from my portfolio.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-x-12 gap-y-20 lg:grid-cols-12">
          <Card p={emora} className="lg:col-span-7" />
          <Card p={mahindra} className="lg:col-span-5" offset="lg:mt-32" />
          <Card p={viraasat} className="lg:col-span-12" />
        </div>
      </div>
    </section>
  )
}
