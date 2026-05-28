import { motion, AnimatePresence } from 'framer-motion'
import React from 'react'

interface VellumTooltipProps {
  visible: boolean
  children: React.ReactNode
}

export default function VellumTooltip({ visible, children }: VellumTooltipProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          style={{
            background: 'rgba(228,226,222,0.8)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            borderRadius: 'var(--radius-base)',
            padding: '0.75rem 1rem',
            fontSize: '0.875rem',
            color: 'var(--primary)',
            boxShadow: 'var(--shadow-ambient)',
            zIndex: 200,
          }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
