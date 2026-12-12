#!/usr/bin/env bash
set -euo pipefail

E2E_DIR="$(cd "$(dirname "$0")" && pwd)"
PID_FILE="$E2E_DIR/.server.pid"
WORK_DIR_FILE="$E2E_DIR/.work_dir"

if [ -f "$PID_FILE" ]; then
  kill "$(cat "$PID_FILE")" 2>/dev/null || true
  rm "$PID_FILE"
fi

if [ -f "$WORK_DIR_FILE" ]; then
  rm -rf "$(cat "$WORK_DIR_FILE")"
  rm "$WORK_DIR_FILE"
fi
