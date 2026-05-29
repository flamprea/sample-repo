#!/usr/bin/env bash
# Regenerate all generated clients and protobuf stubs.
# CI fails if this script produces a diff — run after changing proto/ or OpenAPI specs.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
cd "$ROOT"

echo "==> Protobuf (Python)"
mkdir -p generated/proto/python
if command -v python3 >/dev/null; then
  python3 -m grpc_tools.protoc \
    -I proto \
    --python_out=generated/proto/python \
    proto/acme/billing/v1/events.proto 2>/dev/null || \
  python3 "$ROOT/scripts/dev/generate_proto_fallback.py"
fi

echo "==> OpenAPI TypeScript client"
python3 "$ROOT/scripts/dev/generate_openapi_client.py"

echo "==> Inflate generated bulk (maintainer)"
python3 "$ROOT/scripts/dev/inflate_generated.sh" 2>/dev/null || true

echo "Done. Review git diff under generated/ before committing."
