import React from 'react'
import { cn } from '@/lib/utils'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
  asChild?: boolean
}

const buttonVariants = {
  variant: {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    ghost: 'btn-ghost',
  },
  size: {
    sm: 'h-8 px-3 text-xs',
    md: 'h-9 px-4 py-2',
    lg: 'h-10 px-8 text-base',
  },
}

export function Button({ 
  className, 
  variant = 'primary', 
  size = 'md', 
  asChild = false,
  children, 
  ...props 
}: ButtonProps) {
  const buttonClass = cn(
    'btn',
    buttonVariants.variant[variant],
    buttonVariants.size[size],
    className
  )

  if (asChild) {
    return (
      <span className={buttonClass}>
        {children}
      </span>
    )
  }
  
  return (
    <button className={buttonClass} {...props}>
      {children}
    </button>
  )
}