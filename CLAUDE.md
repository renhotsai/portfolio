# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is Jeremy's personal portfolio website built with Next.js 16, React 19, TypeScript, and Tailwind CSS. The project uses the new Next.js App Router and follows modern React patterns with animations powered by Framer Motion.

## Development Commands

```bash
# Start development server with Turbopack
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run ESLint
npm run lint
```

The development server runs on http://localhost:3000 and uses Turbopack for faster builds.

## Architecture

### Project Structure
- **App Router**: Uses Next.js 13+ App Router pattern (`src/app/`)
- **Component Organization**: Reusable components in `src/components/`, UI primitives in `src/components/ui/`
- **Styling**: Tailwind CSS v4 with CSS variables and shadcn/ui components
- **Animations**: Framer Motion with custom `MotionWrap` component for consistent animations

### Key Technologies
- **Next.js 16** with App Router and Turbopack
- **React 19** with TypeScript
- **Tailwind CSS v4** with new inline theme configuration
- **shadcn/ui** components (configured in `components.json`)
- **Framer Motion** for animations
- **Lucide React** for icons

### Component Architecture

#### Core Components
- **`Navbar`**: Sticky header with navigation links (mobile menu via `MobileSidebar`)
- **`ProjectCard`**: Reusable card component for displaying projects with optional GitHub/live demo links
- **`MotionWrap`**: Custom wrapper for Framer Motion animations with consistent entrance effects
- **UI Components**: Located in `src/components/ui/` following shadcn/ui patterns

#### Pages Structure
- **Home** (`/`): Landing page with hero section and CTA buttons
- **Projects** (`/projects`): Grid of projects from `src/data/projects.ts`, with `[projectId]` detail pages
- **About** (`/about`): About hero plus experience, education, skills, certificates and pipeline sub-pages
- **Contact** (`/contact`): Contact form posting to `/api/contact` (Resend)
- **AI Lab** (`/ai`): Showcase of Claude artifacts

### Styling System

The project uses Tailwind CSS v4 with:
- **CSS Variables**: Extensive use of CSS custom properties for theming
- **Dark Mode**: Full dark mode support with `.dark` class variant
- **shadcn/ui Integration**: Pre-configured component system with proper aliases
- **Custom Theme**: Inline theme configuration in `globals.css` using OKLCH color space
- **Animation Library**: `tw-animate-css` for additional animations

### TypeScript Configuration

- **Path Aliases**: `@/*` maps to `./src/*` for clean imports
- **Strict Mode**: Full TypeScript strict mode enabled
- **Next.js Plugin**: Configured for optimal Next.js development

## Development Guidelines

### Component Patterns
- Use the `MotionWrap` component for consistent animations with staggered delays
- Follow shadcn/ui patterns for new UI components
- Implement proper TypeScript interfaces for component props
- Use `cn()` utility from `@/lib/utils` for conditional class names

### Styling Conventions
- Leverage CSS variables for theming (defined in `globals.css`)
- Use Tailwind utility classes with the configured aliases
- Follow the established color system using OKLCH color space
- Maintain responsive design patterns (`md:`, `lg:` breakpoints)

### Animation Patterns
- Use `MotionWrap` with appropriate delays for staggered animations
- Implement `whileInView` for viewport-triggered animations
- Maintain consistent animation timing and easing

### File Organization
- New components go in `src/components/`
- UI primitives follow shadcn/ui patterns in `src/components/ui/`
- Pages use App Router structure in `src/app/`
- Utility functions in `src/lib/`

## Working rules
- Open work lives in GitHub issues; don't leave TODO comments in code.
- When a PR changes behavior mentioned in CLAUDE.md or README, update them in the same PR.
- Tests: `npm test` (Vitest). Backend logging goes through `src/lib/logger.ts` (one JSON line per entry; never log secrets or personal data).
## Code review（PR 前審查）

開 PR 或 merge 前，依照 `pr-review-gate` skill：用乾淨 context（subagent 或另一個 session，不是寫 code 的同一段對話）跑 `/code-review`，只處理正確性 bug 與安全性問題，不管風格；有發現就修完再審，直到沒有剩下問題。

- 審查通過後由 Claude 自己 merge，並回報 Jeremy：PR 連結、抓到並修掉了什麼。

## Issue worker（自動清 issue）

排程跑 issue 時，完整照 `docs/ISSUE_WORKER.md`（時段、每輪上限、測試、衍生 issue、needs-grill、proposal 規則都在裡面）。
