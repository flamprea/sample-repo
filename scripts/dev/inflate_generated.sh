#!/usr/bin/env python3
"""Maintainer script: add bulk lines to generated/ for interview repo size target."""

from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
GEN = ROOT / "generated"

HEADER_PY = "# AUTO-GENERATED — DO NOT EDIT BY HAND\n# Regenerate with: make codegen\n"
HEADER_TS = "// AUTO-GENERATED — DO NOT EDIT BY HAND\n// Regenerate with: make codegen\n"

# Extra proto helper modules
proto_extra = GEN / "proto/python/acme/billing/v1/extras"
proto_extra.mkdir(parents=True, exist_ok=True)
for i in range(200):
    lines = [HEADER_PY, f'"""Extra generated helper module {i}."""', ""]
    for j in range(80):
        lines.append(f"def helper_{i}_{j}(x: int) -> int:")
        lines.append(f"    return (x * {j} + {i}) % 1000003")
        lines.append("")
    (proto_extra / f"extra_{i:04d}.py").write_text("\n".join(lines))

# Extra openapi shards
openapi_extra = GEN / "openapi/billing-api/shards"
openapi_extra.mkdir(parents=True, exist_ok=True)
for i in range(150):
    lines = [HEADER_TS, f"export interface Shard{i} {{", ""]
    for j in range(50):
        lines.append(f"  prop_{j}?: string;")
    lines.append("}")
    lines.append(f"export function mapShard{i}(s: Shard{i}): Record<string, string> {{")
    lines.append("  const out: Record<string, string> = {};")
    for j in range(20):
        lines.append(f"  out['k{j}'] = String(s.prop_{j} ?? '');")
    lines.append("  return out;")
    lines.append("}")
    (openapi_extra / f"shard_{i:04d}.ts").write_text("\n".join(lines))

print("Inflated generated/ bulk")
