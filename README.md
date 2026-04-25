# Dev Motors - Creative Portfolio Blog

![App Preview](https://imgix.cosmicjs.com/0c180ef0-40a9-11f1-8d30-073df91da89f-autopilot-photo-1506905925346-21bda4d32df4-1777123022167.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A modern, responsive Next.js blog portfolio powered by [Cosmic](https://www.cosmicjs.com).

## Features

- 📝 Blog posts with featured images, content, and tags
- 👤 Author profiles with bios and avatars
- 🏷️ Category-based organization
- 🎨 Beautiful, modern design with Tailwind CSS
- ⚡ Server-side rendering with Next.js 16
- 📱 Fully responsive

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=69ecbe8a5437d81e2f179b3d&clone_repository=69ecbf625437d81e2f179b6a)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a blog with posts (including featured images, content, and tags), authors, and categories.
> 
> User instructions: A blog with posts, authors, and categories"

### Code Generation Prompt

> Build a Next.js application for a creative portfolio called "Dev Motors". The content is managed in Cosmic CMS with the following object types: authors, categories, posts. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
> 
> User instructions: A blog with posts, authors, and categories

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- Cosmic SDK

## Getting Started

### Prerequisites
- Bun installed
- A Cosmic account with the required content types

### Installation

```bash
bun install
bun run dev
```

## Cosmic SDK Examples

```typescript
// Fetch all posts with author and category
const { objects } = await cosmic.objects
  .find({ type: 'posts' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration

This app uses three object types: posts, authors, and categories with object metafields for relationships.

## Deployment Options

Deploy to Vercel or Netlify. Configure your COSMIC_BUCKET_SLUG, COSMIC_READ_KEY, and COSMIC_WRITE_KEY environment variables.

<!-- README_END -->