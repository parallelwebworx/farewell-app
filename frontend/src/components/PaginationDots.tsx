interface PaginationDotsProps {
  total: number
  current: number
  onSelect?: (index: number) => void
}

export default function PaginationDots({ total, current, onSelect }: PaginationDotsProps) {
  return (
    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }} role="tablist" aria-label="Card pages">
      {Array.from({ length: total }).map((_, i) => (
        <button
          key={i}
          role="tab"
          aria-selected={i === current}
          aria-label={`Page ${i + 1}`}
          onClick={() => onSelect?.(i)}
          style={{
            background: i === current ? 'var(--primary)' : 'var(--surface-container-highest)',
            border: 'none',
            borderRadius: 'var(--radius-pill)',
            width: i === current ? '1.5rem' : '0.5rem',
            height: '0.5rem',
            cursor: 'pointer',
            padding: 0,
            transition: 'all var(--transition)',
          }}
        />
      ))}
    </div>
  )
}
