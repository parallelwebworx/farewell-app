import { motion } from 'framer-motion'
import React from 'react'

interface TertiaryButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode
}

export default function TertiaryButton({ children, style, ...props }: TertiaryButtonProps) {
  return (
    <motion.button
      whileHover={{ backgroundColor: 'var(--surface-variant)' }}
      transition={{ duration: 0.3 }}
      style={{
        background: 'transparent',
        color: 'var(--primary)',
        border: 'none',
        borderRadius: 'var(--radius-pill)',
        padding: '0.6rem 1.25rem',
        fontSize: '0.875rem',
        fontWeight: 600,
        cursor: 'pointer',
        fontFamily: 'Plus Jakarta Sans, sans-serif',
        transition: 'all var(--transition)',
        ...style,
      }}
      {...(props as React.ComponentProps<typeof motion.button>)}
    >
      {children}
    </motion.button>
  )
}
