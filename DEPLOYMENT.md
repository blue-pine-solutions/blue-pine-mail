# Deployment

Do not deploy until the checks in `TEST_RESULTS.md` pass and the staging build is explicitly approved.

1. Back up the production D1 database or Docker `/data` volume and verify it off-host.
2. Record the current commit/image, environment variable names, Cloudflare resource names, proxy settings, and volume path.
3. Build the approved commit with `BLUEPINE_BUILD_COMMIT` set to that commit.
4. Apply migrations using the normal deployment command; never rename D1/R2 resources or reuse staging volumes.
5. Verify health, login, mailbox sync, send/receive, attachments, and persistence on staging.
6. Promote with the existing deployment mechanism and monitor inbound/outbound delivery and logs.

Workers use `npm run build && npx wrangler deploy`. Docker must retain the existing `/data` volume and environment file. Never put credentials in Git.
