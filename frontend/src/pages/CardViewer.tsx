import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useCardViewer } from '../api/cards'
import type { Contribution } from '../api/cards'

/* ─── helpers ─── */
function getInitial(name: string) {
  return name.charAt(0).toUpperCase()
}

/* ─── Stacked card shadow layers ─── */
function StackedCard({ rotation, top, left, opacity }: { rotation: number; top: number; left: number; opacity: number }) {
  return (
    <div
      className="absolute w-full max-w-4xl bg-surface-container-lowest rounded-[2rem] border border-outline-variant/10"
      style={{
        top: `${top}px`,
        left: `${left}px`,
        right: `-${left}px`,
        opacity,
        transform: `rotate(${rotation}deg)`,
        zIndex: rotation < 0 ? -10 : -20,
        aspectRatio: '4/3',
      }}
    />
  )
}

/* ─── Main ─── */
export default function CardViewer() {
  const { viewToken } = useParams<{ viewToken: string }>()
  const { data, isLoading, error } = useCardViewer(viewToken!)
  const [currentIndex, setCurrentIndex] = useState(0)

  const contributions: Contribution[] = data?.contributions ?? []
  const handlePrev = () => setCurrentIndex((i) => Math.max(0, i - 1))
  const handleNext = () => setCurrentIndex((i) => Math.min(contributions.length - 1, i + 1))

  /* ── loading ── */
  if (isLoading) return (
    <div className="bg-surface min-h-screen flex items-center justify-center">
      <div className="flex items-center gap-2 text-tertiary">
        <span className="material-symbols-outlined animate-spin">progress_activity</span>
        <span className="text-sm">Loading your card…</span>
      </div>
    </div>
  )

  /* ── error ── */
  if (error || !data) return (
    <div className="bg-surface min-h-screen flex items-center justify-center p-8">
      <div className="text-center space-y-3">
        <div className="w-16 h-16 bg-surface-container-highest rounded-full flex items-center justify-center mx-auto">
          <span className="material-symbols-outlined text-2xl text-outline" style={{ fontVariationSettings: "'FILL' 1" }}>mail_off</span>
        </div>
        <p className="text-xl font-headline text-primary">Card not found</p>
        <p className="text-sm text-on-surface-variant max-w-xs">
          This card may not be delivered yet, or the link may be incorrect.
        </p>
      </div>
    </div>
  )

  const current = contributions[currentIndex]
  const totalContributors = data.total_contributors

  return (
    <div className="bg-surface min-h-screen overflow-hidden relative flex flex-col font-body">

      {/* ── Ambient blobs ── */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary-container/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 translate-x-1/4 translate-y-1/4 w-96 h-96 bg-tertiary-container/20 rounded-full blur-[100px] pointer-events-none" />

      {/* ── Floating header ── */}
      <div className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between pointer-events-auto">
          <span className="font-headline text-primary text-xl font-semibold select-none">HeartSend</span>
          <button
            onClick={() => window.history.back()}
            className="w-10 h-10 bg-surface-container-high rounded-full flex items-center justify-center hover:bg-surface-container transition-colors border-none cursor-pointer shadow-sm"
          >
            <span className="material-symbols-outlined text-on-surface-variant" style={{ fontSize: '20px' }}>close</span>
          </button>
        </div>
      </div>

      {/* ── Main content area ── */}
      <div className="relative flex-1 flex flex-col items-center justify-center px-6 pt-24 pb-48 min-h-screen">

        {/* ── Left nav arrow ── */}
        <button
          onClick={handlePrev}
          disabled={currentIndex === 0}
          aria-label="Previous message"
          className="group absolute left-8 z-40 w-14 h-14 rounded-full bg-surface-container-lowest shadow-[0_8px_24px_rgba(113,88,91,0.1)]
            flex items-center justify-center border-none cursor-pointer transition-all duration-200
            hover:shadow-[0_12px_32px_rgba(113,88,91,0.15)] disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <span
            className="material-symbols-outlined text-primary transition-transform duration-200 group-hover:-translate-x-1"
            style={{ fontSize: '22px' }}
          >
            arrow_back_ios_new
          </span>
        </button>

        {/* ── Right nav arrow ── */}
        <button
          onClick={handleNext}
          disabled={currentIndex === contributions.length - 1}
          aria-label="Next message"
          className="group absolute right-8 z-40 w-14 h-14 rounded-full bg-surface-container-lowest shadow-[0_8px_24px_rgba(113,88,91,0.1)]
            flex items-center justify-center border-none cursor-pointer transition-all duration-200
            hover:shadow-[0_12px_32px_rgba(113,88,91,0.15)] disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <span
            className="material-symbols-outlined text-primary transition-transform duration-200 group-hover:translate-x-1"
            style={{ fontSize: '22px' }}
          >
            arrow_forward_ios
          </span>
        </button>

        {/* ── Card stack ── */}
        <div className="relative w-full max-w-4xl" style={{ aspectRatio: '4/3' }}>
          {/* Stacked cards behind (decorative) */}
          <StackedCard rotation={2} top={8} left={8} opacity={0.3} />
          <StackedCard rotation={1} top={4} left={4} opacity={0.5} />

          {/* Active card */}
          <AnimatePresence mode="wait">
            {current ? (
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 60, scale: 0.97 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -60, scale: 0.97 }}
                transition={{ duration: 0.35, ease: 'easeInOut' }}
                className="absolute inset-0 bg-surface-container-lowest rounded-[2rem] shadow-[0_20px_60px_rgba(113,88,91,0.12)]
                  overflow-hidden flex flex-col md:flex-row border border-outline-variant/10"
              >
                {/* Left half — image */}
                <div className="w-full md:w-1/2 h-64 md:h-full relative overflow-hidden shrink-0">
                  {current.media_url ? (
                    <img
                      src={current.media_url}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-primary-container to-tertiary-container" />
                  )}
                  {/* gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
                  {/* contributor avatar overlay */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="inline-flex items-center gap-2.5 bg-[#fbf9f5]/80 backdrop-blur-md rounded-full px-3 py-2 shadow-sm">
                      <div className="w-8 h-8 rounded-full bg-primary-container flex items-center justify-center text-xs font-bold text-primary shrink-0">
                        {getInitial(current.contributor_name)}
                      </div>
                      <span className="text-xs font-semibold text-primary pr-1">From {current.contributor_name}</span>
                    </div>
                  </div>
                </div>

                {/* Right half — message */}
                <div className="w-full md:w-1/2 h-full p-8 md:p-16 flex flex-col justify-center bg-white/50 backdrop-blur-sm relative">
                  {/* auto_awesome decoration */}
                  <span
                    className="absolute top-8 right-8 material-symbols-outlined text-tertiary/40"
                    style={{ fontSize: '24px', fontVariationSettings: "'FILL' 1" }}
                  >
                    auto_awesome
                  </span>

                  {/* Message counter label */}
                  <p className="text-[10px] uppercase tracking-widest text-outline mb-4">
                    Message {currentIndex + 1} of {contributions.length}
                  </p>

                  {/* Headline / message */}
                  <h2 className="text-lg font-semibold text-primary mb-3">{current.contributor_name}</h2>
                  <p className="text-base italic font-headline text-on-surface leading-relaxed flex-1">
                    &ldquo;{current.message}&rdquo;
                  </p>

                  {/* Signature */}
                  <div className="mt-6 pt-6 border-t border-outline-variant/20">
                    <p className="text-sm font-headline italic text-on-surface-variant">
                      With so much love,
                    </p>
                    <p className="text-base font-headline italic text-primary mt-0.5">{current.contributor_name}</p>
                  </div>

                  {/* Emoji reactions */}
                  {Object.keys(current.emoji_reactions).length > 0 && (
                    <div className="flex gap-2 mt-4 flex-wrap">
                      {Object.entries(current.emoji_reactions).map(([e, n]) => (
                        <span
                          key={e}
                          className="bg-secondary-container/60 rounded-full px-3 py-1 text-sm text-on-secondary-fixed"
                        >
                          {e} {n}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                className="absolute inset-0 bg-surface-container-lowest rounded-[2rem] flex items-center justify-center shadow-[0_20px_40px_rgba(113,88,91,0.06)]"
              >
                <p className="text-sm text-outline">No contributions yet.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ── Pagination dots + action buttons ── */}
        <div className="mt-8 flex flex-col items-center gap-6 w-full max-w-4xl">

          {/* Pagination dots */}
          {contributions.length > 1 && (
            <div className="flex items-center gap-2">
              {contributions.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  aria-label={`Go to message ${i + 1}`}
                  className={[
                    'rounded-full transition-all duration-300 border-none cursor-pointer',
                    i === currentIndex
                      ? 'w-8 h-2 bg-primary'
                      : 'w-2 h-2 bg-outline-variant/50 hover:bg-outline-variant',
                  ].join(' ')}
                />
              ))}
            </div>
          )}

          {/* Action buttons row */}
          <div className="flex items-center justify-center gap-3 flex-wrap">
            {/* Download as PDF */}
            <button
              onClick={() => window.open(`/api/v1/view/${viewToken}/pdf/`, '_blank')}
              className="flex items-center gap-2 px-5 py-3 rounded-full bg-surface-container-high hover:bg-primary-container
                text-sm font-semibold text-on-surface-variant hover:text-primary transition-all duration-200 border-none cursor-pointer"
            >
              <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>picture_as_pdf</span>
              Download as PDF
            </button>

            {/* Say Thank You — primary CTA */}
            <button
              className="flex items-center gap-2 px-7 py-3 rounded-full text-sm font-bold text-on-primary
                bg-gradient-to-r from-primary to-primary/80 shadow-[0_8px_32px_rgba(113,88,91,0.3)]
                hover:shadow-[0_12px_40px_rgba(113,88,91,0.4)] hover:scale-[1.02] active:scale-[0.98]
                transition-all duration-200 border-none cursor-pointer"
            >
              <span className="material-symbols-outlined" style={{ fontSize: '18px', fontVariationSettings: "'FILL' 1" }}>favorite</span>
              Say Thank You
            </button>

            {/* Share */}
            <button
              onClick={() => navigator.share?.({ title: `HeartSend card for ${data.card.recipient_name}`, url: window.location.href })}
              className="flex items-center gap-2 px-5 py-3 rounded-full bg-surface-container-high hover:bg-surface-container
                text-sm font-semibold text-on-surface-variant transition-all duration-200 border-none cursor-pointer"
            >
              <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>share</span>
              Share
            </button>
          </div>

          {/* Gift card teaser */}
          <div className="group inline-flex items-center gap-4 bg-[#fbf9f5]/80 backdrop-blur-md
            border border-outline-variant/20 rounded-full px-5 py-3
            hover:bg-primary-container/30 transition-all duration-200 cursor-pointer shadow-sm">
            <div className="w-8 h-8 bg-secondary-container rounded-lg flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-on-secondary-container" style={{ fontSize: '16px' }}>card_giftcard</span>
            </div>
            <div className="text-left">
              <p className="text-xs font-semibold text-primary leading-tight">Send a gift along with your wishes</p>
              <p className="text-[10px] text-outline-variant mt-0.5">Pool a gift from everyone</p>
            </div>
            <span className="material-symbols-outlined text-primary/60" style={{ fontSize: '18px' }}>arrow_forward</span>
          </div>
        </div>
      </div>

      {/* ── Floating contributor badges (bottom-right) ── */}
      <div className="fixed bottom-12 right-12 z-[60]">
        <div
          className="group relative flex items-center cursor-default"
          title={`${totalContributors} friends contributed`}
        >
          {/* Stacked avatar circles */}
          <div className="flex -space-x-3 group-hover:space-x-1 transition-all duration-300">
            {Array.from({ length: Math.min(3, totalContributors) }).map((_, i) => (
              <div
                key={i}
                className="w-10 h-10 rounded-full border-2 border-surface bg-primary-container flex items-center justify-center text-xs font-bold text-primary shrink-0"
                style={{ zIndex: 3 - i }}
              >
                {String.fromCharCode(65 + i)}
              </div>
            ))}
          </div>
          {/* +N badge */}
          {totalContributors > 3 && (
            <div className="ml-1 w-10 h-10 rounded-full border-2 border-surface bg-surface-container-high flex items-center justify-center text-xs font-bold text-on-surface-variant shrink-0">
              +{totalContributors - 3}
            </div>
          )}
          {/* tooltip */}
          <div className="absolute bottom-full right-0 mb-2 bg-primary text-on-primary text-xs font-medium px-3 py-1.5 rounded-full
            opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap shadow-lg pointer-events-none">
            {totalContributors} friends contributed
          </div>
        </div>
      </div>
    </div>
  )
}
