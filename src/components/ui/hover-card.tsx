'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface HoverCardProps {
  children: ReactNode
  className?: string
  disabled?: boolean
}

export function HoverCard({ children, className, disabled = false }: HoverCardProps) {
  if (disabled) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      whileHover={{ 
        y: -4,
        scale: 1.02,
        transition: { duration: 0.2 }
      }}
      whileTap={{ scale: 0.98 }}
      style={{
        transformOrigin: 'center bottom'
      }}
      className={className}
    >
      <motion.div
        whileHover={{
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)',
          transition: { duration: 0.2 }
        }}
        className="w-full h-full"
      >
        {children}
      </motion.div>
    </motion.div>
  )
}