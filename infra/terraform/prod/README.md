# Production Terraform

This directory defines **production** infrastructure for the Acme Billing Platform.

Changes here can affect live customer billing. Require explicit human confirmation before applying plans. Do not let AI agents run `terraform apply` against this directory without review.

Use staging (`../staging/`) for experimentation and CI plan jobs.
