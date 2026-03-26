'use client'

import { useState, useEffect } from 'react'

export function useSearch() {
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Cmd+K (Mac) or Ctrl+K (Windows/Linux)
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setIsSearchOpen(true)
      }
    }

    // Load Pagefind script dynamically
    const loadPagefind = async () => {
      if (typeof window !== 'undefined' && !window.pagefind) {
        try {
          // @ts-ignore
          window.pagefind = await import('/pagefind/pagefind.js')
          // @ts-ignore
          await window.pagefind.options({
            basePath: '/pagefind/',
          })
        } catch (error) {
          console.warn('Pagefind not available:', error)
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    loadPagefind()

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