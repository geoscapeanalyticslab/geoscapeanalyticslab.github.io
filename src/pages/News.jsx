import { useEffect, useState } from 'react'
import { X, ArrowUpRight, Award, Maximize2 } from 'lucide-react'
import { news } from '../data/news'
import { achievements } from '../data/achievements'
import Gallery from '../components/Gallery'
import ScrollReveal from '../components/ScrollReveal'
import { LinkedInIcon } from '../components/SocialIcons'
import { PageHeader } from './Research'

const inter = { fontFamily: "'Inter', 'Segoe UI', sans-serif" }
const serif = { fontFamily: "'Times New Roman', Times, serif" }
const ACCENT = '#2d9462'

const formatDate = d =>
  new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })

// Click-to-zoom viewer for a news image.
function NewsImageLightbox({ item, onClose }) {
  useEffect(() => {
    if (!item) return
    const onKey = e => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [item, onClose])

  if (!item) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/90 p-4 sm:p-8"
    >
      <button
        type="button"
        onClick={e => { e.stopPropagation(); onClose() }}
        aria-label="Close"
        className="absolute top-4 right-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white transition-colors hover:bg-white hover:text-forest-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
      >
        <X size={22} strokeWidth={2.5} />
      </button>

      <figure className="flex max-h-full max-w-full flex-col items-center" onClick={e => e.stopPropagation()}>
        <img
          src={item.image}
          alt={item.title}
          className="max-h-[82vh] max-w-full rounded-lg object-contain shadow-2xl"
        />
        <figcaption className="mt-4 text-center text-base font-black text-white">{item.title}</figcaption>
      </figure>
    </div>
  )
}

// Small uppercase dateline, the thing that makes a page read as news.
function Dateline({ date, kicker }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
      {kicker && (
        <span
          className="font-bold uppercase tracking-[0.18em]"
          style={{ color: ACCENT, fontSize: '0.68rem' }}
        >
          {kicker}
        </span>
      )}
      {kicker && <span className="h-3 w-px bg-slate-900/20" />}
      <span className="uppercase tracking-[0.14em] text-slate-500" style={{ fontSize: '0.68rem' }}>
        {formatDate(date)}
      </span>
    </div>
  )
}

function LinkedInLink({ href, compact = false }) {
  if (!href) return null
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 font-semibold text-slate-700 underline-offset-4 transition-colors hover:text-[#2d9462] hover:underline`}
      style={{ fontSize: compact ? '0.78rem' : '0.85rem' }}
    >
      <LinkedInIcon size={compact ? 13 : 15} />
      Read the post
      <ArrowUpRight size={compact ? 13 : 15} strokeWidth={2.5} />
    </a>
  )
}

function NewsImage({ item, onZoom, className, imgClassName }) {
  if (!item.image) return null
  const cover = item.imageFit === 'cover'
  return (
    <button
      type="button"
      onClick={() => onZoom(item)}
      aria-label={`Zoom image: ${item.title}`}
      className={`group/img relative block cursor-zoom-in overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2d9462]/60 ${cover ? '' : 'p-2'} ${className}`}
      style={{ background: cover ? '#e9edea' : ACCENT + '14' }}
    >
      <img
        src={item.image}
        alt={item.title}
        loading="lazy"
        className={`transition-transform duration-500 group-hover/img:scale-[1.04] ${cover ? 'h-full w-full object-cover' : 'h-full w-full object-contain'} ${imgClassName || ''}`}
        onError={e => { e.currentTarget.closest('button').style.display = 'none' }}
      />
    </button>
  )
}

// Every item gets the same treatment: a dated row, hairline-separated, no boxes.
function NewsRow({ item, onZoom }) {
  return (
    <article className="flex min-h-[172px] items-center gap-5 py-6 sm:gap-7" style={inter}>
      <NewsImage
        item={item}
        onZoom={onZoom}
        className="h-[100px] w-[112px] shrink-0 rounded-sm sm:h-[124px] sm:w-[176px]"
      />

      <div className="flex min-w-0 flex-col gap-2">
        <Dateline date={item.date} />

        <h3
          className="font-bold text-slate-900"
          style={{ ...serif, fontSize: '1.22rem', lineHeight: 1.3 }}
        >
          {item.title}
        </h3>

        {item.excerpt && (
          <p className="text-slate-600" style={{ fontSize: '0.92rem', lineHeight: 1.6 }}>
            {item.excerpt}
          </p>
        )}

        <LinkedInLink href={item.linkedin} compact />
      </div>
    </article>
  )
}

// A light contour pattern frames each original document without cropping it.
function Contours() {
  return (
    <svg
      viewBox="0 0 360 212"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      fill="none"
      stroke="#237768"
      strokeOpacity=".13"
      strokeWidth=".8"
    >
      {Array.from({ length: 12 }, (_, i) => (
        <path
          key={i}
          transform={`translate(${i * 9} ${i * 8})`}
          d="M-150 68 C-106 92 -85 65 -72 35 S-24 27 -10 2 S-28 -57 13 -78 S89 -94 93 -133
             M135 246 C189 232 143 167 217 158 S262 109 306 91 S359 92 386 51"
        />
      ))}
    </svg>
  )
}

function AchievementCard({ item, onZoom }) {
  const heading = item.headline || item.title
  const date = new Date(item.date).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
  })
  return (
    <article className="flex h-full min-w-0 flex-col sm:max-lg:flex-row overflow-hidden rounded-xl border border-[#d9e2e1] bg-white shadow-[0_3px_12px_rgba(27,53,58,0.045)]">
      {item.image && (
        <button
          type="button"
          aria-label={`Enlarge image for ${heading}`}
          onClick={() => onZoom(item)}
          className="group relative flex h-[clamp(202px,16vw,260px)] w-full shrink-0 cursor-zoom-in sm:max-lg:h-auto sm:max-lg:w-[36%] sm:max-lg:min-h-[216px] sm:max-lg:border-r sm:max-lg:border-b-0 items-center justify-center overflow-hidden border-b border-[#dce7e4] bg-[#edf4f2] py-[17px] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-forest-700"
        >
          <Contours />
          <img
            src={item.image}
            alt={item.title}
            loading="lazy"
            className="relative max-h-full max-w-[77%] object-contain sm:max-lg:absolute sm:max-lg:max-h-[80%] sm:max-lg:max-w-[70%] shadow-[0_2px_4px_rgba(14,48,47,0.13),0_8px_16px_rgba(14,48,47,0.12)] motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.05]"
          />
          <span className="absolute right-2.5 bottom-2.5 grid size-8 sm:max-lg:right-1.5 sm:max-lg:bottom-1.5 sm:max-lg:size-7 place-items-center rounded-full border border-black/10 bg-white text-forest-900 transition-colors group-hover:bg-forest-900 group-hover:text-white group-focus-visible:bg-forest-900 group-focus-visible:text-white">
            <Maximize2 size={15} aria-hidden="true" />
          </span>
        </button>
      )}

      <div className="flex flex-1 flex-col px-5 pt-5 pb-4">
        <div className="mb-2.5 flex items-center gap-2 text-[#17685e]">
          <Award size={18} aria-hidden="true" className="shrink-0" />
          <span className="text-[max(11px,0.64rem)] font-bold tracking-[0.105em] uppercase" style={inter}>
            {item.kicker || item.title}
          </span>
        </div>
        <h3 className="text-[clamp(22px,1.64vw,1.25rem)] text-balance leading-[1.18] font-bold tracking-[-0.015em] text-[#142f3b]">
          {heading}
        </h3>
        {(item.caption || item.org) && (
          <p className="mt-2.5 text-pretty text-[#445461]" style={{ fontSize: 'max(16px, 0.94rem)', lineHeight: 1.48 }}>
            {item.caption || item.org}
          </p>
        )}
        <div className="mt-auto pt-4">
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t border-[#e1e7e6] pt-3 text-[max(12px,0.73rem)]">
            <time dateTime={item.date} className="text-[#536273]" style={inter}>{date}</time>
            {item.linkedin && (
              <a
                href={item.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${heading} on LinkedIn (opens in a new tab)`}
                className="inline-flex items-center gap-1.5 rounded-sm font-semibold text-[#15695f] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest-700"
                style={inter}
              >
                <LinkedInIcon size={14} />
                View post
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}

function Achievements({ onZoom }) {
  const items = [...achievements].sort((a, b) => b.date.localeCompare(a.date))
  // Preserve a direct link to this section after the page resets its scroll.
  useEffect(() => {
    if (window.location.hash !== '#achievements') return
    const frame = requestAnimationFrame(() =>
      document.getElementById('achievements')?.scrollIntoView({ behavior: 'instant' })
    )
    return () => cancelAnimationFrame(frame)
  }, [])

  if (!items.length) return null

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="mx-auto max-w-6xl scroll-mt-22 px-5 pb-6 sm:px-8 sm:pb-10"
    >
      <div className="mb-5 flex items-center gap-5">
        <h2 id="achievements-heading" className="text-[clamp(32px,3vw,52px)] leading-tight font-bold tracking-[-0.02em] text-[#142f3b]">
          Achievements
        </h2>
        <div aria-hidden="true" className="h-px flex-1 bg-[#cedbd8]" />
      </div>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3 lg:gap-6">
        {items.map(item => <AchievementCard key={item.id} item={item} onZoom={onZoom} />)}
      </div>
    </section>
  )
}

export default function News() {
  // oldest first, so each new item lands at the bottom of the page
  const items = [...news].sort((a, b) => new Date(a.date) - new Date(b.date))
  const [zoom, setZoom] = useState(null)

  return (
    <div className="bg-[#faf9f7]">
      <PageHeader
        label=""
        title="News"
        subtitle="Announcements, projects, and updates from GeoScape Analytics Lab."
      />

      <section className="mx-auto max-w-4xl px-6 py-10 sm:py-14">
        {items.length === 0 ? (
          <p className="text-center text-gray-500">No news yet. Check back soon.</p>
        ) : (
          <>
            <div className="mb-1 flex items-center gap-4">
              <h2
                className="font-bold uppercase tracking-[0.2em] text-slate-500"
                style={{ ...serif, fontSize: '0.78rem' }}
              >
                Latest Updates
              </h2>
              <span className="h-px flex-1 bg-slate-900/15" />
            </div>

            <div className="divide-y divide-slate-900/10 border-b border-slate-900/10">
              {items.map((item, i) => (
                <ScrollReveal key={item.id} delay={i * 0.06}>
                  <NewsRow item={item} onZoom={setZoom} />
                </ScrollReveal>
              ))}
            </div>
          </>
        )}
      </section>

      {/* Achievements: awards, honours and recognitions */}
      <Achievements onZoom={setZoom} />

      {/* Photo gallery (Seminars, Presentations, Lab Visits) */}
      <Gallery />

      <NewsImageLightbox item={zoom} onClose={() => setZoom(null)} />
    </div>
  )
}
