import { motion } from 'framer-motion'
import React from 'react'

interface GradientButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode
  fullWidth?: boolean
}

export default function GradientButton({ children, fullWidth, style, ...props }: GradientButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      style={{
        background: 'linear-gradient(135deg, var(--primary), var(--primary-container))',
        color: 'var(--on-primary)',
        border: 'none',
        borderRadius: 'var(--radius-pill)',
        padding: '0.75rem 2rem',
        fontSize: '0.9375rem',
        fontWeight: 600,
        cursor: 'pointer',
        width: fullWidth ? '100%' : undefined,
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
