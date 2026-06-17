# CLAUDE.md — Booking Service (Backend)

Diese Datei wird geladen, wenn Claude Code im `backend/`-Verzeichnis arbeitet. Sie fasst zusammen, was für die Arbeit am **Calvin Booking Service** wichtig ist.

## Dokumentation (Domäne & Architektur)

- **Produktvision:** [`../docs/produkt/produktvision.md`](../docs/produkt/produktvision.md)
- **Glossar (Ubiquitous Language):** [`../docs/produkt/glossar.md`](../docs/produkt/glossar.md) — **immer** diese Begriffe verwenden (Konferenzraum, Standort, Verfügbarkeit, Doppelbuchung, Raumbuchung …)
- **Persona:** [`../docs/produkt/personas/innoq-mitarbeiter.md`](../docs/produkt/personas/innoq-mitarbeiter.md)
- **Architekturdokumentation (arc42):** [`../docs/arc42/arc42.md`](../docs/arc42/arc42.md)
- **Qualitätsanforderungen:** [`../docs/architektur/qualitätsanforderungen.md`](../docs/architektur/qualitätsanforderungen.md)
- **Architekturentscheidungen (ADRs):** [`../docs/architektur/adrs/`](../docs/architektur/adrs/)
- **Technische Schulden:** [`../docs/architektur/technische-schulden.md`](../docs/architektur/technische-schulden.md)

## Backend-Technologie

- **Sprache:** Python ≥ 3.13
- **Framework:** FastAPI (REST/JSON), ASGI-Server **uvicorn**
- **Paket-/Projektverwaltung:** **uv** (`pyproject.toml`, `uv.lock`)
- **Datenmodelle/Validierung:** Pydantic (via FastAPI)
- **Persistenz (geplant):** dateibasierte DB (SQLite), aktuell In-Memory — siehe technische Schulden
- **Auth (Prototyp):** Basic-Auth ohne Passwörter (ADR-003); Okta später

> Hinweis: Ein älterer ADR nennt noch NestJS; die tatsächliche Implementierung ist **FastAPI**.

## Ordner-Struktur

```
backend/
├── app/
│   ├── __init__.py
│   └── main.py          # FastAPI-App: CORS, Routen-Registrierung
├── pyproject.toml       # Abhängigkeiten (uv)
├── uv.lock              # gepinnte Versionen
├── .python-version      # Python-Version für uv
├── README.md
└── CLAUDE.md            # diese Datei
```

## Backend-Architektur

Ziel ist eine **schlanke, schichtweise (layered) Architektur** mit Tendenz zu **Hexagonal/Ports-&-Adapters**, damit die Domänenlogik unabhängig von FastAPI und DB bleibt:

1. **API-/Router-Schicht** (`app/...routers`): HTTP-Endpunkte, Request/Response-Modelle (Pydantic), keine Geschäftslogik.
2. **Service-/Domänenschicht** (`app/...services`): fachliche Logik, z. B. die **Doppelbuchungsprüfung (QS-01)**. Unabhängig von HTTP/DB.
3. **Repository-/Persistenzschicht** (`app/...repositories`): Zugriff auf die Datenhaltung (aktuell In-Memory, später SQLite) hinter einer Schnittstelle.

**Wichtige fachliche Regel (ADR-002):** Der Booking Service hält **keine** Ressourcen-Stammdaten. Standorte, Räume und Ausstattung liegen in der SPA; das Backend arbeitet **nur mit IDs** (`raumId`, `standortId`).

## Wichtige Dateien

- `app/main.py` — Einstiegspunkt: `app = FastAPI(...)`, CORS-Middleware, Endpunkte (`/`, `/api/hello`, `/api/health`).
- `pyproject.toml` — Abhängigkeiten; neue Pakete **immer** über `uv add` aufnehmen (nicht von Hand editieren).
- `../scripts/install-sdk.sh` — installiert die Toolchain (Python + uv); nach jedem Container-Neustart erneut ausführen.

## Wichtige Bash-Commands

```bash
# Einmaliges SDK-Setup (Python + uv)
bash ../scripts/install-sdk.sh

# Abhängigkeiten installieren / synchronisieren
uv sync

# Abhängigkeit hinzufügen
uv add <paket>              # Laufzeit
uv add --dev <paket>        # Entwicklung (z. B. pytest, ruff)

# Dev-Server starten (Auto-Reload)
uv run uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload

# Beliebigen Befehl in der Projektumgebung ausführen
uv run <command>
```

> Falls `uv` nicht gefunden wird: `export PATH="$HOME/.local/bin:$PATH"`.

## Run Configurations

- **Port:** `8000` (alle fachlichen Routen unter Prefix `/api`).
- **Start:** `uv run uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload`
- **OpenAPI/Swagger:** `http://localhost:8000/docs` (hinter dem Proxy: `…/proxy/8000/docs`).
- **CORS:** im Prototyp `allow_origins=["*"]`, damit die SPA über die Proxy-/Codespace-URL zugreifen kann.
- **Frontend-Verbindung:** Die SPA ermittelt die Backend-URL automatisch (`frontend/src/lib/api.ts`): hinter dem Proxy `proxy/5173` → `proxy/8000`, lokal `http://localhost:8000`.

## Code Smells (vermeiden)

- **Geschäftslogik in Routern** statt in der Service-Schicht.
- **Fehlende Doppelbuchungsprüfung** — QS-01 muss serverseitig garantiert bleiben (Überlappungsprüfung; produktiv zusätzlich DB-Constraint + Transaktion).
- **Ressourcen-Stammdaten im Backend** halten — verstößt gegen ADR-002 (nur IDs verwenden).
- **Fehlende Typannotationen / Pydantic-Modelle umgehen** — Endpunkte sollen typisierte Modelle nutzen.
- **Veränderlicher globaler Zustand** statt Zugriff über ein Repository-Interface.
- **Blocking I/O in `async def`-Endpunkten** (oder unnötig `async` ohne Await).
- **`allow_origins=["*"]` in Produktion** — dort auf die konkrete Frontend-Origin einschränken.
- **Englische statt deutscher Domänenbegriffe** — die Ubiquitous Language aus dem Glossar einhalten.
- **`pyproject.toml` von Hand editieren** statt `uv add` zu nutzen.

## Sonstiges für Claude Code

- **Sprache:** Projekt- und Domänensprache ist **Deutsch**; Code-Bezeichner für Domänenbegriffe folgen dem Glossar.
- **Tests:** Aktuell keine Python-Tests vorhanden. Neue Tests mit `pytest` (`uv add --dev pytest`) anlegen und über `uv run pytest` ausführen; die Doppelbuchungslogik (QS-01) priorisiert testen.
- **Keine Drittsystem-Abhängigkeiten** im Prototyp (kein Okta) — siehe ADR-003.
- Vor Erweiterungen die **ADRs** und **technischen Schulden** prüfen, um konsistent zu bleiben.
