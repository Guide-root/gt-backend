# Database

PostgreSQL is the system of record. `prisma/schema.prisma` defines the application model and `prisma/migrations` contains the SQL migration history copied from the source project. Booking services use transactions and advisory locks; GiST exclusion constraints in migrations prevent overlapping confirmed guide bookings and active holds. Prices and availability are recalculated on the server.

Set `DATABASE_URL` only in the backend environment. Use a TLS connection and a pooler suited to serverless workloads. Apply migrations in a controlled release step with `npm run prisma:migrate`; never seed a production database. Review the migration SQL and back up the database before applying it to existing data.
