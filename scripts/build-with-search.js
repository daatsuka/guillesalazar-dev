#!/usr/bin/env node

const { execSync } = require('child_process')
const fs = require('fs')
const path = require('path')

async function buildWithSearch() {
  console.log('🔨 Building Next.js app...')
  
  try {
    // Build the Next.js app
    execSync('npm run build', { stdio: 'inherit' })
    
    console.log('🔍 Building search index with Pagefind...')
    
    // Run Pagefind to build search index
    const outDir = path.join(process.cwd(), 'out')
    const pagefindBin = path.join(process.cwd(), 'node_modules/.bin/pagefind')
    
    if (fs.existsSync(outDir)) {
      execSync(`${pagefindBin} --site out --output-path out/pagefind`, { stdio: 'inherit' })
      console.log('✅ Search index built successfully!')
    } else {
      console.log('ℹ️ No static export found, search index will be built at runtime')
    }
    
  } catch (error) {
    console.error('❌ Build failed:', error.message)
    process.exit(1)
  }
}

buildWithSearch()