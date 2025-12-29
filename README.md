# Pastebin Lite

A Pastebin-like application built with Next.js and PostgreSQL (Neon) using Prisma.

## Run locally
1. Create a Neon Postgres database and set DATABASE_URL in .env
2. npm install
3. npx prisma db push
4. npm run dev

## Persistence layer
PostgreSQL (Neon) via Prisma ORM.

## Notes
- Serverless-safe persistence
- Deterministic time support for automated tests (TEST_MODE + x-test-now-ms)