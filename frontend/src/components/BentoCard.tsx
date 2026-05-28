import { motion } from 'framer-motion'
import React from 'react'

interface BentoCardProps {
  children: React.ReactNode
  large?: boolean
  style?: React.CSSProperties
}

export default function BentoCard({ children, large, style }: BentoCardProps) {
  return (
    <motion.div
      whileHover={{ boxShadow: 'var(--shadow-ambient)', y: -4 }}
      transition={{ duration: 0.3 }}
      style={{
        background: 'var(--surface)',
        borderRadius: 'var(--radius-base)',
        padding: '1.5rem',
        gridColumn: large ? 'span 2' : 'span 1',
        transition: 'all var(--transition)',
        ...style,
      }}
    >
      {children}
    </motion.div>
  )
}
