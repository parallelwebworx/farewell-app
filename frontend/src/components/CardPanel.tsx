import { motion } from 'framer-motion'
import { Contribution } from '../api/cards'

interface CardPanelProps {
  contribution: Contribution
  onApprove?: (id: string, approved: boolean) => void
  showModeration?: boolean
}

export default function CardPanel({ contribution, onApprove, showModeration }: CardPanelProps) {
  return (
    <motion.div
      whileHover={{ boxShadow: 'var(--shadow-ambient)', y: -2 }}
      transition={{ duration: 0.3 }}
      style={{
        background: 'var(--surface)',
        borderRadius: 'var(--radius-base)',
        padding: '1.25rem',
        transition: 'all var(--transition)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
        <span style={{ fontWeight: 600, color: 'var(--primary)', fontSize: '0.9375rem' }}>
          {contribution.contributor_name}
        </span>
        {showModeration && onApprove && (
          <button
            onClick={() => onApprove(contribution.id, !contribution.is_approved)}
            aria-label={contribution.is_approved ? 'Hide contribution' : 'Approve contribution'}
            style={{
              background: contribution.is_approved ? 'var(--tertiary-container)' : 'var(--surface-container-highest)',
              border: 'none',
              borderRadius: 'var(--radius-pill)',
              padding: '0.25rem 0.75rem',
              fontSize: '0.6875rem',
              cursor: 'pointer',
              color: 'var(--primary)',
              fontFamily: 'Plus Jakarta Sans, sans-serif',
              textTransform: 'uppercase',
              letterSpacing: '0.05rem',
              fontWeight: 600,
              transition: 'all var(--transition)',
            }}
          >
            {contribution.is_approved ? 'Approved' : 'Hidden'}
          </button>
        )}
      </div>

      {contribution.message && (
        <p className="body-md" style={{ color: 'var(--primary)', margin: '0 0 0.75rem' }}>
          {contribution.message}
        </p>
      )}

      {contribution.media_url && (
        <img
          src={contribution.media_url}
          alt="Contribution media"
          style={{ width: '100%', borderRadius: 'calc(var(--radius-base) * 0.75)', maxHeight: '200px', objectFit: 'cover' }}
        />
      )}

      {Object.keys(contribution.emoji_reactions).length > 0 && (
        <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem', flexWrap: 'wrap' }}>
          {Object.entries(contribution.emoji_reactions).map(([emoji, count]) => (
            <span
              key={emoji}
              style={{
                background: 'var(--secondary-container)',
                borderRadius: 'var(--radius-pill)',
                padding: '0.2rem 0.6rem',
                fontSize: '0.75rem',
                color: 'var(--primary)',
              }}
            >
              {emoji} {count}
            </span>
          ))}
        </div>
      )}
    </motion.div>
  )
}
