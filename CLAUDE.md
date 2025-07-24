# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a personal portfolio website built with Next.js 15, React 19, TypeScript, and Tailwind CSS v4. The project uses a clean, minimal design with dark/light theme support.

## Development Commands

- `npm run dev` - Start development server with turbopack
- `npm run build` - Build the production application
- `npm start` - Start the production server
- `npm run lint` - Run ESLint to check for code issues

## Architecture

### App Structure
- Uses Next.js App Router with TypeScript
- Components are located in `app/components/`
- Main page content is in `app/page.tsx`
- Global styles and theme definitions in `app/globals.css`

### Component Patterns
- Components are exported as named exports with arrow functions
- TypeScript props are defined inline for simple components
- All external links use the custom `Link` component with `target="_blank"` and security attributes
- Theme toggle uses client-side state management with localStorage persistence

### Styling System
- Uses Tailwind CSS v4 with custom CSS variables for theming
- Dark mode implemented via `class` strategy with manual toggle
- CSS variables defined in `:root` and `.dark` selectors
- Font configuration uses Next.js Google Fonts with CSS variables:
  - `--font-crimson-text` for serif typography
  - `--font-inter` for sans-serif typography

### Theme Implementation
- Theme state managed in `ThemeToggle` component using localStorage
- Respects system preference as default
- CSS variables automatically switch based on `.dark` class on `documentElement`
- Theme colors: light (#ffffff/#171717), dark (#141414/#e4e4e4)

## Dependencies

### Core
- Next.js 15.4.2 with experimental package import optimization for Phosphor Icons
- React 19.1.0
- TypeScript 5

### UI/Styling
- Tailwind CSS v4 with PostCSS
- @phosphor-icons/react for iconography

### Development
- ESLint with Next.js config
- Path alias `@/*` configured for root-relative imports