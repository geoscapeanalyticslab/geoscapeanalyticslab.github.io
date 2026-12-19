import { useEffect, useState } from 'react'
import { X, ArrowUpRight, Award } from 'lucide-react'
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

const PAPER = '#f3eee2'
const INK = '#1c1a17'
const TILTS = [-1.4, 1.1, -0.7, 1.5, -1.1, 0.8]

const shortDate = d =>
  new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }).toUpperCase()

// One achievement: a newspaper clipping taped to the page.
function AchievementCard({ item, index, onZoom }) {
  const tilt = TILTS[index % TILTS.length]
  return (
    <article
      className="group relative flex h-full w-full flex-col px-5 pt-7 pb-5 shadow-[0_10px_24px_-12px_rgba(28,26,23,0.45)] transition-transform duration-300 ease-out hover:!rotate-0 hover:-translate-y-1"
      style={{
        ...serif,
        color: INK,
        transform: `rotate(${tilt}deg)`,
        background: `repeating-linear-gradient(0deg, rgba(28,26,23,0.018) 0 1px, transparent 1px 3px), ${PAPER}`,
        clipPath:
          'polygon(0 1.2%, 6% 0, 14% 1%, 25% 0.2%, 37% 1.1%, 50% 0, 63% 0.9%, 75% 0.1%, 87% 1%, 100% 0.3%, 99.4% 100%, 90% 98.9%, 78% 99.8%, 64% 98.8%, 50% 99.7%, 36% 98.9%, 22% 99.8%, 10% 98.8%, 0.5% 99.6%)',
      }}
    >
      {/* strip of tape holding the clipping */}
      <span
        aria-hidden="true"
        className="absolute left-1/2 top-0 h-5 w-24 -translate-x-1/2"
        style={{ background: 'rgba(214,201,160,0.75)', transform: `translateX(-50%) rotate(${-tilt * 2}deg)` }}
      />

      {/* kicker + dateline */}
      <div
        className="flex items-center justify-between gap-2 border-b-[3px] border-double pb-1.5 font-bold uppercase"
        style={{ borderColor: INK, fontSize: '0.62rem', letterSpacing: '0.16em' }}
      >
        <span className="truncate" style={{ color: ACCENT }}>{item.kicker || item.title}</span>
        <span className="shrink-0 pl-2 opacity-70">{shortDate(item.date)}</span>
      </div>

      {/* headline */}
      <h3
        className="mt-3 font-black uppercase"
        style={{ fontSize: '1.28rem', lineHeight: 1.08, letterSpacing: '-0.01em' }}
      >
        {item.headline || item.title}
      </h3>

      {/* photo, newsprint grey until hovered */}
      <figure className="mt-3">
        <button
          type="button"
          onClick={() => item.image && onZoom(item)}
          aria-label={`Zoom image: ${item.title}`}
          className="flex h-[150px] w-full items-center justify-center border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2d9462]/60"
          style={{ borderColor: INK + '33', background: '#e6dfcd', cursor: item.image ? 'zoom-in' : 'default' }}
        >
          {item.image ? (
            <img
              src={item.image}
              alt={item.title}
              loading="lazy"
              className="max-h-[134px] max-w-[88%] object-contain grayscale-[85%] sepia-[25%] contrast-110 transition-[filter] duration-500 group-hover:grayscale-0 group-hover:sepia-0"
            />
          ) : (
            <Award size={48} strokeWidth={1.4} style={{ color: ACCENT }} />
          )}
        </button>

        {(item.caption || item.org) && (
          <figcaption
            className="mt-2 border-l-2 pl-2.5 italic"
            style={{ borderColor: ACCENT, fontSize: '0.86rem', lineHeight: 1.45 }}
          >
            {item.caption || item.org}
          </figcaption>
        )}
      </figure>

      {/* footer: source + link, like "continued on page 4" */}
      <div
        className="mt-auto flex items-center justify-between gap-3 border-t pt-2.5"
        style={{ borderColor: INK + '40', fontSize: '0.72rem' }}
      >
        <span className="uppercase tracking-[0.14em] opacity-60">Page A{index + 1}</span>
        {item.linkedin && (
          <a
            href={item.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1 font-bold underline-offset-4 hover:underline"
            style={{ color: ACCENT }}
          >
            <LinkedInIcon size={12} />
            Full story
            <ArrowUpRight size={12} strokeWidth={2.5} />
          </a>
        )}
      </div>
    </article>
  )
}

// The Achievements section: a mini front page of clippings, newest first.
function Achievements({ onZoom }) {
  const items = [...achievements].sort((a, b) => new Date(b.date) - new Date(a.date))
  if (items.length === 0) return null

  return (
    <section className="mx-auto max-w-7xl px-6 pb-14 sm:pb-20">
      {/* masthead */}
      <header className="mx-auto mb-10 max-w-5xl text-center" style={{ ...serif, color: INK }}>
        <div className="border-y-[3px] border-double py-1" style={{ borderColor: INK }}>
          <div
            className="flex items-center justify-between px-1 uppercase"
            style={{ fontSize: '0.62rem', letterSpacing: '0.2em' }}
          >
            <span>GSAL Edition</span>
            <span className="hidden sm:inline">Honours · Awards · Recognition</span>
            <span>{items.length} Stories</span>
          </div>
        </div>
        <h2
          className="py-2 font-black"
          style={{ fontSize: 'clamp(2rem, 5vw, 3.2rem)', lineHeight: 1, letterSpacing: '-0.02em' }}
        >
          The Achievements Gazette
        </h2>
        <div className="border-t" style={{ borderColor: INK }} />
      </header>

      <div className="grid grid-cols-[320px] justify-center gap-x-10 gap-y-12 min-[760px]:max-[1099px]:grid-cols-[repeat(2,320px)] min-[1100px]:grid-cols-[repeat(3,320px)]">
        {items.map((item, i) => (
          <ScrollReveal key={item.id} delay={i * 0.08} className="h-full">
            <AchievementCard item={item} index={i} onZoom={onZoom} />
          </ScrollReveal>
        ))}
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
