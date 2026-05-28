import { motion } from 'framer-motion'

interface PresenceBadgeProps {
  users: string[]
  count?: number
}

export default function PresenceBadge({ users, count }: PresenceBadgeProps) {
  const displayCount = count ?? users.length
  if (displayCount === 0) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.5rem',
        background: 'var(--tertiary-container)',
        borderRadius: 'var(--radius-pill)',
        padding: '0.4rem 1rem',
      }}
      aria-label={`${displayCount} people signed this card`}
    >
      <div style={{ display: 'flex', gap: '-4px' }}>
        {users.slice(0, 3).map((name, i) => (
          <div
            key={i}
            title={name}
            style={{
              width: '1.5rem',
              height: '1.5rem',
              borderRadius: '50%',
              background: 'var(--primary)',
              color: 'var(--on-primary)',
              fontSize: '0.6rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
              marginLeft: i > 0 ? '-4px' : 0,
              border: '1.5px solid var(--tertiary-container)',
            }}
          >
            {name[0]?.toUpperCase()}
          </div>
        ))}
      </div>
      <span className="label-sm" style={{ color: 'var(--tertiary)' }}>
        {displayCount} {displayCount === 1 ? 'person' : 'people'} signed this card
      </span>
    </motion.div>
  )
}
