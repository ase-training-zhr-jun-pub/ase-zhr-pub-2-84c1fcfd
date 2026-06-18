# Technische Schulden: Calvin

Dieses Dokument erfasst bewusst eingegangene **technische Schulden** des Calvin-Systems – also Vereinfachungen der Prototyping-Phase, die vor Produktivgang aufzulösen sind. Jede Schuld verweist auf die zugrunde liegende Entscheidung (ADR) bzw. die betroffene [Qualitätsanforderung](qualitätsanforderungen.md).

## Überblick

| ID | Technische Schuld | Betroffen | Bezug | Priorität |
|----|-------------------|-----------|-------|-----------|
| **TS-01** | In-Memory-Persistenz statt PostgreSQL | QS-01 | [ADR-001 Technologie-Stack](adrs/ADR-001-technologie-stack-fuer-booking-service.md) | Hoch |
| **TS-02** | Ressourcen-Mock-Daten redundant im Booking Service | Konsistenz | [ADR-002 Ressourcen in der SPA](adrs/ADR-002-ressourcen-daten-in-der-spa.md) | Mittel |
| **TS-03** | Basic-Auth ohne Passwörter statt Okta/SSO | QS-06 | [ADR-003 Basic-Auth statt Okta](adrs/ADR-003-basic-auth-statt-okta-im-prototyp.md) | Hoch |
| **TS-04** | SPA nutzt lokale Mock-Daten statt der Booking-API | QS-01, Integration | ADR-001 (Booking Service) | Mittel |
| **TS-05** | Frontend-Bundle > 500 kB ohne Code-Splitting | QS-02, QS-07 | – | Niedrig |
| **TS-06** | Inkonsistente ADR-Ablage und Dubletten der Qualitätsszenarien | Wartbarkeit Doku | – | Niedrig |

---

## TS-01 — In-Memory-Persistenz statt PostgreSQL

**Beschreibung:** Der Booking Service hält Buchungen aktuell nur im Arbeitsspeicher; bei einem Neustart gehen sie verloren. Die in [ADR-001](adrs/ADR-001-technologie-stack-fuer-booking-service.md) vorgesehene PostgreSQL-Anbindung fehlt noch.

**Auswirkung:** Die produktive Absicherung der **Doppelbuchungsfreiheit (QS-01)** über **Unique-Constraint + Datenbank-Transaktion** ist nicht vorhanden. Die Konfliktprüfung erfolgt derzeit nur in der Service-Logik und ist bei mehreren Instanzen nicht ausreichend.

**Geplante Auflösung:** PostgreSQL anbinden (Folge-ADR ORM, z. B. Prisma vs. Drizzle), Unique-Constraint auf `(raumId, datum, zeitfenster)` und transaktionale Buchung.

---

## TS-02 — Ressourcen-Mock-Daten redundant im Booking Service

**Beschreibung:** Laut [ADR-002](adrs/ADR-002-ressourcen-daten-in-der-spa.md) liegen Standorte, Räume und Ausstattungen als Mock-Daten in der SPA, und der Booking Service arbeitet **nur mit IDs**. Das aus dem NestJS-Gerüst entstandene Backend enthält jedoch noch eigene Mock-Daten für Standorte und Räume.

**Auswirkung:** Redundante Stammdaten an zwei Stellen → Inkonsistenzrisiko (z. B. abweichende Raum-IDs zwischen SPA und Backend).

**Geplante Auflösung:** Ressourcen-Stammdaten und die zugehörigen Endpunkte/Module aus dem Booking Service entfernen; der Service prüft Raumbezüge nur noch ID-basiert. (Alternativ später echter Ressource-Service.)

---

## TS-03 — Basic-Auth ohne Passwörter statt Okta/SSO

**Beschreibung:** Gemäß [ADR-003](adrs/ADR-003-basic-auth-statt-okta-im-prototyp.md) verzichtet der Prototyp auf die Okta-Integration und nutzt Basic-Auth ohne Passwörter (Nutzername ohne Passwortprüfung).

**Auswirkung:** **QS-06 (Zugriffsschutz) ist nicht erfüllt** – es gibt keinen echten Schutz und keine Authentizität der Nutzer. Nur für den Prototyp vertretbar.

**Geplante Auflösung:** Okta-Integration (SSO/OIDC) vor Produktivgang nachliefern; Basic-Auth entfernen.

---

## TS-04 — SPA nutzt lokale Mock-Daten statt der Booking-API

**Beschreibung:** Der Frontend-Prototyp verwaltet Buchungen aktuell lokal (Zustand im Browser, `localStorage`) und ruft den Booking Service noch nicht auf.

**Auswirkung:** Buchungen werden nicht serverseitig persistiert; die zentrale Doppelbuchungsprüfung des Booking Service (QS-01) wird im Zusammenspiel noch nicht genutzt.

**Geplante Auflösung:** SPA an die REST-API des Booking Service anbinden (`/api/buchungen`, `/api/buchungen/verfuegbarkeit`).

---

## TS-05 — Frontend-Bundle > 500 kB ohne Code-Splitting

**Beschreibung:** Der Produktions-Build der SPA liefert ein einzelnes JS-Bundle > 500 kB (Vite-Warnung), ohne routenbasiertes Code-Splitting.

**Auswirkung:** Höhere initiale Ladezeit; potenziell relevant für die schnellen Antwortzeiten aus QS-02/QS-07.

**Geplante Auflösung:** Routen per `lazy`/dynamischem `import()` aufteilen; ggf. Vendor-Chunks konfigurieren.

---

## TS-06 — Inkonsistente ADR-Ablage und Dubletten der Qualitätsszenarien

**Beschreibung:** ADRs liegen in zwei Verzeichnissen (`docs/arc42/adrs/` und `docs/architektur/adrs/`), beide mit einer „ADR-001". Zusätzlich existieren die Qualitätsszenarien QS-01–QS-05 sowohl inline in `arc42.md` als auch (aktueller) in `qualitätsanforderungen.md`, teils mit abweichenden Details (Persona-Name, Standortbezeichnung).

**Auswirkung:** Erschwerte Wartbarkeit, Gefahr widersprüchlicher Aussagen.

**Geplante Auflösung:** ADR-Ablage und -Nummerierung vereinheitlichen; die Qualitätsszenarien nur an einer Stelle führen und aus `arc42.md` darauf verlinken.
