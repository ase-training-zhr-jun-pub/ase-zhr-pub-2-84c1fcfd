#!/usr/bin/env bash
# PostToolUse-Hook: formatiert eine gerade per Write/Edit geänderte Python-Datei
# mit dem Backend-Formatter (ruff). Nur .py-Dateien werden angefasst.
set -uo pipefail
export PATH="$HOME/.local/bin:$PATH"

# Dateipfad aus dem Hook-Input (JSON auf stdin) lesen
file="$(python3 -c 'import sys, json
try:
    d = json.load(sys.stdin)
except Exception:
    print(""); sys.exit(0)
print(d.get("tool_input", {}).get("file_path") or d.get("tool_response", {}).get("filePath") or "")' 2>/dev/null)"

case "$file" in
  *.py)
    if command -v ruff >/dev/null 2>&1 && [ -f "$file" ]; then
      ruff format "$file" >/dev/null 2>&1
    fi
    ;;
esac
exit 0
