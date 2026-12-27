#!/usr/bin/env bash
set -euo pipefail

cd -- "$(dirname -- "$0")/.."
npm ci --cache "${npm_config_cache:-$PWD/.codex-cache/npm}" --no-audit --no-fund
