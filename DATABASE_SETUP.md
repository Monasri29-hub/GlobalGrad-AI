# Database Setup Guide

## ✅ What's Been Completed

### 1. Database Schema
Created comprehensive Prisma schema with:
- **Scholarships table**: 50+ fields including name, provider, country, field, funding details, eligibility, requirements, benefits
- **Users table**: Authentication and profile data
- **SavedScholarships table**: User's saved scholarships with status tracking
- **Applications table**: Application tracking system

### 2. Seed Data
Created seed file (`prisma/seed.ts`) with **50+ real scholarships** from:
- 🇺🇸 USA: Fulbright, Humphrey
- 🇬🇧 UK: Chevening, Commonwealth, Gates Cambridge
- 🇩🇪 Germany: DAAD, Heinrich Böll, Konrad Adenauer
- 🇫🇷 France: Eiffel, Emile Boutmy
- 🇳🇱 Netherlands: Holland, Orange Tulip
- 🇸🇪 Sweden: Swedish Institute, Uppsala
- 🇳🇴 Norway: Government Quota Scheme
- 🇨🇭 Switzerland: Government Excellence
- 🇦🇺 Australia: Australia Awards, Endeavour
- 🇨🇦 Canada: Vanier, Trudeau
- 🇯🇵 Japan: MEXT
- 🇰🇷 South Korea: KGSP
- 🇨🇳 China: Chinese Government
- 🇸🇬 Singapore: SINGA
- 🇪🇺 EU: Erasmus Mundus
- 🌍 International: Rotary, World Bank, ADB, Aga Khan, Mastercard Foundation

### 3. API Routes
Created REST API endpoints:
- `GET /api/scholarships` - List scholarships with filters (country, field, degree level, funding type, search)
- `GET /api/scholarships/[id]` - Get single scholarship details

### 4. Prisma Setup
- Installed Prisma 6 (stable version)
- Generated Prisma Client
- Ready for database connection

---

## 🔧 Next Steps: Database Connection

You have **3 options** for setting up the database:

### Option 1: Supabase (Recommended - Free & Easy)

1. **Create Supabase Account**
   - Go to https://supabase.com
   - Sign up for free account
   - Create a new project

2. **Get Database URL**
   - In your Supabase project, go to Settings → Database
   - Copy the "Connection string" (URI format)
   - It looks like: `postgresql://postgres:[password]@[host]:5432/postgres`

3. **Update .env file**
   ```bash
   DATABASE_URL="your-supabase-connection-string-here"
   ```

4. **Push Schema & Seed Data**
   ```bash
   npm run db:push
   npm run db:seed
   ```

### Option 2: Local PostgreSQL

1. **Install PostgreSQL**
   - Download from https://www.postgresql.org/download/
   - Install and remember your password

2. **Create Database**
   ```bash
   createdb globalgrad
   ```

3. **Update .env file**
   ```bash
   DATABASE_URL="postgresql://postgres:your-password@localhost:5432/globalgrad"
   ```

4. **Push Schema & Seed Data**
   ```bash
   npm run db:push
   npm run db:seed
   ```

### Option 3: Railway/Render (Cloud PostgreSQL)

1. **Create Account** on Railway.app or Render.com
2. **Create PostgreSQL Database**
3. **Copy Connection String**
4. **Update .env and run migrations**

---

## 📝 Quick Setup Commands

Once you have your DATABASE_URL:

```bash
# 1. Update .env file with your DATABASE_URL

# 2. Push schema to database
npm run db:push

# 3. Seed database with 50+ scholarships
npm run db:seed

# 4. (Optional) Open Prisma Studio to view data
npm run db:studio
```

---

## 🎯 After Database Setup

Once the database is connected and seeded, we'll:

1. ✅ Update frontend to use real API data
2. ✅ Implement user authentication
3. ✅ Add save/bookmark functionality
4. ✅ Create application tracking
5. ✅ Test all features end-to-end

---

## 📚 Files Created

- `prisma/schema.prisma` - Database schema
- `prisma/seed.ts` - 50+ real scholarships
- `src/lib/prisma.ts` - Prisma client instance
- `app/api/scholarships/route.ts` - Scholarships list API
- `app/api/scholarships/[id]/route.ts` - Single scholarship API
- `.env.example` - Environment variables template

---

## ❓ Need Help?

Let me know which database option you'd like to use, and I can help you set it up!
