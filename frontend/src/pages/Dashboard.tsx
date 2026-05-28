import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { useCardDashboard, useCardContributors, useSendInvite, useDeliverCard, useApproveContribution } from '../api/cards'
import type { Contribution } from '../api/cards'

/* ─── helpers ─── */
const CIRCUMFERENCE = 2 * Math.PI * 28 // r=28 → ≈175.9

function ProgressRing({ pct }: { pct: number }) {
  const offset = CIRCUMFERENCE * (1 - pct / 100)
  return (
    <svg className="w-20 h-20 -rotate-90" viewBox="0 0 64 64">
      <circle cx="32" cy="32" r="28" fill="none" stroke="currentColor" strokeWidth="5"
        className="text-outline-variant/20" />
      <circle cx="32" cy="32" r="28" fill="none" stroke="currentColor" strokeWidth="5"
        strokeLinecap="round" className="text-primary transition-all duration-700"
        strokeDasharray={CIRCUMFERENCE} strokeDashoffset={offset} />
    </svg>
  )
}

/* ─── Nav ─── */
function InlineNav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#fbf9f5]/80 backdrop-blur-md shadow-[0_20px_40px_rgba(113,88,91,0.06)]">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center gap-6">
        {/* Logo */}
        <span className="font-headline text-primary text-xl font-semibold select-none">HeartSend</span>

        {/* Nav links */}
        <div className="flex items-center gap-1 ml-4">
          <a href="#" className="px-4 py-1.5 text-sm font-semibold text-primary border-b-2 border-primary">
            My Cards
          </a>
          <a href="#" className="px-4 py-1.5 text-sm font-medium text-outline/60 hover:text-primary transition-colors">
            Create New
          </a>
        </div>

        {/* Right icons */}
        <div className="ml-auto flex items-center gap-3">
          <button className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-surface-container transition-colors border-none cursor-pointer bg-transparent">
            <span className="material-symbols-outlined text-on-surface-variant" style={{ fontSize: '20px' }}>notifications</span>
          </button>
          <button className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-surface-container transition-colors border-none cursor-pointer bg-transparent">
            <span className="material-symbols-outlined text-on-surface-variant" style={{ fontSize: '20px' }}>account_circle</span>
          </button>
        </div>
      </div>
    </nav>
  )
}

/* ─── Footer ─── */
function Footer() {
  return (
    <footer className="bg-surface-container-low border-t border-outline-variant/10 mt-16">
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-on-surface-variant">
        <span className="font-headline text-primary text-base">HeartSend</span>
        <div className="flex gap-6">
          {['Privacy', 'Terms', 'Help', 'Contact'].map((l) => (
            <a key={l} href="#" className="hover:text-primary transition-colors">{l}</a>
          ))}
        </div>
        <p className="text-xs text-outline/60">&copy; {new Date().getFullYear()} HeartSend</p>
      </div>
    </footer>
  )
}

/* ─── card type helpers ─── */
type CardSlot =
  | { kind: 'regular'; c: Contribution }
  | { kind: 'private'; c: Contribution }
  | { kind: 'waiting'; pending: number }
  | { kind: 'photo'; c: Contribution }

function buildSlots(contributions: Contribution[], totalContributors: number): CardSlot[] {
  const slots: CardSlot[] = []
  for (const c of contributions) {
    if (c.media_url && c.media_url !== '') {
      slots.push({ kind: 'photo', c })
    } else if (c.is_approved) {
      slots.push({ kind: 'regular', c })
    } else {
      slots.push({ kind: 'private', c })
    }
  }
  const pending = Math.max(0, totalContributors - contributions.length)
  if (pending > 0) slots.push({ kind: 'waiting', pending })
  return slots
}

/* ─── Message Cards ─── */
function RegularCard({ c }: { c: Contribution }) {
  return (
    <div className="bg-surface-container-lowest rounded-[2rem] p-6 flex flex-col min-h-[220px] shadow-[0_20px_40px_rgba(113,88,91,0.04)]">
      <p className="text-base italic text-on-surface leading-relaxed flex-1">
        &ldquo;{c.message}&rdquo;
      </p>
      <div className="mt-4 pt-4 border-t border-outline-variant/20 flex items-center justify-between">
        <span className="text-sm font-semibold text-primary">&mdash; {c.contributor_name}</span>
        <span
          className="material-symbols-outlined text-primary"
          style={{ fontVariationSettings: "'FILL' 1", fontSize: '18px' }}
        >
          favorite
        </span>
      </div>
    </div>
  )
}

function PrivateCard({ c }: { c: Contribution }) {
  return (
    <div className="bg-surface-container-lowest rounded-[2rem] p-6 flex flex-col min-h-[220px] relative overflow-hidden shadow-[0_20px_40px_rgba(113,88,91,0.04)]">
      {/* blurred content */}
      <div className="blur-sm opacity-40 flex-1">
        <p className="text-base italic text-on-surface leading-relaxed">
          &ldquo;{c.message}&rdquo;
        </p>
        <div className="mt-4 pt-4 border-t border-outline-variant/20">
          <span className="text-sm font-semibold text-primary">&mdash; {c.contributor_name}</span>
        </div>
      </div>
      {/* overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
        <span className="material-symbols-outlined text-primary text-3xl">lock</span>
        <span className="bg-surface-container-high text-on-surface-variant text-xs font-semibold px-4 py-1.5 rounded-full">
          Private Message
        </span>
      </div>
    </div>
  )
}

function WaitingCard({ pending }: { pending: number }) {
  return (
    <div className="rounded-[2rem] p-6 flex flex-col items-center justify-center min-h-[220px] gap-3
      bg-tertiary-container/20 border-2 border-dashed border-tertiary/10">
      <span className="material-symbols-outlined text-tertiary text-3xl">add_comment</span>
      <p className="text-sm font-semibold text-tertiary">Waiting for more&hellip;</p>
      <p className="text-xs text-on-surface-variant text-center">{pending} {pending === 1 ? 'person hasn\'t' : 'people haven\'t'} replied</p>
      <button className="mt-1 px-5 py-2 text-xs font-semibold text-tertiary bg-tertiary-container/40 hover:bg-tertiary-container/70 rounded-full transition-colors border-none cursor-pointer">
        Send Nudges
      </button>
    </div>
  )
}

function PhotoCard({ c }: { c: Contribution }) {
  return (
    <div className="bg-primary-container/10 rounded-[2rem] overflow-hidden min-h-[220px] flex flex-col shadow-[0_20px_40px_rgba(113,88,91,0.04)]">
      <div className="h-40 overflow-hidden">
        <img src={c.media_url} alt="" className="w-full h-full object-cover" />
      </div>
      <div className="p-5 flex-1">
        <p className="text-sm italic text-on-surface leading-relaxed">&ldquo;{c.message}&rdquo;</p>
        <p className="mt-2 text-xs font-semibold text-primary">&mdash; {c.contributor_name}</p>
      </div>
    </div>
  )
}

/* ─── Main ─── */
export default function Dashboard() {
  const { cardId } = useParams<{ cardId: string }>()
  const { data, isLoading } = useCardDashboard(cardId!)
  const { data: contributors } = useCardContributors(cardId!)
  const sendInvite = useSendInvite(cardId!)
  const deliverCard = useDeliverCard(cardId!)
  const approveContribution = useApproveContribution()

  const [inviteEmail, setInviteEmail] = useState('')
  const [inviteSent, setInviteSent] = useState(false)
  const [copied, setCopied] = useState(false)
  const [showInviteInput, setShowInviteInput] = useState(false)

  const handleInvite = async () => {
    if (!inviteEmail) return
    await sendInvite.mutateAsync([inviteEmail])
    setInviteEmail('')
    setInviteSent(true)
    setTimeout(() => setInviteSent(false), 3000)
  }

  const copyLink = () => {
    if (data?.card?.contributor_token) {
      navigator.clipboard.writeText(`${window.location.origin}/contribute/${data.card.contributor_token}`)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  if (isLoading) return (
    <div className="bg-surface min-h-screen">
      <InlineNav />
      <div className="pt-24 flex items-center justify-center">
        <div className="flex items-center gap-2 text-tertiary">
          <span className="material-symbols-outlined animate-spin">progress_activity</span>
          <span className="text-sm">Loading dashboard…</span>
        </div>
      </div>
    </div>
  )

  const { card, progress, contributions } = data ?? {
    card: null,
    progress: { total_contributors: 0, submitted: 0, percentage: 0 },
    contributions: [],
  }

  const slots = buildSlots(contributions, progress.total_contributors)

  const deliveryDate = card?.delivery_date
    ? new Date(card.delivery_date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
    : '—'

  const deadline = contributors?.length
    ? new Date(card?.delivery_date ?? '').toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    : '—'

  const occasion = 'Birthday' // derived from template/card name if available

  return (
    <div className="bg-surface min-h-screen font-body">
      <InlineNav />

      {/* Hero header */}
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row md:items-start md:justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-4xl font-headline text-primary font-semibold">
              {occasion} for {card?.recipient_name ?? 'your recipient'}
            </h1>
            <p className="text-sm text-on-surface-variant max-w-md">
              Collect heartfelt messages and deliver a keepsake card your recipient will treasure forever.
            </p>
          </div>

          {/* Progress ring + status */}
          <div className="flex items-center gap-5 shrink-0">
            <div className="relative flex items-center justify-center">
              <ProgressRing pct={progress.percentage} />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-sm font-bold text-primary">{progress.percentage}%</span>
              </div>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-outline mb-1">Status</p>
              <div className="flex items-center gap-2">
                <span
                  className="material-symbols-outlined text-tertiary"
                  style={{ fontVariationSettings: "'FILL' 1", fontSize: '16px' }}
                >
                  radio_button_checked
                </span>
                <span className="text-sm font-semibold text-on-surface">Collecting Messages</span>
              </div>
              <p className="text-xs text-outline mt-1">
                {progress.submitted} of {progress.total_contributors} replied
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main grid */}
      <div className="max-w-7xl mx-auto px-6 pb-10 grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* ── Left column ── */}
        <div className="lg:col-span-4 space-y-6">

          {/* Delivery Details */}
          <div className="bg-surface-container-low rounded-[2rem] p-8 space-y-5 shadow-[0_20px_40px_rgba(113,88,91,0.06)]">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-primary">Delivery Details</h3>
            <div className="space-y-4">
              {[
                { label: 'Recipient Email', value: card?.recipient_name ?? '—' },
                { label: 'Scheduled For', value: deliveryDate },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between items-start">
                  <span className="text-xs text-outline uppercase tracking-wider">{label}</span>
                  <span className="text-sm text-primary font-medium text-right max-w-[60%]">{value}</span>
                </div>
              ))}
            </div>
            <div className="flex gap-3">
              <button className="px-5 py-2 text-sm font-semibold text-primary bg-primary-container/40 hover:bg-primary-container/60 rounded-full transition-colors border-none cursor-pointer">
                Edit Delivery
              </button>
              <button
                onClick={() => deliverCard.mutate()}
                disabled={deliverCard.isPending || card?.status === 'delivered'}
                className="px-5 py-2 text-sm font-semibold text-on-primary rounded-full transition-colors border-none cursor-pointer
                  bg-gradient-to-r from-primary to-primary/80 hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {card?.status === 'delivered' ? 'Delivered' : 'Deliver Now'}
              </button>
            </div>
          </div>

          {/* Collaborators */}
          <div className="bg-surface-container-low rounded-[2rem] p-8 shadow-[0_20px_40px_rgba(113,88,91,0.06)]">
            {/* header */}
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-primary">Collaborators</h3>
              <button
                onClick={() => setShowInviteInput((v) => !v)}
                className="flex items-center gap-1.5 text-xs font-semibold text-tertiary hover:text-primary transition-colors border-none cursor-pointer bg-transparent px-0 py-0"
              >
                <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>person_add</span>
                Invite
              </button>
            </div>

            {/* Invite input */}
            {showInviteInput && (
              <div className="mb-4 flex gap-2">
                <input
                  type="email"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="colleague@email.com"
                  className="flex-1 bg-surface-container rounded-full px-4 py-2 text-sm text-primary outline-none border-none focus:ring-1 focus:ring-primary/20 transition-all"
                />
                <button
                  onClick={handleInvite}
                  disabled={sendInvite.isPending}
                  className="px-4 py-2 text-xs font-semibold text-on-primary bg-primary rounded-full border-none cursor-pointer hover:bg-primary/90 transition-colors disabled:opacity-50"
                >
                  {inviteSent ? 'Sent!' : 'Send'}
                </button>
              </div>
            )}

            {/* Copy link */}
            <button
              onClick={copyLink}
              className="w-full mb-5 flex items-center justify-center gap-2 py-2.5 text-xs font-semibold text-tertiary
                bg-tertiary-container/30 hover:bg-tertiary-container/50 rounded-full transition-colors border-none cursor-pointer"
            >
              <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>{copied ? 'check' : 'link'}</span>
              {copied ? 'Copied!' : 'Copy Invite Link'}
            </button>

            {/* List */}
            <div className="space-y-3">
              {contributors?.map((c, i) => {
                const bgColors = ['bg-tertiary-container', 'bg-primary-fixed', 'bg-surface-container-highest']
                const avatarBg = bgColors[i % bgColors.length]
                const contributed = c.status === 'submitted'
                return (
                  <div key={c.id} className="group flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-full ${avatarBg} flex items-center justify-center text-xs font-bold text-on-surface-variant shrink-0`}>
                        {c.contributor_name[0]?.toUpperCase()}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-primary leading-tight">{c.contributor_name}</p>
                        <div className="flex items-center gap-1">
                          {contributed ? (
                            <>
                              <span
                                className="material-symbols-outlined text-secondary"
                                style={{ fontVariationSettings: "'FILL' 1", fontSize: '14px' }}
                              >
                                check_circle
                              </span>
                              <span className="text-xs text-secondary">Contributed</span>
                            </>
                          ) : (
                            <span className="text-xs text-outline">Pending</span>
                          )}
                        </div>
                      </div>
                    </div>
                    <button
                      className="opacity-0 group-hover:opacity-100 transition-opacity text-xs text-tertiary font-semibold
                        px-3 py-1 bg-tertiary-container/40 hover:bg-tertiary-container rounded-full border-none cursor-pointer"
                    >
                      Resend
                    </button>
                  </div>
                )
              })}
              {!contributors?.length && (
                <p className="text-sm text-outline text-center py-4">No collaborators yet — share the invite link!</p>
              )}
            </div>

            {/* Deadline */}
            <div className="mt-5 pt-5 border-t border-outline-variant/20 flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-widest text-outline">Deadline</p>
                <p className="text-sm font-semibold text-primary mt-0.5">{deadline}</p>
              </div>
              <button className="text-xs text-tertiary font-semibold hover:text-primary transition-colors border-none bg-transparent cursor-pointer">
                Edit
              </button>
            </div>
          </div>
        </div>

        {/* ── Right column ── */}
        <div className="lg:col-span-8 space-y-4">
          {/* section header */}
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-primary">Message Collection Preview</h3>
            <div className="flex items-center gap-2 bg-surface-container-high rounded-full px-4 py-2">
              <span className="material-symbols-outlined text-outline" style={{ fontSize: '16px' }}>visibility_off</span>
              <span className="text-xs font-medium text-on-surface-variant">Privacy Mode Active</span>
            </div>
          </div>

          {/* 2-col bento grid */}
          {slots.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {slots.map((slot, idx) => {
                if (slot.kind === 'regular') return <RegularCard key={slot.c.id} c={slot.c} />
                if (slot.kind === 'private') return <PrivateCard key={slot.c.id} c={slot.c} />
                if (slot.kind === 'photo') return <PhotoCard key={slot.c.id} c={slot.c} />
                return <WaitingCard key={`waiting-${idx}`} pending={slot.pending} />
              })}
              {/* Approve buttons for unapproved */}
              {contributions.filter((c) => !c.is_approved).map((c) => (
                <div key={`approve-${c.id}`} className="hidden">
                  <button onClick={() => approveContribution.mutate({ id: c.id, is_approved: true })}>
                    Approve
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-surface-container-low rounded-[2rem] p-16 flex flex-col items-center justify-center gap-4 text-center">
              <div className="w-16 h-16 bg-tertiary-container/40 rounded-full flex items-center justify-center">
                <span className="material-symbols-outlined text-tertiary text-3xl">mail</span>
              </div>
              <p className="text-sm text-outline max-w-xs">
                No messages yet. Share the invite link to start collecting.
              </p>
            </div>
          )}
        </div>
      </div>

      <Footer />

      {/* Mobile bottom nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-[#fbf9f5]/90 backdrop-blur-xl flex justify-around items-center py-3
        shadow-[0_-8px_24px_rgba(113,88,91,0.06)] rounded-t-[1.5rem] z-50 md:hidden">
        {[
          { icon: 'home', label: 'Home' },
          { icon: 'add_circle', label: 'Create', active: false },
          { icon: 'grid_view', label: 'Cards', active: true },
          { icon: 'account_circle', label: 'Account' },
        ].map((item) => (
          <button
            key={item.label}
            className={[
              'flex flex-col items-center gap-1 px-3 py-1 rounded-[1rem] transition-all border-none cursor-pointer',
              item.active ? 'text-primary bg-primary-container/40' : 'text-outline bg-transparent',
            ].join(' ')}
          >
            <span
              className="material-symbols-outlined text-xl"
              style={{ fontVariationSettings: item.active ? "'FILL' 1" : "'FILL' 0" }}
            >
              {item.icon}
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-wider">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  )
}
