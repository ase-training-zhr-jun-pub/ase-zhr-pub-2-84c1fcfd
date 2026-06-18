# ADR-001: Technologie-Stack für den Booking Service

**Status**: Akzeptiert
**Datum**: 2026-06-17

## Kontext

Calvin besteht aus einer SPA (React, TypeScript) und einem separaten **Booking Service** als Backend (siehe [ADR Frontend-Prototyp & Booking Service](../../arc42/adrs/ADR-001-frontend-prototyp-und-booking-service.md)). Die Buchungslogik liegt vollständig im Booking Service, der über eine REST API (JSON über HTTPS) angesprochen wird.

Für diesen Service ist ein Technologie-Stack zu wählen. Entscheidend sind die [Qualitätsanforderungen](../qualitätsanforderungen.md):

- **QS-01 (Doppelbuchungen):** serverseitige Transaktionen/Konfliktprüfung
- **QS-06 (Zugriffsschutz):** Anbindung an INNOQ-SSO (Entra ID / OAuth/OIDC)
- **QS-02 / QS-07 (Performance):** Antwortzeiten im Bereich von Hunderten Millisekunden bei ~50–150 gleichzeitigen Nutzern
- **Wartbarkeit / Team-Fit:** geringe Reibung zum bestehenden TypeScript-Frontend

## Betrachtete Optionen

### Option A — Node.js + TypeScript (NestJS)

**Pro**
- Gleiche Sprache wie das Frontend → geteilte Typen/DTOs, ein einziges Skillset, schnelle Iteration
- Der vorhandene Devcontainer ist bereits auf Node.js ausgelegt
- Reifes OAuth/OIDC-Ökosystem (Passport/openid-client) für die Entra-ID-Anbindung
- NestJS bietet eine klare, modulare Struktur und gute Testbarkeit

**Contra**
- Transaktions-Rigorosität ist nicht so „eingebaut" wie bei Spring → erfordert Disziplin (z. B. explizite Transaktionen, DB-Constraints)

### Option B — Java/Kotlin + Spring Boot

**Pro**
- Stärkste Transaktions- und Concurrency-Story (JPA, `@Transactional`, DB-Locking) → ideal für QS-01
- INNOQs tiefe JVM-Kernkompetenz; sehr robust und langfristig wartbar
- Spring Security als ausgereifte Lösung für Entra ID / OAuth

**Contra**
- Zweite Sprache neben dem TypeScript-Frontend (kein geteiltes Typmodell)
- Höhere Komplexität, langsamere Start-/Build-Zeiten
- Für die aktuelle Zielgröße (~50–150 Nutzer) wird die Transaktions-Mächtigkeit nicht voll ausgereizt

### Option C — Python + FastAPI

**Pro**
- Sehr schnelle Entwicklung, hervorragende Developer Experience
- Automatisch generiertes OpenAPI-Dokument
- Gute async-Performance

**Contra**
- Eigenständiger Stack, weder mit Frontend noch mit INNOQ-JVM-Schwerpunkt geteilt
- Schwächere statische Typisierung im Großen
- GIL-/Concurrency-Eigenheiten erfordern Sorgfalt

## Entscheidung

Der Booking Service wird mit **Node.js + TypeScript auf Basis von NestJS** umgesetzt. Als Datenbank dient **PostgreSQL**; Doppelbuchungen werden über einen **Unique-Constraint auf (Raum, Zeitfenster) in Verbindung mit einer Datenbank-Transaktion** verhindert.

## Begründung

- Bei der Zielgröße (~50–150 Nutzer) erfüllen **alle drei** Optionen die Qualitätsziele; insbesondere QS-01 wird in jedem Fall über die Datenbank (Unique-Constraint + Transaktion) sichergestellt. Der Stack ist damit **nicht** der limitierende Faktor für die Doppelbuchungsfreiheit.
- Damit wird der **Team- und Projekt-Fit zum entscheidenden Kriterium:** Dieselbe Sprache wie im validierten Frontend erlaubt **geteilte Typen/DTOs**, ein gemeinsames Skillset und schnellere Iteration — ein klarer Vorteil von Option A.
- Der bestehende **Devcontainer** ist bereits auf Node.js ausgelegt; es entsteht keine zusätzliche Toolchain.
- QS-06 (SSO via Entra ID) ist mit dem Node-OIDC-Ökosystem gut abbildbar.

Spring Boot (Option B) bliebe die bevorzugte Wahl, falls maximale Transaktions-Rigorosität oder eine JVM-weite Standardisierung höher gewichtet würden.

## Konsequenzen

**Positiv**
- Ein durchgängiger TypeScript-Stack über Frontend und Backend; geteilte Typen reduzieren Integrationsfehler.
- Geringe Einarbeitung, schnelle Lieferfähigkeit, einheitliche Tooling-Kette.

**Negativ / zu beachten**
- Transaktionssicherheit für QS-01 muss **bewusst** umgesetzt und getestet werden (DB-Constraint + Transaktion + Konflikt-Tests), da NestJS dies nicht erzwingt.
- JVM-spezifische INNOQ-Erfahrung kommt nicht zum Tragen.

**Offene Folgeentscheidungen**
- ORM/Query-Layer (z. B. Prisma vs. TypeORM/Drizzle)
- Konkrete Bibliothek für die Entra-ID-/OIDC-Anbindung
