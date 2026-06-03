# Product Snapshot — Starter

Minimal Next.js starter for the product-snapshot-app.

Quick start

1. Copy environment:

```bash
cp .env.example .env
```

2. Install dependencies:

```bash
npm install
```

3. Generate Prisma client and run migration:

```bash
npx prisma generate
npx prisma migrate dev --name init
```

4. Run dev server:

```bash
npm run dev
```

Admin user

- Set `ADMIN_KEY` in your `.env` to a secret value. Visit `/admin` to login using that key.

Notes

- Uploaded images are saved to `public/uploads`.
- Database is SQLite (`DATABASE_URL` in `.env`).
