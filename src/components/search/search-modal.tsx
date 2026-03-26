'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline'

interface SearchResult {
  url: string
  title: string
  excerpt: string
  tags?: string[]
}

interface SearchModalProps {
  isOpen: boolean
  onClose: () => void
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [loading, setLoading] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  // Initialize Pagefind when modal opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  // Handle search
  useEffect(() => {
    const performSearch = async () => {
      if (!query.trim()) {
        setResults([])
        return
      }

      setLoading(true)
      try {
        // @ts-ignore - Pagefind is loaded dynamically
        if (typeof window !== 'undefined' && window.pagefind) {
          // @ts-ignore
          const search = await window.pagefind.search(query)
          const searchResults: SearchResult[] = await Promise.all(
            search.results.slice(0, 8).map(async (result: any) => {
              const data = await result.data()
              return {
                url: data.url,
                title: data.meta?.title || data.title || 'Untitled',
                excerpt: data.excerpt || '',
                tags: data.meta?.tags || [],
              }
            })
          )
          setResults(searchResults)
        } else {
          // Fallback mock search for development
          setResults([
            {
              url: '/blog/ai-powered-development-workflow',
              title: 'How I Automated an Entire Dev Cycle with 2 AI Agents',
              excerpt: 'Building a complete AI-driven development workflow that turns GitHub issues into deployed features...',
              tags: ['AI', 'Dev Workflow', 'Automation']
            }
          ])
        }
      } catch (error) {
        console.error('Search error:', error)
        setResults([])
      }
      setLoading(false)
    }

    const debounce = setTimeout(performSearch, 300)
    return () => clearTimeout(debounce)
  }, [query])

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return

      switch (e.key) {
        case 'Escape':
          onClose()
          break
        case 'ArrowDown':
          e.preventDefault()
          setSelectedIndex(prev => Math.min(prev + 1, results.length - 1))
          break
        case 'ArrowUp':
          e.preventDefault()
          setSelectedIndex(prev => Math.max(prev - 1, 0))
          break
        case 'Enter':
          e.preventDefault()
          if (results[selectedIndex]) {
            window.location.href = results[selectedIndex].url
          }
          break
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, results, selectedIndex, onClose])

  // Reset selected index when results change
  useEffect(() => {
    setSelectedIndex(0)
  }, [results])

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: -20 }}
          className="max-w-2xl mx-auto mt-32 bg-surface border border-border rounded-lg shadow-xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Search Input */}
          <div className="flex items-center px-4 py-3 border-b border-border">
            <MagnifyingGlassIcon className="h-5 w-5 text-text-muted mr-3" />
            <input
              ref={inputRef}
              type="text"
              placeholder="Search blog posts..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 bg-transparent text-text-primary placeholder-text-muted focus:outline-none"
            />
            <kbd className="hidden sm:block px-2 py-1 text-xs text-text-muted bg-background border border-border rounded">
              ESC
            </kbd>
          </div>

          {/* Search Results */}
          <div className="max-h-96 overflow-y-auto">
            {loading && (
              <div className="p-4 text-center text-text-muted">
                Searching...
              </div>
            )}

            {!loading && query && results.length === 0 && (
              <div className="p-4 text-center text-text-muted">
                No results found for                 No results found for "{query}"quot;{query}                No results found for "{query}"quot;
              </div>
            )}

            {!loading && results.length > 0 && (
              <div className="py-2">
                {results.map((result, index) => (
                  <a
                    key={result.url}
                    href={result.url}
                    className={`block px-4 py-3 transition-colors ${
                      index === selectedIndex
                        ? 'bg-accent/10 border-r-2 border-accent'
                        : 'hover:bg-border/50'
                    }`}
                  >
                    <h3 className="font-medium text-text-primary mb-1 line-clamp-1">
                      {result.title}
                    </h3>
                    <p className="text-sm text-text-muted line-clamp-2 mb-2">
                      {result.excerpt}
                    </p>
                    {result.tags && result.tags.length > 0 && (
                      <div className="flex gap-1">
                        {result.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="inline-block px-2 py-1 text-xs bg-accent/20 text-accent rounded"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </a>
                ))}
              </div>
            )}

            {!query && (
              <div className="p-4 text-center text-text-muted">
                <p>Start typing to search blog posts...</p>
                <p className="text-xs mt-2">
                  Use ↑↓ to navigate • Enter to select • ESC to close
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}