#!/usr/bin/env bash
set -euo pipefail

# Sets up a filebrowser instance for local e2e testing.
# In CI, setup is handled inline in the workflow.

REPO_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
E2E_DIR="$REPO_ROOT/e2e"
WORK_DIR=$(mktemp -d)
DB_PATH="$WORK_DIR/filebrowser.db"
SERVE_DIR="$WORK_DIR/files"
BINARY="$REPO_ROOT/filebrowser"
PID_FILE="$E2E_DIR/.server.pid"
PORT=8080

if [ "${SKIP_BUILD:-}" = "1" ]; then
  echo "==> Using pre-built binary"
else
  echo "==> Building filebrowser"
  cd "$REPO_ROOT"
  task build
fi

echo "==> Creating test files"
mkdir -p "$SERVE_DIR"
echo "delete me" > "$SERVE_DIR/test-file.txt"
echo "keep me" > "$SERVE_DIR/keep-file.txt"

echo "==> Provisioning users"
"$BINARY" config init --database "$DB_PATH" --port "$PORT" --root "$SERVE_DIR"

"$BINARY" users add deleter deleter123456 --database "$DB_PATH" \
  --perm.delete=true --perm.download=false --perm.create=false \
  --perm.rename=false --perm.modify=false --perm.share=false \
  --perm.execute=false

echo "==> Starting filebrowser on port $PORT"
"$BINARY" --database "$DB_PATH" --port "$PORT" --root "$SERVE_DIR" &
SERVER_PID=$!
echo "$SERVER_PID" > "$PID_FILE"
echo "$WORK_DIR" > "$E2E_DIR/.work_dir"

# Wait for server to be ready
for i in $(seq 1 30); do
  if curl -s -o /dev/null "http://localhost:$PORT/login"; then
    echo "    Server ready (${i}s)"
    exit 0
  fi
  sleep 1
done

echo "FAIL: server did not start"
kill "$SERVER_PID" 2>/dev/null || true
exit 1
