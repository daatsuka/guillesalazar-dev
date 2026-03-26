'use client'

import { ReactNode } from 'react'
import { ChatWidget } from '@/components/chat/chat-widget'

interface RootLayoutProps {
  children: ReactNode
}

export function RootLayoutWrapper({ children }: RootLayoutProps) {
  return (
    <>
      {children}
      <ChatWidget />
    </>
  )
}