---
title: "Test Blog Post with MDX"
description: "A test post to verify MDX rendering and syntax highlighting works correctly"
publishedAt: "2026-03-26"
tags: ["AI", "Dev Workflow", "Testing"]
author:
  name: "Guillermo Salazar"
---

# Test MDX Rendering

This is a test post to verify that our MDX rendering and syntax highlighting is working correctly.

## Code Examples

Here's a JavaScript example:

```javascript
function createAIAgent(name, role) {
  return {
    name,
    role,
    execute: async (task) => {
      console.log(`${name} (${role}) executing: ${task}`)
      return await processTask(task)
    }
  }
}

const manager = createAIAgent('AI Manager', 'coordinator')
const developer = createAIAgent('AI Developer', 'implementer')
```

And here's some TypeScript:

```typescript
interface BlogPost {
  title: string
  description: string
  publishedAt: string
  tags: string[]
  content: string
}

async function getBlogPost(slug: string): Promise<BlogPost | null> {
  const post = await fetchFromCMS(slug)
  return post ? transformPost(post) : null
}
```

## Features Tested

- **MDX rendering**: This content is written in Markdown with frontmatter
- **Syntax highlighting**: Code blocks should have proper syntax highlighting
- **Typography**: Headers, paragraphs, and lists should be styled correctly
- **Links**: [This is a test link](https://example.com)

## Lists

1. First numbered item
2. Second numbered item
3. Third numbered item

- Bullet point one
- Bullet point two
- Bullet point three

## Blockquote

> This is a blockquote to test styling. It should be visually distinct from regular paragraphs and have proper spacing and borders.

## Conclusion

If you can see this post rendered properly with syntax highlighting, then our MDX implementation is working correctly!