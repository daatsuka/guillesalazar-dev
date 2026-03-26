# Guillermo Salazar - Portfolio

Personal portfolio website built with modern web technologies.

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Language**: TypeScript (strict mode)
- **Linting**: ESLint + Prettier
- **Deployment**: Vercel

## 🛠️ Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint

# Format code
npm run format

# Type checking
npm run type-check
```

## 📁 Project Structure

```
src/
├── app/                 # Next.js App Router
│   ├── globals.css     # Global styles
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Home page
├── components/         # Reusable components
├── lib/               # Utility functions
└── types/             # TypeScript definitions
```

## 🌍 Environment Variables

Copy `.env.example` to `.env.local` and configure:

```bash
cp .env.example .env.local
```

## 📦 Deployment

This project is configured for automatic deployment on Vercel. Push to `main` branch to deploy.

---

Built by [Guillermo Salazar](https://guillesalazar.dev)
