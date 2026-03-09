#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$(cd "${SCRIPT_DIR}/.." && pwd)"
PARENT_DIR="$(cd "${PROJECT_DIR}/.." && pwd)"
OUTPUT_ZIP="${PARENT_DIR}/backend-js.zip"

rm -f "${OUTPUT_ZIP}"

cd "${PARENT_DIR}"
zip -r "${OUTPUT_ZIP}" backend-js >/dev/null

echo "Backend ZIP created at: ${OUTPUT_ZIP}"
