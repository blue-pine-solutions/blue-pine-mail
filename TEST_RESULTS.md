# Test results

Dependency installation completed with `npm ci` (40 audit findings: 26 moderate, 13 high, 1 critical; review before release). Results from this candidate:

- `npx tsc --noEmit`: passed.
- `npm run build`: passed.
- Node/Docker production build: passed when run as PowerShell equivalents (`$env:MAILFLARE_RUNTIME='node'; npx next build; node scripts/build-server.mjs`). The upstream `npm run build:node` uses POSIX inline environment syntax and fails under Windows before invoking the build.
- `docker compose config` with `.env.docker.example`: passed.
- `npm run lint`: failed on strict upstream/plugin rules; see the command output and resolve or explicitly baseline those upstream findings before release.
- `node --test tests/*.test.mjs`: intentionally stopped after 811 subtests because the suite entered external AI/network behavior; no staging or production mailbox was used.

Candidate checks before release:

```text
npm run lint
npx tsc --noEmit
node --test tests/*.test.mjs
npm run build
npm run build:node
docker compose -f docker-compose.yml build
```

Functional staging verification is still required for authentication, account setup, send/receive, synchronization, search, attachments, drafts, preferences, responsive layouts, migration upgrade, restart persistence, and reverse-proxy behavior. Use separate staging ports, databases, volumes, credentials, and test mailboxes.
