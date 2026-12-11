# Vercel deployment

1. Connect the `gt-backend` repository, select `feature/initial-implementation`, and keep the project root at `/`.
2. Configure `DATABASE_URL` for a managed PostgreSQL database with TLS and connection pooling suitable for serverless concurrency. Set `JWT_ACCESS_SECRET` to a random value of at least 32 characters.
3. Set `WEB_ORIGIN` and `FRONTEND_URL` to the exact HTTPS Netlify frontend origin. Set `COOKIE_SECURE=true`. Use `COOKIE_SAME_SITE=lax` with same site custom domains such as `app.example.com` and `api.example.com`. If default Netlify and Vercel domains are used, set `COOKIE_SAME_SITE=none`; third party cookie blocking may still prevent sign in.
4. Set `PAYMENT_PROVIDER=razorpay`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, and `RAZORPAY_WEBHOOK_SECRET`. Configure the Razorpay webhook at `https://<api-domain>/api/v1/payments/webhook`. Configure SMTP variables if password reset email is enabled.
5. Deploy and check `/api/v1/health`. Apply Prisma migrations separately with `npm run prisma:migrate` after reviewing the target database. Do not run seed data in production.

Vercel Functions are stateless. The existing in process rate limit is per function instance; add a shared rate limit store or platform level controls before high traffic production use. Keep database credentials, JWT secret, Razorpay secrets, and SMTP credentials only in Vercel environment variables. Verify webhook signature handling and the end to end payment flow in Razorpay test mode before real payments.
