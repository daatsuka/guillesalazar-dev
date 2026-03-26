export interface Project {
  slug: string
  name: string
  description: string
  fullDescription: string
  tech: string[]
  status: 'Live' | 'In Development' | 'Case Study'
  links: {
    github?: string
    demo?: string
    caseStudy?: string
  }
  highlights: string[]
  challenges: string[]
  solutions: string[]
  results: {
    metric: string
    value: string
  }[]
}

export const projects: Project[] = [
  {
    slug: 'prediction-market-bot',
    name: 'Prediction Market Bot',
    description: 'AI-powered trading bot for decentralized prediction markets with automated arbitrage detection.',
    fullDescription: 'A sophisticated trading system that uses machine learning to identify arbitrage opportunities across multiple prediction market platforms. The bot analyzes market inefficiencies, executes trades automatically, and manages risk through advanced portfolio management techniques.',
    tech: ['Python', 'AI/ML', 'WebSocket APIs', 'PostgreSQL', 'Docker'],
    status: 'Live',
    links: {
      github: 'https://github.com/guillesalazar/prediction-market-bot',
      demo: 'https://markets-demo.guillesalazar.dev'
    },
    highlights: [
      'Real-time market analysis across 5+ prediction market platforms',
      'Machine learning models for price prediction and arbitrage detection',
      'Automated risk management with position sizing algorithms',
      'WebSocket-based real-time data processing',
      'Comprehensive backtesting framework'
    ],
    challenges: [
      'Managing latency in fast-moving prediction markets',
      'Handling different API rate limits across platforms',
      'Implementing robust error handling for network failures',
      'Optimizing ML models for real-time inference'
    ],
    solutions: [
      'Built custom connection pooling and failover mechanisms',
      'Implemented adaptive rate limiting with exponential backoff',
      'Created comprehensive monitoring and alerting system',
      'Optimized models using quantization and caching strategies'
    ],
    results: [
      { metric: 'Accuracy', value: '87%' },
      { metric: 'Daily Volume', value: '$50K+' },
      { metric: 'Uptime', value: '99.9%' },
      { metric: 'ROI', value: '180%' }
    ]
  },
  {
    slug: 'github-actions-orchestrator',
    name: 'GitHub Actions Orchestrator',
    description: 'Intelligent webhook routing system for coordinating complex CI/CD workflows across repositories.',
    fullDescription: 'A centralized orchestration platform that manages GitHub webhook events and coordinates complex multi-repository workflows. Features intelligent routing, dependency management, and automated rollback capabilities.',
    tech: ['TypeScript', 'Node.js', 'GitHub API', 'Redis', 'PostgreSQL'],
    status: 'Live',
    links: {
      github: 'https://github.com/guillesalazar/github-orchestrator',
      demo: 'https://ci-dashboard.guillesalazar.dev'
    },
    highlights: [
      'Processes 1000+ webhook events daily',
      'Intelligent workflow dependency resolution',
      'Automated rollback on deployment failures',
      'Real-time status dashboard with live updates',
      'Custom notification system for team alerts'
    ],
    challenges: [
      'Handling GitHub webhook delivery inconsistencies',
      'Managing complex workflow dependencies',
      'Ensuring atomic operations across multiple repositories',
      'Scaling to handle high webhook volumes'
    ],
    solutions: [
      'Implemented event deduplication and retry mechanisms',
      'Built dependency graph resolution engine',
      'Created distributed locking for atomic operations',
      'Designed event-driven architecture with message queues'
    ],
    results: [
      { metric: 'Events Processed', value: '1M+' },
      { metric: 'Latency', value: '<200ms' },
      { metric: 'Success Rate', value: '99.8%' },
      { metric: 'Teams Using', value: '15+' }
    ]
  },
  {
    slug: 'ai-dev-workflow',
    name: 'AI Development Workflow',
    description: 'Autonomous development system combining AI agents with formal verification for smart contracts.',
    fullDescription: 'A comprehensive AI-powered development environment that automates the entire smart contract lifecycle from code generation to deployment. Uses custom GPT-4 agents, formal verification tools, and automated testing frameworks.',
    tech: ['GPT-4', 'Python', 'Solidity', 'Hardhat', 'GitHub Actions'],
    status: 'Case Study',
    links: {
      caseStudy: '/case-study/ai-dev-workflow'
    },
    highlights: [
      'Autonomous smart contract generation with 95% accuracy',
      'Integrated formal verification and security analysis',
      'Zero-touch deployment pipeline with safety checks',
      'Custom prompt engineering for DeFi patterns',
      'Automated test suite generation and execution'
    ],
    challenges: [
      'Ensuring AI-generated code meets security standards',
      'Handling edge cases in smart contract logic',
      'Maintaining consistency across generated contracts',
      'Integrating multiple verification tools'
    ],
    solutions: [
      'Built multi-layer validation with formal verification',
      'Created extensive training data from audited contracts',
      'Implemented consistency checking across generations',
      'Designed modular pipeline with tool integration'
    ],
    results: [
      { metric: 'Development Speed', value: '75% faster' },
      { metric: 'Security Issues', value: '0 incidents' },
      { metric: 'Contracts Deployed', value: '15+' },
      { metric: 'Test Coverage', value: '100%' }
    ]
  },
  {
    slug: 'portfolio-website',
    name: 'Portfolio Website',
    description: 'This responsive portfolio site built with Next.js, enhanced by AI agents for development and content.',
    fullDescription: 'A modern portfolio website showcasing projects and technical expertise. Built using Next.js 14, TypeScript, and Tailwind CSS with a custom design system. Development process enhanced by AI agents for code generation and optimization.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'AI Agents'],
    status: 'Live',
    links: {
      github: 'https://github.com/Bot-Fleet/guillesalazar-dev',
      demo: 'https://guillesalazar.dev'
    },
    highlights: [
      'Custom dark mode design system with reusable components',
      'Responsive design optimized for all device sizes',
      'SEO-optimized with structured data and meta tags',
      'Smooth animations using Framer Motion',
      'AI-assisted development and content generation'
    ],
    challenges: [
      'Creating a distinctive design that avoids generic AI aesthetics',
      'Optimizing performance while maintaining rich interactions',
      'Implementing comprehensive SEO strategy',
      'Balancing AI assistance with custom development'
    ],
    solutions: [
      'Developed custom design tokens and component system',
      'Implemented lazy loading and code splitting strategies',
      'Added JSON-LD structured data and optimized meta tags',
      'Created workflow combining AI efficiency with manual refinement'
    ],
    results: [
      { metric: 'Performance Score', value: '95+' },
      { metric: 'SEO Score', value: '100' },
      { metric: 'Accessibility', value: 'AA' },
      { metric: 'Development Time', value: '50% faster' }
    ]
  }
]