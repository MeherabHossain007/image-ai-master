# Database Fallback Implementation

## Overview

This application now automatically falls back to test data if the database connection fails. This allows you to run and test the application without needing a PostgreSQL database.

## How It Works

### 1. **Automatic Detection**

When the application starts, it attempts to connect to the database using `DATABASE_URL` from `.env.local`. If the connection fails or the URL is not set, it automatically switches to using mock data.

### 2. **Mock Database**

- Located in `src/db/mock-db.ts`
- Provides an in-memory database that mimics Drizzle ORM's API
- Supports basic operations: select, insert, update, delete

### 3. **Test Data**

- Located in `src/db/test-data.ts`
- Includes 5 pre-made templates (banners, social media posts, etc.)
- Includes 1 sample project
- Test user account for authentication

### 4. **Authentication**

- When using mock database, authentication is simplified
- Any email/password combination will log you in as a test user
- OAuth providers (GitHub, Google) are disabled in mock mode

## Running the Application

### Without Database (Test Data Mode)

1. Make sure `DATABASE_URL` is not set or commented out in `.env.local`
2. Run `pnpm dev`
3. You'll see these messages in the console:
   ```
   ❌ Database connection failed: DATABASE_URL is not defined
   🔄 Falling back to mock database with test data
   ⚠️  Using mock database with test data (DB connection failed)
   📦 Loaded 5 templates and 1 projects
   ```
4. Open http://localhost:3001 (or port shown in terminal)
5. Use any credentials to sign in (e.g., test@example.com / password)

### With Real Database

1. Set `DATABASE_URL` in `.env.local`:
   ```
   DATABASE_URL=postgresql://user:password@host:port/database
   ```
2. Run migrations: `pnpm db:migrate`
3. Run `pnpm dev`
4. The app will connect to your real database

## Files Modified

- `src/db/drizzle.ts` - Added fallback logic
- `src/db/mock-db.ts` - Mock database implementation (NEW)
- `src/db/test-data.ts` - Test data definitions (NEW)
- `src/auth.config.ts` - Updated to handle mock database
- `.env.local` - Created with DATABASE_URL commented out

## Test Data Available

### Templates (5):

1. Flash Sale Banner (1080x1080)
2. Travel Adventure (1920x1080)
3. Car Sale Promotion (1200x630)
4. Coming Soon - Pro (1080x1350)
5. Social Media Post (1080x1080)

### Projects (1):

- My First Design (800x600)

### User:

- ID: test-user-1
- Name: Test User
- Email: Accepts any email in mock mode

## Limitations in Mock Mode

- Data is stored in memory only (resets on server restart)
- OAuth authentication (GitHub, Google) is disabled
- Some advanced database features may not work perfectly
- Session persistence is simplified

## Switching Back to Real Database

Simply add a valid `DATABASE_URL` to your `.env.local` file and restart the server. The application will automatically detect and use the real database.
