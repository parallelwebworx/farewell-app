import React from 'react'

interface GhostInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
}

export default function GhostInput({ label, id, style, ...props }: GhostInputProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
      {label && (
        <label
          htmlFor={id}
          className="label-sm"
          style={{ color: 'var(--primary)', opacity: 0.7 }}
        >
          {label}
        </label>
      )}
      <input
        id={id}
        style={{
          background: 'var(--surface-container-low)',
          border: 'none',
          borderRadius: 'var(--radius-base)',
          padding: '0.75rem 1rem',
          fontSize: '0.875rem',
          color: 'var(--primary)',
          fontFamily: 'Plus Jakarta Sans, sans-serif',
          outline: 'none',
          transition: 'all var(--transition)',
          width: '100%',
          ...style,
        }}
        onFocus={(e) => {
          e.currentTarget.style.outline = '1px solid rgba(113,88,91,0.2)'
        }}
        onBlur={(e) => {
          e.currentTarget.style.outline = 'none'
        }}
        {...props}
      />
    </div>
  )
}
