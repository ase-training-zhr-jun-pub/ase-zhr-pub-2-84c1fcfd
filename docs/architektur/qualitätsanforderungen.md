# Qualitätsanforderungen: Calvin

Dieses Dokument beschreibt die wichtigsten **Qualitätsszenarien** für Calvin, INNOQs internes Konferenzraum-Buchungssystem. Es umfasst fünf Basisszenarien (QS-01–QS-05) sowie drei aus einem Stakeholder-Interview abgeleitete Szenarien (QS-06–QS-08). Die Szenarien konkretisieren die Qualitätsziele aus der [Architekturdokumentation](../arc42/arc42.md) und leiten sich aus der [Produktvision](../produkt/produktvision.md) sowie der [Persona](../produkt/personas/innoq-mitarbeiter.md) ab. Begriffe folgen dem [Glossar](../produkt/glossar.md).

Jedes Szenario ist nach dem üblichen Schema beschrieben: **Quelle → Auslöser (Stimulus) → Artefakt → Umgebung → Reaktion → Messgröße**. Die Qualitätsmerkmale orientieren sich an ISO/IEC 25010.

## Qualitätsbaum (Priorisierung)

| Priorität | ID | Qualitätsmerkmal | Kurzbeschreibung |
|-----------|----|------------------|------------------|
| 1 (kritisch) | **QS-01** | Zuverlässigkeit / Datenintegrität | Keine Doppelbuchungen, auch bei gleichzeitigen Buchungen |
| 2 (hoch) | **QS-02** | Performance / Antwortzeit | Schnelle Verfügbarkeitsanzeige bei der Raumsuche |
| 3 (hoch) | **QS-03** | Benutzbarkeit / Erlernbarkeit | Erste Raumbuchung ohne Schulung |
| 4 (mittel) | **QS-04** | Verfügbarkeit (Betrieb) | System während der Kernarbeitszeit verfügbar |
| 5 (mittel) | **QS-05** | Änderbarkeit / Erweiterbarkeit | Neuer Standort bzw. Arbeitsplatzbuchung ergänzbar |
| 2 (hoch) | **QS-06** | Sicherheit / Zugriffsschutz | Anmeldung & Buchung nur für INNOQ-Mitarbeiter via SSO |
| 3 (hoch) | **QS-07** | Performance / Transparenz | Schnelle, transparente Buchungsübersicht eines Standorts |
| 4 (mittel) | **QS-08** | Robustheit / Fehlertoleranz | Buchung gelingt trotz kurzem Ausfall externer Dienste |

---

## QS-01 — Verhinderung von Doppelbuchungen

**Qualitätsmerkmal:** Zuverlässigkeit / Datenintegrität

| Aspekt | Beschreibung |
|--------|--------------|
| **Quelle** | Zwei INNOQ-Mitarbeiter |
| **Auslöser** | Beide senden innerhalb derselben Sekunde eine Raumbuchung für **denselben Konferenzraum** und **denselben Zeitraum** ab |
| **Artefakt** | Buchungslogik (Konfliktprüfung im Booking Service) |
| **Umgebung** | Normalbetrieb während der Kernarbeitszeit |
| **Reaktion** | Die erste vollständige Raumbuchung wird bestätigt; die zweite wird mit einer verständlichen Meldung abgelehnt und alternative freie Zeitfenster werden angeboten |
| **Messgröße** | In ≥ 99,9 % der konkurrierenden Fälle entsteht **keine Doppelbuchung**; die Ablehnung erfolgt innerhalb von 1 s |

**Motivation:** Die garantierte Verfügbarkeit eines gebuchten Raums ist das zentrale Versprechen von Calvin. Doppelbuchungen würden das Nutzervertrauen unmittelbar untergraben.

---

## QS-02 — Performance der Raumsuche

**Qualitätsmerkmal:** Performance / Antwortzeit

| Aspekt | Beschreibung |
|--------|--------------|
| **Quelle** | INNOQ-Mitarbeiter (z. B. Persona Mara Berger) |
| **Auslöser** | Suche nach verfügbaren Konferenzräumen an einem Standort für einen gewählten Zeitraum |
| **Artefakt** | Verfügbarkeitsanzeige (SPA + Booking Service) |
| **Umgebung** | Lastsituation mit bis zu 150 gleichzeitig aktiven Mitarbeitern |
| **Reaktion** | Die Ergebnisliste der verfügbaren Räume inkl. Verfügbarkeitsanzeige wird vollständig dargestellt |
| **Messgröße** | Antwortzeit ≤ 500 ms (p95) bis zur angezeigten Ergebnisliste |

**Motivation:** Die Vision verspricht eine „mühelose" Buchung. Mitarbeiter, die nur tageweise im Büro sind, müssen schnell und ohne Wartezeit einen Raum finden.

---

## QS-03 — Erlernbarkeit für neue Mitarbeiter

**Qualitätsmerkmal:** Benutzbarkeit / Erlernbarkeit

| Aspekt | Beschreibung |
|--------|--------------|
| **Quelle** | Neuer INNOQ-Mitarbeiter ohne vorherige Schulung |
| **Auslöser** | Erstmalige Nutzung von Calvin, um einen Konferenzraum zu buchen |
| **Artefakt** | Gesamte Benutzeroberfläche (Buchungs-Flow) |
| **Umgebung** | Erstkontakt, ohne Anleitung oder Support |
| **Reaktion** | Der Mitarbeiter findet selbstständig durch den Buchungs-Flow und schließt die Raumbuchung erfolgreich ab |
| **Messgröße** | Abschluss in ≤ 5 Minuten; ≥ 90 % der neuen Mitarbeiter schaffen die erste Buchung ohne Hilfe |

**Motivation:** Eine niedrige Einstiegshürde ist Voraussetzung für die angestrebte hohe Mitarbeiterakzeptanz und die in der Vision betonte Einfachheit.

---

## QS-04 — Verfügbarkeit während der Kernarbeitszeit

**Qualitätsmerkmal:** Verfügbarkeit (Betrieb)

| Aspekt | Beschreibung |
|--------|--------------|
| **Quelle** | Betrieb / Infrastruktur |
| **Auslöser** | Ein INNOQ-Mitarbeiter ruft Calvin während der Kernarbeitszeit (08:00–18:00 Uhr) auf |
| **Artefakt** | Calvin-Gesamtsystem (SPA + Booking Service) |
| **Umgebung** | Werktags, Kernarbeitszeit; ggf. Teilausfall einer Komponente |
| **Reaktion** | Das System ist erreichbar und funktionsfähig; nach einem Ausfall wird der Betrieb wiederhergestellt |
| **Messgröße** | Verfügbarkeit ≥ 98 % während 08:00–18:00 Uhr; Wiederherstellung (MTTR) ≤ 30 Minuten |

**Motivation:** Kurzzeitige Ausfälle sind über andere Kanäle kompensierbar, dennoch soll Calvin den Buchungsprozess in der Kernzeit verlässlich unterstützen.

---

## QS-05 — Erweiterbarkeit um Standorte und Arbeitsplatzbuchung

**Qualitätsmerkmal:** Änderbarkeit / Erweiterbarkeit

| Aspekt | Beschreibung |
|--------|--------------|
| **Quelle** | Entwicklungsteam |
| **Auslöser** | Ein neuer INNOQ-Standort (samt Konferenzräumen) wird ergänzt bzw. die geplante Arbeitsplatzbuchung wird hinzugefügt |
| **Artefakt** | Multi-Standort-Datenmodell und Buchungslogik |
| **Umgebung** | Entwicklungs-/Releasezeit, geplante Erweiterung |
| **Reaktion** | Die Erweiterung wird implementiert, getestet und ausgeliefert, ohne bestehende Funktionalität zu beeinträchtigen |
| **Messgröße** | Umsetzung innerhalb eines Release-Zyklus (≤ 2 Wochen); keine Regression in bestehenden Standorten |

**Motivation:** Calvin deckt heute 8 Standorte ab und soll laut Vision später um die Arbeitsplatzbuchung wachsen. Die Architektur muss solche Erweiterungen mit vertretbarem Aufwand zulassen.

---

## Erweiterung: Szenarien aus dem Interview

> **Interview-Kontext:** Die folgenden Szenarien (QS-06 bis QS-08) basieren auf einem Stakeholder-Interview mit den folgenden Festlegungen:
> - **Integration/Authentifizierung:** Zielbild ist **SSO (Okta)**; **kein** Kalender-Sync. Im Prototyp via **Basic-Auth ohne Passwörter** umgesetzt (siehe [ADR-003](adrs/ADR-003-basic-auth-statt-okta-im-prototyp.md)).
> - **Sichtbarkeit:** **Volle Transparenz** – alle INNOQ-Mitarbeiter sehen die Buchungen eines Standorts.
> - **Betriebslast:** bis zu **~50 gleichzeitige Nutzer**.
> - **Reaktivität:** Eine bestätigte Buchung ist **≤ 5 s** in der Übersicht sichtbar.
> - **Robustheit:** Ein kurzer Ausfall externer Dienste (Identity/Integration) darf die Buchung **nicht** blockieren.

Die Szenarien folgen dem Template **‹Environment› ‹Source› ‹Event› ‹Artifact› ‹Response› ‹Measure›** (siehe [arc42 §10](https://docs.arc42.org/section-10/)).

---

## QS-06 — Zugriffsschutz über INNOQ-SSO

**Qualitätsmerkmal:** Sicherheit / Zugriffsschutz

*Im Normalbetrieb meldet sich eine Person über INNOQ-SSO (Okta) an Calvin an. Nur Personen mit gültiger INNOQ-Identität erhalten Zugriff auf Suche und Buchung; alle anderen werden abgewiesen – bei gültigem Login in ≤ 2 s (p95).*

| Template | Beschreibung |
|----------|--------------|
| **Environment (Umgebung)** | Normalbetrieb, Anmeldeseite von Calvin |
| **Source (Quelle)** | Eine Person (INNOQ-Mitarbeiter oder Externer) |
| **Event (Auslöser)** | Anmeldung an Calvin über INNOQ-SSO (Okta/OIDC) |
| **Artifact (Artefakt)** | Authentifizierung & Autorisierung (SSO-Integration) |
| **Response (Reaktion)** | Gültige INNOQ-Identität erhält Zugriff; ohne gültige Identität erfolgt eine Abweisung ohne Zugriff auf Buchungsdaten |
| **Measure (Messgröße)** | 100 % der Buchungen stammen von authentifizierten INNOQ-Mitarbeitern; erfolgreicher SSO-Login ≤ 2 s (p95) |

**Motivation:** Calvin ist ein internes System; nur INNOQ-Mitarbeiter dürfen buchen und Buchungen einsehen. SSO vermeidet zusätzliche Passwörter und stützt sich auf die bestehende INNOQ-Identität.

> **Status (Prototyp):** Dieses Szenario ist im Prototyp **noch nicht erfüllt**. Statt Okta wird **Basic-Auth ohne Passwörter** genutzt (siehe [ADR-003](adrs/ADR-003-basic-auth-statt-okta-im-prototyp.md)); die Okta-Integration wird vor Produktion nachgeliefert. Erfasst als technische Schuld [TS-03](technische-schulden.md).

---

## QS-07 — Transparente Buchungsübersicht eines Standorts

**Qualitätsmerkmal:** Performance / Transparenz

*Im Normalbetrieb ruft ein INNOQ-Mitarbeiter die Buchungsübersicht eines Standorts auf der Calvin-Website auf. Die Buchungen sind in ≤ 300 ms für 95 % der Anfragen sichtbar und interaktiv (First Contentful Paint); eine eigene, gerade bestätigte Buchung erscheint dort ≤ 5 s.*

| Template | Beschreibung |
|----------|--------------|
| **Environment (Umgebung)** | Normalbetrieb, bis zu ~50 gleichzeitige Nutzer |
| **Source (Quelle)** | Ein INNOQ-Mitarbeiter (z. B. Persona Mara Berger) |
| **Event (Auslöser)** | Aufruf der Buchungsübersicht eines Standorts |
| **Artifact (Artefakt)** | Buchungsübersicht (SPA + Booking Service) |
| **Response (Reaktion)** | Die Buchungen des Standorts werden für alle Mitarbeiter sichtbar und interaktiv dargestellt |
| **Measure (Messgröße)** | Sichtbar & interaktiv (First Contentful Paint) ≤ 300 ms für 95 % der Anfragen; eigene bestätigte Buchung in der Übersicht ≤ 5 s |

**Motivation:** Das Vision-Ziel **Transparenz** verlangt, dass jeder Mitarbeiter sehen kann, welche Räume wann belegt sind. Die Übersicht muss dafür schnell und reaktiv sein.

---

## QS-08 — Buchung trotz Ausfall externer Dienste

**Qualitätsmerkmal:** Robustheit / Fehlertoleranz

*Während eines kurzzeitigen Ausfalls eines externen Dienstes (z. B. Identity-/Integrationsdienst) sendet ein bereits angemeldeter INNOQ-Mitarbeiter eine Raumbuchung ab. Die Buchung wird dennoch verarbeitet und bestätigt; abhängige Integrationsschritte werden nach Wiederkehr des Dienstes nachgezogen.*

| Template | Beschreibung |
|----------|--------------|
| **Environment (Umgebung)** | Kurzzeitiger Ausfall eines externen Dienstes, aktive Nutzersitzung |
| **Source (Quelle)** | Bereits angemeldeter INNOQ-Mitarbeiter |
| **Event (Auslöser)** | Absenden einer Raumbuchung während des Ausfalls |
| **Artifact (Artefakt)** | Buchungslogik, Sitzungs-/Token-Handling, entkoppelte Integration |
| **Response (Reaktion)** | Die Raumbuchung wird verbindlich bestätigt; die Sitzung bleibt gültig; ausstehende Integrationsschritte werden nach Wiederherstellung automatisch nachgeholt |
| **Measure (Messgröße)** | ≥ 99 % der Buchungen aktiver Sitzungen gelingen trotz Ausfall, ohne Datenverlust; Nachzug ≤ 5 min nach Wiederherstellung |

**Motivation:** Die Kernfunktion „Raum buchen" darf nicht von der Verfügbarkeit nachgelagerter Integrationen abhängen. Eine entkoppelte Verarbeitung hält Calvin auch bei kurzen Störungen nutzbar.
