# Backend architecture

`api/index.ts` exports the Express application to Vercel. `src/app.ts` registers middleware and routes; `src/server.ts` is the local Node listener. Domain modules under `src/` own authentication, booking, payment, dashboard, notification, and public endpoints. `prisma/` contains the PostgreSQL schema, migrations, and optional seed data.

The frontend is an independent repository and communicates only through the versioned REST API. The API owns credentials, validation, authorization, pricing, booking state, and payment verification.
