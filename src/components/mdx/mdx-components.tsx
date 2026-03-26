'use client'

import { MDXComponents } from 'mdx/types'

export const mdxComponents: MDXComponents = {
  h1: ({ children }) => (
    <h1 className="text-3xl font-bold mt-8 mb-4 text-text-primary">{children}</h1>
  ),
  h2: ({ children }) => (
    <h2 className="text-2xl font-semibold mt-6 mb-3 text-text-primary">{children}</h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-xl font-medium mt-4 mb-2 text-text-primary">{children}</h3>
  ),
  p: ({ children }) => (
    <p className="text-text-muted leading-relaxed mb-4">{children}</p>
  ),
  pre: ({ children }) => (
    <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto mb-4">
      {children}
    </pre>
  ),
  code: ({ children, className }) => {
    if (className) {
      return (
        <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto">
          <code className={`${className} text-sm`}>{children}</code>
        </pre>
      )
    }
    return (
      <code className="bg-surface px-2 py-1 rounded text-sm text-accent font-mono">
        {children}
      </code>
    )
  },
  blockquote: ({ children }) => (
    <blockquote className="border-l-4 border-accent pl-6 py-4 bg-surface rounded-r-lg my-6 italic">
      {children}
    </blockquote>
  ),
  ul: ({ children }) => (
    <ul className="list-disc list-inside mb-4 text-text-muted space-y-1">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="list-decimal list-inside mb-4 text-text-muted space-y-1">{children}</ol>
  ),
  li: ({ children }) => <li className="ml-4">{children}</li>,
  a: ({ children, href }) => (
    <a
      href={href}
      className="text-accent hover:text-accent-hover underline transition-colors"
      target={href?.startsWith('http') ? '_blank' : undefined}
      rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
    >
      {children}
    </a>
  ),
}