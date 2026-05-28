import { motion } from 'framer-motion'

interface EmojiChipProps {
  emoji: string
  label: string
  selected: boolean
  count?: number
  onClick: () => void
}

export default function EmojiChip({ emoji, label, selected, count, onClick }: EmojiChipProps) {
  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      transition={{ duration: 0.3 }}
      onClick={onClick}
      aria-label={`${label} reaction${count ? ` (${count})` : ''}`}
      aria-pressed={selected}
      style={{
        background: selected ? 'var(--secondary-container)' : 'var(--surface-container-highest)',
        border: selected ? '1px solid rgba(113,88,91,0.15)' : 'none',
        borderRadius: 'var(--radius-pill)',
        padding: '0.4rem 0.875rem',
        fontSize: '1rem',
        cursor: 'pointer',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.375rem',
        transition: 'all var(--transition)',
        whiteSpace: 'nowrap',
      }}
    >
      <span>{emoji}</span>
      {count !== undefined && count > 0 && (
        <span className="label-sm" style={{ color: 'var(--primary)' }}>{count}</span>
      )}
    </motion.button>
  )
}
