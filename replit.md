# COMS MART LIMITED - Smart Technology Solutions Platform

## Overview

COMS MART LIMITED is a business website for a Lagos-based technology supplier specializing in smart home automation, fire prevention systems, and telecommunications infrastructure. The application is built as a modern Next.js application with enhanced SEO, performance optimization, and server-side rendering capabilities, designed to showcase services, capture leads through contact forms and survey requests, and provide information about the company's offerings.

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Changes (January 2025)

- **Architecture Migration**: Transitioned from Vite + Express to Next.js 15+ for better SEO, performance, and developer experience
- **Enhanced Responsiveness**: Implemented comprehensive mobile-first responsive design across all components
- **Next.js Features**: Added App Router, API routes, server components, and optimized metadata management
- **Theme System**: Upgraded to next-themes for better dark/light mode handling with SSR support

## System Architecture

### Frontend Architecture
- **Framework**: Next.js 15+ with App Router and React 18+ with TypeScript
- **Rendering**: Server-side rendering (SSR) and static site generation (SSG) for optimal SEO
- **Styling**: TailwindCSS with shadcn/ui component library for consistent design
- **Routing**: Next.js App Router with file-based routing system
- **State Management**: TanStack Query (React Query) for server state management
- **Form Handling**: React Hook Form with Zod validation for type-safe form processing
- **UI Components**: Radix UI primitives with custom styling via class-variance-authority
- **Theme Management**: next-themes for dark/light mode with SSR compatibility

### Backend Architecture
- **Framework**: Next.js API Routes with TypeScript
- **Runtime**: Node.js with serverless function capabilities
- **API Design**: RESTful API routes (/api/contact, /api/survey) for form handling
- **Request Handling**: Built-in Next.js middleware and validation
- **Development**: Hot reload with Next.js fast refresh for seamless development

### Data Storage Solutions
- **Database**: PostgreSQL configured via Drizzle ORM
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **Local Development**: In-memory storage implementation for rapid prototyping
- **Data Models**: 
  - Contacts table for general inquiries
  - Survey requests table for detailed project assessments
  - Users table for future authentication needs

### Development and Build System
- **Build Tool**: Next.js built-in compiler with SWC for fast builds and hot reloading
- **Code Quality**: TypeScript strict mode with comprehensive type checking
- **Development Environment**: Next.js development server with enhanced error reporting
- **Production Build**: Optimized builds with automatic code splitting and bundle optimization
- **SEO Optimization**: Built-in Next.js SEO features with metadata API and sitemap generation

### External Dependencies

#### Core Framework Dependencies
- **next**: Next.js framework with App Router and latest features
- **next-themes**: Theme management with SSR support
- **next-seo**: Enhanced SEO capabilities and metadata management
- **@tanstack/react-query**: Server state management and caching
- **react-hook-form** with **@hookform/resolvers**: Form handling with validation

#### UI and Styling
- **@radix-ui/react-***: Comprehensive collection of accessible UI primitives
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Type-safe styling variants
- **lucide-react**: Icon library for consistent iconography

#### Development Tools
- **@next/bundle-analyzer**: Bundle analysis for optimization
- **drizzle-orm** and **drizzle-zod**: Type-safe database ORM with Zod integration

#### Business Context Integration
- The application serves COMS MART LIMITED's business needs in the Nigerian technology market
- Designed for Lagos-based operations with potential for expansion
- Supports multiple service categories: smart home automation, fire safety, telecommunications, and security systems
- Lead capture system designed for high-value B2B and residential projects
- Enhanced SEO for better visibility in Nigerian search market