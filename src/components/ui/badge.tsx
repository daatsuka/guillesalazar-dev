import React from 'react'
import { cn } from '@/lib/utils'

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'accent'
  children: React.ReactNode
}

const badgeVariants = {
  default: 'badge-default',
  accent: 'badge-accent',
}

export function Badge({
  className,
  variant = 'default',
  children,
  ...props
}: BadgeProps) {
  return (
    <div className={cn('badge', badgeVariants[variant], className)} {...props}>
      {children}
    </div>
  )
}
