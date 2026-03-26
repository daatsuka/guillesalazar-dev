'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { MagnifyingGlassIcon, Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import { Button } from '@/components/ui/button'
import { useSearch } from '@/hooks/use-search'
import { SearchModal } from '@/components/search/search-modal'

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const { isSearchOpen, openSearch, closeSearch } = useSearch()

  return (
    <nav 
      className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-xl font-bold text-accent">GS</h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a
                href="/projects"
                className="nav-link text-text-muted hover:text-text-primary transition-colors"
              >
                Projects
              </a>
              <a
                href="/blog"
                className="nav-link text-text-muted hover:text-text-primary transition-colors"
              >
                Blog
              </a>
              <a
                href="#about"
                className="nav-link text-text-muted hover:text-text-primary transition-colors"
              >
                About
              </a>
              <a
                href="#contact"
                className="nav-link text-text-muted hover:text-text-primary transition-colors"
              >
                Contact
              </a>
            </div>
          </div>

          {/* Search & CTA */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={openSearch}
              className="p-2 text-text-muted hover:text-text-primary transition-colors border border-border rounded-lg hover:bg-border/50"
              title="Search (Cmd+K)"
            >
              <MagnifyingGlassIcon className="h-4 w-4" />
            </button>
            <Button variant="primary">Hire Me</Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-text-muted hover:text-text-primary hover:bg-surface transition-colors"
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label="Toggle mobile menu"
            >
              <span className="sr-only">Open main menu</span>
              {!isOpen ? (
                <svg
                  className="block h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              ) : (
                <svg
                  className="block h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu with animation */}
      <motion.div
        initial={false}
        animate={isOpen ? 'open' : 'closed'}
        variants={{
          open: {
            opacity: 1,
            height: 'auto',
            transition: { duration: 0.3, ease: 'easeInOut' }
          },
          closed: {
            opacity: 0,
            height: 0,
            transition: { duration: 0.3, ease: 'easeInOut' }
          }
        }}
        className="md:hidden overflow-hidden"
      >
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-background border-t border-border">
          <a
            href="/projects"
            className="block px-3 py-2 text-text-muted hover:text-text-primary transition-colors"
            onClick={() => setIsOpen(false)}
          >
            Projects
          </a>
          <a
            href="/blog"
            className="block px-3 py-2 text-text-muted hover:text-text-primary transition-colors"
            onClick={() => setIsOpen(false)}
          >
            Blog
          </a>
          <a
            href="#about"
            className="block px-3 py-2 text-text-muted hover:text-text-primary transition-colors"
            onClick={() => setIsOpen(false)}
          >
            About
          </a>
          <a
            href="#contact"
            className="block px-3 py-2 text-text-muted hover:text-text-primary transition-colors"
            onClick={() => setIsOpen(false)}
          >
            Contact
          </a>
          <button
            onClick={() => {
              setIsOpen(false)
              openSearch()
            }}
            className="block w-full px-3 py-2 text-text-muted hover:text-text-primary transition-colors text-left"
          >
            <MagnifyingGlassIcon className="h-4 w-4 inline mr-2" />
            Search
          </button>
          <div className="px-3 pt-2">
            <Button variant="primary" className="w-full">
              Hire Me
            </Button>
          </div>
        </div>
      </motion.div>
      
      {/* Search Modal */}
      <SearchModal isOpen={isSearchOpen} onClose={closeSearch} />
    </nav>
  )
}