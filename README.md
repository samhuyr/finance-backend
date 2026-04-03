# Finance Backend API

A REST API for financial record management with JWT authentication 
and role-based access control.

## Tech Stack
- Node.js + Express
- SQLite (better-sqlite3)
- JWT authentication
- Zod validationgit push -u origin main

## Setup & Run

1. Install dependencies
   npm install

2. Create environment file
   copy .env.example .env

3. Seed the database
   npm run seed

4. Start the server
   npm run dev

Server runs on http://localhost:3000

## Test Users (after seeding)

| Email | Password | Role |
|-------|----------|------|
| admin@demo.com | admin123 | admin |
| analyst@demo.com | analyst123 | analyst |
| viewer@demo.com | viewer123 | viewer |

## API Endpoints

### Auth (public)
POST /auth/register
POST /auth/login

### Records (requires token)
GET    /records              viewer+
POST   /records              analyst+
PATCH  /records/:id          analyst+
DELETE /records/:id          admin only

### Dashboard (requires token)
GET /dashboard/summary       viewer+
GET /dashboard/by-category   viewer+
GET /dashboard/trends        analyst+
GET /dashboard/recent        viewer+

### Users (requires token)
GET   /users                 admin only
PATCH /users/:id/status      admin only
PATCH /users/:id/role        admin only

## Filtering Records
GET /records?type=income
GET /records?type=expense&from=2025-01-01&to=2025-12-31
GET /records?category_id=1&page=2

## Assumptions
- SQLite used for zero-config local development
- DB layer isolated in src/config/db.js for easy swap to PostgreSQL
- Soft delete used on records (is_deleted flag) — financial data 
  should never be permanently destroyed
- Role stored in JWT token, checked by RBAC middleware on every route
