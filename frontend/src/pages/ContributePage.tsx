import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useContributeContext, useContributePreview } from '../api/cards'
import { useSubmitMessage, useUploadMedia } from '../api/contributions'
import { usePresence } from '../hooks/usePresence'
import { useLivePreview } from '../hooks/useLivePreview'

const MAX_CHARS = 500

const EMOJIS = ['🎂', '✨', '💖', '🎈', '🥳']

export default function ContributePage() {
  const { token } = useParams<{ token: string }>()
  const { data: context, isLoading, error } = useContributeContext(token!)
  const { data: previewData } = useContributePreview(token!)

  const submitMessage = useSubmitMessage(token!)
  const uploadMedia = useUploadMedia(token!)

  const [contributorName, setContributorName] = useState('')
  const [message, setMessage] = useState('')
  const [selectedEmojis, setSelectedEmojis] = useState<Record<string, number>>({})
  const [mediaFile, setMediaFile] = useState<File | null>(null)
  const [mediaPreviewUrl, setMediaPreviewUrl] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const { activeUsers } = usePresence(context?.card_id ?? '', token!)
  const { contributions: liveContributions } = useLivePreview(
    context?.card_id ?? '',
    token!,
    previewData?.contributions ?? []
  )

  const toggleEmoji = (emoji: string) => {
    setSelectedEmojis((prev) => {
      const next = { ...prev }
      if (next[emoji]) delete next[emoji]
      else next[emoji] = 1
      return next
    })
  }

  const handleFileSelect = (type: 'photo' | 'gif') => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = type === 'gif' ? 'image/gif' : 'image/jpeg,image/png,image/webp'
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0]
      if (file) {
        setMediaFile(file)
        setMediaPreviewUrl(URL.createObjectURL(file))
      }
    }
    input.click()
  }

  const handleSubmit = async () => {
    if (!contributorName || !message) return
    try {
      if (mediaFile) {
        await uploadMedia.mutateAsync({
          file: mediaFile,
          media_type: mediaFile.type === 'image/gif' ? 'gif' : 'photo',
        })
      }
      await submitMessage.mutateAsync({
        contributor_name: contributorName,
        message,
        emoji_reactions: selectedEmojis,
      })
      setSubmitted(true)
    } catch {
      // handle error silently
    }
  }

  /* ── loading ── */
  if (isLoading) return (
    <div className="bg-surface min-h-screen flex items-center justify-center">
      <div className="flex items-center gap-2 text-tertiary">
        <span className="material-symbols-outlined animate-spin">progress_activity</span>
        <span className="text-sm">Loading…</span>
      </div>
    </div>
  )

  /* ── error ── */
  if (error || !context) return (
    <div className="bg-surface min-h-screen flex items-center justify-center p-8">
      <div className="text-center space-y-3">
        <div className="w-16 h-16 bg-error-container rounded-full flex items-center justify-center mx-auto">
          <span className="material-symbols-outlined text-2xl text-on-error-container" style={{ fontVariationSettings: "'FILL' 1" }}>link_off</span>
        </div>
        <p className="text-xl font-headline text-primary">Link not valid</p>
        <p className="text-sm text-on-surface-variant">This contribution link may have expired.</p>
      </div>
    </div>
  )

  /* ── submitted ── */
  if (submitted) return (
    <div className="bg-surface min-h-screen flex flex-col items-center justify-center p-8">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="text-center space-y-4"
      >
        <div className="w-24 h-24 bg-primary-container rounded-full flex items-center justify-center mx-auto">
          <span className="text-5xl">💌</span>
        </div>
        <h2 className="text-2xl font-headline text-primary">Signed!</h2>
        <p className="text-sm text-on-surface-variant max-w-xs">
          Your message has been added to {context.recipient_name}&apos;s card.
        </p>
      </motion.div>
    </div>
  )

  const occasion = 'Birthday'

  return (
    <div className="bg-surface min-h-screen max-w-[430px] mx-auto flex flex-col font-body">

      {/* ── Sticky header ── */}
      <header className="sticky top-0 z-50 bg-[#fbf9f5]/80 backdrop-blur-md shadow-[0_20px_40px_rgba(113,88,91,0.06)] px-4 py-3.5 flex items-center justify-between">
        <button className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-surface-container transition-colors border-none cursor-pointer bg-transparent text-primary">
          <span className="material-symbols-outlined" style={{ fontSize: '22px' }}>arrow_back</span>
        </button>
        <span className="font-headline text-primary font-semibold text-base">HeartSend</span>
        <button className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-surface-container transition-colors border-none cursor-pointer bg-transparent text-primary">
          <span className="material-symbols-outlined" style={{ fontSize: '22px' }}>account_circle</span>
        </button>
      </header>

      {/* ── Scrollable content ── */}
      <div className="flex-1 overflow-y-auto px-5 pt-6 pb-28 space-y-5">

        {/* Hero */}
        <div className="space-y-1">
          <h2 className="text-2xl font-headline text-primary">
            Add your message for {context.recipient_name}&apos;s {occasion}!
          </h2>
          <p className="text-sm text-on-surface-variant">
            {context.organiser_name} is organising this card. Your words will mean the world.
          </p>
        </div>

        {/* ── Live Card Preview ── */}
        <div className="space-y-3">
          {/* preview header */}
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-outline">Live Card Preview</span>
            <div className="flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-tertiary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-tertiary" />
              </span>
              <span className="text-[10px] font-medium text-tertiary uppercase tracking-wider">Updating Live</span>
            </div>
          </div>

          {/* preview card */}
          <div className="relative bg-surface-container-highest rounded-[2rem] p-6 border-4 border-surface-container overflow-hidden">
            {/* ambient blobs */}
            <div className="absolute -top-12 -right-12 w-40 h-40 bg-primary-container/30 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute -bottom-12 -left-12 w-40 h-40 bg-tertiary-container/30 rounded-full blur-2xl pointer-events-none" />

            <div className="relative space-y-4">
              {/* media placeholder / uploaded image */}
              {mediaPreviewUrl ? (
                <div className="w-full aspect-video rounded-[1.25rem] overflow-hidden">
                  <img src={mediaPreviewUrl} alt="Preview" className="w-full h-full object-cover" />
                </div>
              ) : (
                <div className="w-full aspect-video rounded-[1.25rem] border-2 border-dashed border-outline-variant/40 flex flex-col items-center justify-center gap-2 bg-surface-container/40">
                  <span className="material-symbols-outlined text-outline-variant text-3xl">image</span>
                  <span className="text-xs text-outline-variant">Photo will appear here</span>
                </div>
              )}

              {/* message preview */}
              <p className="text-base italic font-headline text-primary leading-relaxed min-h-[3rem]">
                {message || (
                  <span className="text-outline-variant not-italic font-body text-sm">Your message will appear here&hellip;</span>
                )}
              </p>

              {/* signature */}
              <p className="text-sm text-on-surface-variant">
                With love,{' '}
                <span className="font-semibold text-primary italic font-headline">
                  {contributorName || '___'}
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* ── Message Editor ── */}
        <div className="bg-surface-container-lowest rounded-[2rem] p-1 shadow-[0_20px_40px_rgba(113,88,91,0.06)]">
          <div className="bg-surface-container-low rounded-[calc(2rem-4px)] p-6 space-y-4">

            {/* Toolbar */}
            <div className="flex items-center gap-1">
              {[
                { icon: 'format_bold', label: 'Bold' },
                { icon: 'format_italic', label: 'Italic' },
                { icon: 'format_list_bulleted', label: 'List' },
              ].map((t) => (
                <button
                  key={t.icon}
                  aria-label={t.label}
                  className="w-9 h-9 flex items-center justify-center rounded-lg text-outline hover:text-primary hover:bg-surface-container transition-colors border-none cursor-pointer bg-transparent"
                >
                  <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>{t.icon}</span>
                </button>
              ))}
              <div className="w-px h-5 bg-outline-variant/40 mx-1" />
              <button
                aria-label="Emoji"
                className="w-9 h-9 flex items-center justify-center rounded-lg text-outline hover:text-primary hover:bg-surface-container transition-colors border-none cursor-pointer bg-transparent"
              >
                <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>sentiment_satisfied</span>
              </button>
            </div>

            {/* Textarea */}
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value.slice(0, MAX_CHARS))}
              placeholder="Write something warm and memorable…"
              rows={5}
              className="w-full bg-transparent text-sm text-primary resize-none outline-none border-none focus:ring-0 min-h-[160px] placeholder:text-outline-variant"
              style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
            />

            {/* char count */}
            <div className="text-right">
              <span className="text-[10px] text-outline-variant">{message.length}/{MAX_CHARS}</span>
            </div>

            {/* divider + signature field */}
            <div className="border-t border-outline-variant/20 pt-4 space-y-1.5">
              <label className="text-[10px] font-bold uppercase tracking-widest text-outline block">Signed By</label>
              <input
                type="text"
                value={contributorName}
                onChange={(e) => setContributorName(e.target.value)}
                placeholder="Your name"
                className="w-full bg-transparent text-sm text-primary outline-none border-none focus:ring-0 placeholder:text-outline-variant"
              />
            </div>
          </div>
        </div>

        {/* ── Collaborative presence ── */}
        {activeUsers.length > 0 && (
          <div className="bg-tertiary-container/30 rounded-[1.5rem] p-4 flex items-center gap-3">
            {/* stacked avatars */}
            <div className="flex -space-x-2">
              {activeUsers.slice(0, 4).map((u, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full bg-tertiary-container border-2 border-surface flex items-center justify-center text-xs font-bold text-on-tertiary-container shrink-0"
                >
                  {String(u).charAt(0)?.toUpperCase() ?? '?'}
                </div>
              ))}
            </div>
            <p className="text-xs text-on-surface-variant">
              <span className="font-semibold text-primary">{activeUsers.length} {activeUsers.length === 1 ? 'person' : 'people'}</span> {activeUsers.length === 1 ? 'is' : 'are'} signing right now
            </p>
          </div>
        )}

        {/* ── Media upload grid ── */}
        <div className="grid grid-cols-2 gap-3">
          {[
            { icon: 'add_a_photo', label: 'Photo / GIF', action: () => handleFileSelect('photo') },
            { icon: 'sticky_note_2', label: 'Sticker', action: () => {} },
          ].map((item) => (
            <button
              key={item.label}
              onClick={item.action}
              className="flex flex-col items-center gap-2 py-5 rounded-[1.5rem] bg-surface-container-low
                hover:bg-primary-container/30 transition-colors border-none cursor-pointer"
            >
              <span className="material-symbols-outlined text-outline" style={{ fontSize: '24px' }}>{item.icon}</span>
              <span className="text-xs font-medium text-on-surface-variant">{item.label}</span>
            </button>
          ))}
        </div>

        {/* Uploaded media preview */}
        {mediaPreviewUrl && (
          <div className="relative">
            <img src={mediaPreviewUrl} alt="Preview" className="w-full rounded-[1.25rem] max-h-48 object-cover" />
            <button
              onClick={() => { setMediaFile(null); setMediaPreviewUrl('') }}
              className="absolute top-2 right-2 w-7 h-7 bg-primary text-on-primary rounded-full flex items-center justify-center text-sm border-none cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm">close</span>
            </button>
          </div>
        )}

        {/* ── Emoji reactions row ── */}
        <div className="bg-surface-container-low rounded-full px-4 py-2 flex items-center justify-between">
          {EMOJIS.map((emoji) => (
            <button
              key={emoji}
              onClick={() => toggleEmoji(emoji)}
              className={[
                'w-10 h-10 flex items-center justify-center rounded-full text-xl transition-all border-none cursor-pointer',
                selectedEmojis[emoji]
                  ? 'bg-primary-container scale-110'
                  : 'bg-transparent hover:bg-surface-container',
              ].join(' ')}
            >
              {emoji}
            </button>
          ))}
          <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container transition-colors border-none cursor-pointer bg-transparent">
            <span className="material-symbols-outlined text-outline" style={{ fontSize: '20px' }}>add</span>
          </button>
        </div>

        {/* ── CTA ── */}
        <div className="space-y-3">
          <button
            onClick={handleSubmit}
            disabled={!contributorName || !message || submitMessage.isPending}
            className="w-full py-5 rounded-full text-sm font-bold text-on-primary flex items-center justify-center gap-2
              bg-gradient-to-r from-primary to-primary/80 shadow-[0_8px_32px_rgba(113,88,91,0.3)]
              hover:shadow-[0_12px_40px_rgba(113,88,91,0.4)] hover:scale-[1.01] active:scale-[0.99]
              transition-all duration-200 border-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
          >
            <span className="material-symbols-outlined" style={{ fontSize: '18px', fontVariationSettings: "'FILL' 1" }}>favorite</span>
            {submitMessage.isPending ? 'Signing…' : 'Add to Card'}
          </button>
          <p className="text-xs text-outline/70 text-center">Your message will be visible to all collaborators</p>
        </div>

        {/* Live contributions preview (from other contributors) */}
        {liveContributions.length > 0 && (
          <div className="space-y-2">
            <p className="text-[10px] uppercase tracking-widest text-outline font-semibold">Other Messages</p>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {liveContributions.map((c) => (
                <div key={c.id} className="min-w-[160px] bg-surface rounded-[1rem] p-4 shrink-0 shadow-sm">
                  <p className="text-xs font-semibold text-primary mb-1">{c.contributor_name}</p>
                  <p className="text-xs text-on-surface-variant line-clamp-3">{c.message}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ── Bottom nav ── */}
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-[430px] bg-[#fbf9f5]/90 backdrop-blur-xl flex justify-around items-center py-3
        shadow-[0_-8px_24px_rgba(113,88,91,0.06)] rounded-t-[1.5rem] z-50">
        {[
          { icon: 'home', label: 'Home', active: false },
          { icon: 'add_circle', label: 'Create', active: true },
          { icon: 'edit_note', label: 'Drafts', active: false },
          { icon: 'account_circle', label: 'Account', active: false },
        ].map((item) => (
          <button
            key={item.label}
            className={[
              'flex flex-col items-center gap-1 px-3 py-1.5 rounded-[1rem] transition-all duration-200 border-none cursor-pointer',
              item.active ? 'bg-primary-container text-primary' : 'bg-transparent text-outline',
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
