#!/usr/bin/env bash
# install-sdk.sh
# Installiert die SDK-/Tooling-Voraussetzungen für das Python/FastAPI-Backend.
# Idempotent: kann nach jedem Codespace-/Container-Neustart erneut ausgeführt werden.
set -euo pipefail

echo "==> 1/2 Python prüfen"
if ! command -v python3 >/dev/null 2>&1; then
  echo "    Python3 nicht gefunden – installiere (benötigt sudo)"
  sudo apt-get update -y
  sudo apt-get install -y python3 python3-venv python3-pip
fi
echo "    $(python3 --version)"

echo "==> 2/2 uv (Python Package-/Projekt-Manager) installieren"
if ! command -v uv >/dev/null 2>&1 && [ ! -x "$HOME/.local/bin/uv" ]; then
  curl -LsSf https://astral.sh/uv/install.sh | sh
fi
export PATH="$HOME/.local/bin:$PATH"
echo "    $(uv --version)"

echo ""
echo "==> Fertig. Backend-Abhängigkeiten installierst du mit:"
echo "      cd backend && uv sync"
echo "    Falls 'uv' nicht gefunden wird: 'export PATH=\$HOME/.local/bin:\$PATH' oder neue Shell öffnen."
