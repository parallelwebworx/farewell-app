import { motion } from 'framer-motion'
import React from 'react'

interface SecondaryButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode
}

export default function SecondaryButton({ children, style, ...props }: SecondaryButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.01 }}
      transition={{ duration: 0.3 }}
      style={{
        background: 'var(--secondary-container)',
        color: 'var(--primary)',
        border: 'none',
        borderRadius: 'var(--radius-pill)',
        padding: '0.6rem 1.5rem',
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
