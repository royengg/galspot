# GalSpot

Starter monorepo for a closed-network women-only social platform with:

- `apps/mobile`: Expo mobile client
- `apps/api`: Express + Socket.IO + Prisma API
- `apps/admin`: internal moderation/admin stub
- `packages/*`: shared contracts, API client, design system, and config

## Quick start

1. Copy `.env.example` to `.env`.
2. Install dependencies with `pnpm install`.
3. Start local services with `pnpm db:up`.
4. Apply migrations with `pnpm db:migrate`.
5. Seed demo data with `pnpm --filter @galspot/api db:seed`.
6. Start all apps with `pnpm dev`.

## Workspace layout

```text
apps/
  admin/
  api/
  mobile/
infra/
  docker/
packages/
  api-client/
  config/
  contracts/
  design-system/
```
