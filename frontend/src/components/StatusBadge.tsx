interface StatusBadgeProps {
  status: 'submitted' | 'pending'
  label?: string
}

export default function StatusBadge({ status, label }: StatusBadgeProps) {
  return (
    <span
      className="label-sm"
      style={{
        background: status === 'submitted' ? 'var(--tertiary-container)' : 'var(--surface-container-highest)',
        color: status === 'submitted' ? 'var(--tertiary)' : 'var(--primary)',
        borderRadius: 'var(--radius-pill)',
        padding: '0.2rem 0.6rem',
      }}
    >
      {label ?? status}
    </span>
  )
}
