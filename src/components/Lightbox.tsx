import { useCallback, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { PAGE_HEIGHTS, PAGE_WIDTH, pageSrc } from '../data/portfolio'

export default function Lightbox({
  pages,
  start,
  onClose,
  caption,
}: {
  /** 1-based PDF page numbers in this gallery */
  pages: number[]
  start: number
  onClose: () => void
  caption?: string
}) {
  const [idx, setIdx] = useState(start)
  const page = pages[idx]

  const prev = useCallback(() => setIdx((v) => Math.max(0, v - 1)), [])
  const next = useCallback(() => setIdx((v) => Math.min(pages.length - 1, v + 1)), [pages.length])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [onClose, prev, next])

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={caption ?? `Page ${page}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[100] flex flex-col bg-ink/96 text-white"
      onClick={onClose}
    >
      <div className="flex items-center justify-between px-5 py-4 sm:px-8" onClick={(e) => e.stopPropagation()}>
        <p className="label text-white/70">
          {caption ? `${caption} · ` : ''}Page {page} of 32
        </p>
        <button type="button" onClick={onClose} className="label px-2 py-2 text-white/80 hover:text-white">
          Close
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-auto px-3 pb-6 sm:px-8">
        <img
          key={page}
          src={pageSrc(page)}
          alt={`Portfolio page ${page}`}
          width={PAGE_WIDTH}
          height={PAGE_HEIGHTS[page - 1]}
          onClick={(e) => e.stopPropagation()}
          className="max-h-full max-w-full object-contain"
        />
      </div>

      {pages.length > 1 && (
        <div
          className="flex items-center justify-center gap-8 pb-6"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={prev}
            disabled={idx === 0}
            className="label px-3 py-2 text-white/80 enabled:hover:text-white disabled:opacity-30"
          >
            ← Prev
          </button>
          <span className="label text-white/50">
            {idx + 1} / {pages.length}
          </span>
          <button
            type="button"
            onClick={next}
            disabled={idx === pages.length - 1}
            className="label px-3 py-2 text-white/80 enabled:hover:text-white disabled:opacity-30"
          >
            Next →
          </button>
        </div>
      )}
    </motion.div>
  )
}
