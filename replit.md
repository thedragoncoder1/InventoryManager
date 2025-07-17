# Inventory Management System

## Overview
A modern inventory management application built for efficient asset tracking and comprehensive movement management. The system provides features for managing inventory items, assets, suppliers, and asset movements with a clean, responsive interface.

## Tech Stack
- **Frontend**: React.js with TypeScript, Tailwind CSS, shadcn/ui components
- **Backend**: Express.js server with RESTful API
- **Database**: PostgreSQL with Drizzle ORM
- **Build Tool**: Vite for frontend bundling
- **State Management**: TanStack Query for data fetching and caching

## Project Architecture
The application follows a 3-tier architecture:

1. **Frontend** (`client/`): React SPA with component-based architecture
2. **Backend** (`server/`): Express.js API server with modular routing
3. **Database**: PostgreSQL database accessed through Drizzle ORM
4. **Shared** (`shared/`): Common schemas and types used by both frontend and backend

### Key Files
- `shared/schema.ts` - Database schemas and TypeScript types
- `server/db.ts` - Database connection configuration
- `server/storage.ts` - Database storage interface and implementation
- `server/routes.ts` - API route definitions
- `drizzle.config.ts` - Drizzle ORM configuration

## Database Schema
The system manages several key entities:
- **Users**: System users with role-based access
- **Assets**: Fixed assets with tracking tags and metadata
- **Inventory Items**: Traditional inventory management
- **Suppliers**: Vendor/supplier information
- **Asset Movements**: Transfer and loan tracking

## Recent Changes
- **January 17, 2025**: Successfully integrated PostgreSQL database
  - Replaced Neon database configuration with local PostgreSQL
  - Updated database driver from `@neondatabase/serverless` to `pg`
  - Created database tables using Drizzle schema migration
  - All database operations now use the new PostgreSQL instance

## Current Status
✅ Database configured and connected
✅ All database tables created
✅ API routes functional with database storage
✅ Frontend application running

## User Preferences
- Prefers concise, technical communication
- Values comprehensive documentation
- Focuses on production-ready implementations