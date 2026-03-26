'use client'

import { useState, useEffect } from 'react'

declare global {
  interface Window {
    pagefind?: any
  }
}

export function useSearch() {
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setIsSearchOpen(true)
      }
    }

    const loadPagefind = async () => {
      if (typeof window !== 'undefined' && !window.pagefind) {
        try {
          // @ts-ignore - Dynamic import for Pagefind
          const pagefind = await import(/* webpackIgnore: true */ '/pagefind/pagefind.js')
          window.pagefind = pagefind
          await window.pagefind.options({ basePath: '/pagefind/' })
        } catch (error) {
          console.warn('Pagefind not available:', error)
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    
    // Only load Pagefind in production
    if (process.env.NODE_ENV === 'production') {
      loadPagefind()
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  return {
    isSearchOpen,
    openSearch: () => setIsSearchOpen(true),
    closeSearch: () => setIsSearchOpen(false),
  }
}
