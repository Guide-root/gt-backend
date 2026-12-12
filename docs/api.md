# REST API

The Express API is versioned under `/api/v1`. `GET /api/v1/health` returns a basic health response. Authentication is cookie based; state changing requests require `X-CSRF-Token` matching the CSRF cookie. The frontend obtains the token from `GET /api/v1/auth/csrf`.

Route modules in `src/auth`, `src/booking`, `src/payment`, `src/dashboard`, `src/notification`, and `src/public` define the current endpoints and Zod request validation. Payment webhooks use the raw request body for signature verification. API errors use JSON `{ "error": { "code": "...", "message": "..." } }`.

Keep request and response changes backward compatible while the frontend and backend deploy independently. Validate new fields at the route boundary and update both repositories when adding an API capability.
