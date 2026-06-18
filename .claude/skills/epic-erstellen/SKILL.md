---
name: epic-erstellen
description: Erstellt aus einem Backbone-Item einer User-Story-Map ein einheitliches Epic im Backlog. Nutze diesen Skill, wenn aus einer User-Story-Map ein Epic, Backbone-Item-Epic oder Backlog-Ticket (CLVN-...-EPIC-...) erzeugt werden soll. Backbone-Item und User-Story-Map werden als Eingabe übergeben.
---

# Epic aus Backbone-Item erstellen

Erstelle aus einem **Backbone-Item** einer **User-Story-Map** ein einheitliches Epic. Das Backbone-Item entspricht dem Epic.

## Eingabe

Es werden zwei Angaben benötigt:
1. Das **Backbone-Item** (entspricht dem Epic).
2. Die **User-Story-Map** (Pfad zur Map-Datei unter `docs/produkt/user-story-maps/` oder deren Name).

Fehlt eine der beiden Angaben, frage nach, bevor du fortfährst.

## Vorgehen

1. **User-Story-Map lesen:** Lies die referenzierte User-Story-Map vollständig ein. Das Backbone-Item ist die Aktivität/Klammer; das Epic fasst die darunter liegenden User Storys zusammen.
2. **Ubiquitous Language:** Verwende durchgängig das Wording aus `docs/produkt/glossar.md`.
3. **Fortlaufende Ticketnummer bestimmen:** Sieh dir die vorhandenen Epics unter `docs/produkt/backlog/` an. Ermittle die höchste bereits vergebene `<NUMBER>` aus den Dateinamen `CLVN-<NUMBER>-EPIC-*` und vergib die **nächste freie** Nummer. **Keine doppelten Ticketnummern.** Beginne bei `1`, wenn noch kein Epic existiert.
4. **Datei anlegen:** Lege das Epic unter `docs/produkt/backlog/` ab. Dateiname einheitlich:

   ```
   CLVN-<NUMBER>-EPIC-<NAME>.md
   ```

   `<NAME>` leitet sich aus dem Backbone-Item ab (kebab-case bzw. CamelCase ohne Umlaute, einheitlich zu bestehenden Epics).

## Inhalt des Epics

- **Bezug:** Verlinke Produktvision, Persona, User-Story-Map und ggf. User Journey.
- **Epic-Statement:** Ein übergeordneter `Als … möchte ich … damit …`-Satz.
- **Zugehörige User Storys:** Eine **Liste der User-Story-Sätze** im Format `Als … möchte ich … damit …`, gruppiert nach den Aktivitäten/Schritten der User-Story-Map.

  > **Wichtig:** Es werden nur die **User-Story-Sätze** aufgelistet. Die einzelnen **User-Story-Tickets werden NICHT erstellt.**

- **Akzeptanzkriterien** auf Epic-Ebene.
- **Nicht im Umfang:** Die in der Map als `[Future]` markierten Punkte.

## Ausgabe

Nenne am Ende den vergebenen Ticketnamen (`CLVN-<NUMBER>-EPIC-<NAME>`) und den Dateipfad.

## Einheitlichkeit

Orientiere dich an Aufbau und Formatierung bestehender Epics unter `docs/produkt/backlog/` (z. B. `CLVN-1-EPIC-Raumbuchung.md`), damit alle Epics einheitlich aussehen.
