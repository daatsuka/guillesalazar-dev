import React from 'react'
import { cn } from '@/lib/utils'

interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode
}

export function Tag({ className, children, ...props }: TagProps) {
  return (
    <span className={cn('tag', className)} {...props}>
      {children}
    </span>
  )
}
