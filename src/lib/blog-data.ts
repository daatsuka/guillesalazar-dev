export interface BlogPost {
  slug: string
  title: string
  description: string
  publishedAt: string
  tags: string[]
  readTime: string
  author: {
    name: string
    avatar?: string
  }
}

// Mock blog data for now - will be replaced with Outstatic integration
export const blogPosts: BlogPost[] = [
  {
    slug: 'ai-powered-smart-contract-auditing',
    title: 'Building AI-Powered Smart Contract Auditors',
    description: 'How I built an autonomous auditing system that combines GPT-4 with formal verification tools to catch vulnerabilities before deployment.',
    publishedAt: '2024-03-20T00:00:00.000Z',
    tags: ['AI', 'Security', 'Solidity'],
    readTime: '8 min read',
    author: {
      name: 'Guillermo Salazar'
    }
  },
  {
    slug: 'defi-yield-farming-optimization',
    title: 'Gas-Optimized Yield Farming Strategies',
    description: 'Deep dive into optimizing DeFi yield farming contracts for maximum gas efficiency and MEV protection.',
    publishedAt: '2024-03-18T00:00:00.000Z',
    tags: ['DeFi', 'Solidity', 'EVM'],
    readTime: '12 min read',
    author: {
      name: 'Guillermo Salazar'
    }
  },
  {
    slug: 'automated-testing-frameworks',
    title: 'Automated Smart Contract Testing with AI',
    description: 'Building comprehensive test suites that automatically generate edge cases and security scenarios using machine learning.',
    publishedAt: '2024-03-15T00:00:00.000Z',
    tags: ['AI', 'Dev Workflow', 'Solidity'],
    readTime: '10 min read',
    author: {
      name: 'Guillermo Salazar'
    }
  },
  {
    slug: 'prediction-market-architecture',
    title: 'Scaling Prediction Markets: Architecture Lessons',
    description: 'Technical deep-dive into building high-throughput prediction market protocols with automated market makers.',
    publishedAt: '2024-03-12T00:00:00.000Z',
    tags: ['DeFi', 'Products', 'EVM'],
    readTime: '15 min read',
    author: {
      name: 'Guillermo Salazar'
    }
  },
  {
    slug: 'formal-verification-patterns',
    title: 'Formal Verification in Smart Contract Development',
    description: 'Practical guide to using symbolic execution and formal methods to prove contract correctness.',
    publishedAt: '2024-03-10T00:00:00.000Z',
    tags: ['Security', 'Solidity', 'Dev Workflow'],
    readTime: '13 min read',
    author: {
      name: 'Guillermo Salazar'
    }
  },
  {
    slug: 'mev-protection-strategies',
    title: 'MEV Protection for DeFi Protocols',
    description: 'Comprehensive strategies for protecting DeFi users from maximum extractable value attacks and sandwich bots.',
    publishedAt: '2024-03-08T00:00:00.000Z',
    tags: ['DeFi', 'Security', 'EVM'],
    readTime: '9 min read',
    author: {
      name: 'Guillermo Salazar'
    }
  }
]

export const availableTags = [
  'Solidity',
  'EVM', 
  'Security',
  'AI',
  'DeFi',
  'Dev Workflow',
  'Products'
]