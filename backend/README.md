# Calvin Booking Service (FastAPI)

Backend für Calvin — INNOQs Konferenzraum-Buchungssystem.
Technologie: **Python + FastAPI**, Paket-/Projektverwaltung mit **uv**.

> **Stand:** Lauffähiges Gerüst (Übung 2) mit Hello-World- und Health-Endpunkt.
> Die fachlichen Buchungs-Endpunkte folgen in späteren Übungen.

## Voraussetzungen

SDK-Toolchain einmalig installieren (Python + uv):

```bash
bash ../scripts/install-sdk.sh
```

## Befehle

| Aktion | Befehl |
|---|---|
| Abhängigkeiten installieren | `uv sync` |
| Dev-Server starten | `uv run uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload` |

Der Service läuft auf **Port 8000**. OpenAPI-Doku: **`/docs`**.

## Endpunkte

| Methode | Pfad | Antwort |
|---|---|---|
| GET | `/api/hello` | `{ "message": "Hello World!" }` |
| GET | `/api/health` | `{ "status": "ok", ... }` |

## Struktur

```
backend/
├── app/
│   ├── __init__.py
│   └── main.py        # FastAPI-App, CORS, Endpunkte
├── pyproject.toml     # Abhängigkeiten (uv)
└── .python-version
```

## Hinweis zu CORS

Für den Prototyp sind alle Origins erlaubt (`allow_origins=["*"]`), damit die SPA
auch über die Codespace-/Proxy-URL zugreifen kann. Für Produktion einschränken.
