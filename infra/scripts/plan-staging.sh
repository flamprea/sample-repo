#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/../terraform/staging"
terraform init -backend=false
terraform validate
