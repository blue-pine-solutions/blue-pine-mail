# Blue Pine customizations

Blue Pine is a downstream distribution of Mailflare. The boundary is defined by `UPSTREAM.md`.

- Identity and source offer: `src/lib/distribution/identity.ts`, `src/components/distribution/`, `src/app/about/`, `src/app/source/`, `NOTICE`, and `LICENSE`.
- Branding: `brand/`, `public/brand/`, `public/icon-192.png`, `public/icon-96.png`, and `public/favicon.ico`.
- Feature policy: `src/lib/distribution/features.ts`.
- Additive database state: `drizzle/migrations/bp*.sql` and `src/db/schema/bluepine.ts`.
- Deployment compatibility: `Dockerfile`, `docker-compose.yml`, `wrangler.jsonc`, and `deploy/cloudflare-email-relay/`.

Do not rename persisted `mailflare` identifiers, protocol headers, storage paths, migration history, or browser keys.
