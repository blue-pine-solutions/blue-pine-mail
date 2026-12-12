# Rollback

If no new migration ran, redeploy the last approved Blue Pine commit/image. If migrations or storage formats changed, stop the application and restore the database plus the complete `/data` volume (or D1/R2 backup) from the same point in time, then redeploy the matching prior image. Do not restore only the database while retaining newer attachment objects.

Verify startup, migrations, login, mailbox access, send/receive, and attachments with a test account. Preserve logs and the failed branch. The pre-upgrade Git recovery point is `bluepine-recovery-20261212-1120`. Never force-push or run destructive database resets as rollback.
