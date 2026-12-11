# Backend security

The API validates requests with Zod, restricts credentialed CORS to `WEB_ORIGIN`, uses Helmet, HTTP only auth and CSRF cookies, CSRF headers for mutations, role checks, request rate limits, and redacted request logs. Razorpay signatures and webhook raw bodies are verified by backend code; the browser does not confirm a payment by itself. Prisma parameterizes database operations.

Production startup rejects default JWT secrets, missing database and frontend origins, and mock payments. Secrets are examples only in `.env.example`; `.env` files are ignored by Git. Restrict access to Vercel environment variables. Serverless rate limits currently have instance local state and need a shared store for strict global enforcement.
