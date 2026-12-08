import { useEffect, useMemo, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import Reveal from '../components/Reveal'
import Lightbox from '../components/Lightbox'
import Closing from '../components/Closing'
import { PAGE_HEIGHTS, PAGE_WIDTH, pageSrc, pageSrc960, projects } from '../data/portfolio'

export default function ProjectPage() {
  const { slug } = useParams()
  const idx = projects.findIndex((p) => p.slug === slug)
  const project = projects[idx]
  const [lightbox, setLightbox] = useState<number | null>(null)

  const allPages = useMemo(
    () => (project ? project.chapters.flatMap((c) => c.pages) : []),
    [project],
  )

  useEffect(() => {
    if (project) document.title = `${project.title} — Palak Yadav`
    setLightbox(null)
  }, [project])

  if (!project) return <Navigate to="/" replace />

  const prev = projects[(idx - 1 + projects.length) % projects.length]
  const next = projects[(idx + 1) % projects.length]
  const firstPage = allPages[0]
  const lastPage = allPages[allPages.length - 1]

  return (
    <motion.main
      key={project.slug}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Header */}
      <header className="bg-ink pb-16 pt-32 text-white sm:pt-40">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
          <Link to="/#projects" className="label text-white/60 transition-colors hover:text-white">
            ← All projects
          </Link>
          <div className="mt-12 grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="label text-white/60">
                {project.number} &middot; {project.category}
              </p>
              <h1 className="mt-5 font-display text-[clamp(3rem,9vw,8rem)] font-medium leading-[0.95]">
                {project.title}
              </h1>
              <p className="mt-8 max-w-2xl text-base leading-relaxed text-white/75">{project.intro}</p>
            </div>
            <dl className="space-y-6 lg:col-span-4 lg:pt-3">
              {project.facts.map((f) => (
                <div key={f.label} className="border-t border-white/15 pt-4">
                  <dt className="label text-white/50">{f.label}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-white/85">{f.value}</dd>
                </div>
              ))}
              <div className="border-t border-white/15 pt-4">
                <dt className="label text-white/50">Portfolio pages</dt>
                <dd className="mt-2 text-sm text-white/85">
                  {firstPage}–{lastPage} &middot; {allPages.length} sheets, in original order
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </header>

      {/* Chapter index */}
      <nav
        aria-label="Project chapters"
        className="sticky top-16 z-40 border-b border-ink/10 bg-paper/92 backdrop-blur-md"
      >
        <ul className="mx-auto flex max-w-[1600px] gap-6 overflow-x-auto px-5 py-3 sm:px-8 lg:px-12">
          {project.chapters.map((c) => (
            <li key={c.title} className="shrink-0">
              <a
                href={`#sheet-${c.pages[0]}`}
                onClick={(e) => {
                  e.preventDefault()
                  const el = document.getElementById(`sheet-${c.pages[0]}`)
                  if (el) {
                    const y = el.getBoundingClientRect().top + window.scrollY - 118
                    window.scrollTo({ top: y, behavior: 'smooth' })
                  }
                }}
                className="label whitespace-nowrap text-ink/60 transition-colors hover:text-burgundy"
              >
                {c.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Original sheets, stacked seamlessly in their original order */}
      <section aria-label={`${project.title} case study sheets`} className="bg-paper">
        <div className="mx-auto max-w-[1920px]">
          {allPages.map((n, i) => (
            <button
              key={n}
              id={`sheet-${n}`}
              type="button"
              onClick={() => setLightbox(i)}
              aria-label={`Open portfolio page ${n} full size`}
              className="block w-full cursor-zoom-in border-0 bg-transparent p-0"
            >
              <img
                src={pageSrc(n)}
                srcSet={`${pageSrc960(n)} 960w, ${pageSrc(n)} 1920w`}
                sizes="(max-width: 1920px) 100vw, 1920px"
                width={PAGE_WIDTH}
                height={PAGE_HEIGHTS[n - 1]}
                alt={`${project.title} — portfolio page ${n}`}
                loading={i < 2 ? 'eager' : 'lazy'}
                decoding="async"
                className="block h-auto w-full"
              />
            </button>
          ))}
        </div>
      </section>

      {/* Project navigation */}
      <nav aria-label="Project navigation" className="bg-paper">
        <div className="mx-auto grid max-w-[1600px] gap-px border-t border-ink/15 sm:grid-cols-2">
          {[
            { p: prev, dir: 'Previous project' },
            { p: next, dir: 'Next project' },
          ].map(({ p, dir }, i) => (
            <Reveal key={dir}>
              <Link
                to={`/project/${p.slug}`}
                className={`group block px-5 py-14 transition-colors hover:bg-ink hover:text-white sm:px-8 lg:px-12 ${
                  i === 1 ? 'sm:text-right' : ''
                }`}
              >
                <p className="label text-warm group-hover:text-white/60">
                  {i === 0 ? '← ' : ''}
                  {dir}
                  {i === 1 ? ' →' : ''}
                </p>
                <p className="mt-3 font-display text-4xl sm:text-5xl">{p.title}</p>
                <p className="label mt-2 text-warm group-hover:text-white/60">{p.category}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </nav>

      <Closing />

      {lightbox !== null && (
        <Lightbox
          pages={allPages}
          start={lightbox}
          onClose={() => setLightbox(null)}
          caption={project.title}
        />
      )}
    </motion.main>
  )
}
