# GuideMyTrip backend

Node.js, TypeScript, Express, Prisma and PostgreSQL API for GuideMyTrip. The frontend lives in the separate `gt-frontend` repository.

## Local development

Use Node.js 20 or newer and PostgreSQL. Copy `.env.example` to `.env`, set `DATABASE_URL` and a random `JWT_ACCESS_SECRET` of at least 32 characters, then run:

```sh
npm ci
npm run prisma:migrate
npm run dev
```

The API listens on `http://localhost:4000`; health is at `/api/v1/health`. `PAYMENT_PROVIDER=mock` is for local development and tests. Review the seed data before running `npm run prisma:seed`, which writes to the configured database.

## Checks

```sh
npm run prisma:validate
npm run lint
npm run typecheck
npm test
npm run build
```

## Vercel

Connect this repository, select `feature/initial-implementation` as the deploy branch until it is merged, and keep the project root at the repository root. The `api/index.ts` entry exports the Express app as a Vercel Function; `vercel.json` routes `/api/v1/*` to it. Configure production environment variables in Vercel, including `DATABASE_URL`, `JWT_ACCESS_SECRET`, `WEB_ORIGIN`, `FRONTEND_URL`, and Razorpay secrets. Run `npm run prisma:migrate` as a controlled release step against the intended database; deployment does not apply migrations automatically. See [deployment notes](docs/deployment.md).

Source snapshot: `Suraj1692/Guidemytrip` commit `8507d70` on `feature/initial-implementation`.
