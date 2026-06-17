---
name: user-story-erstellen
description: Erstellt aus der Liste der User Storys in einem Epic einheitliche User-Story-Tickets im Backlog. Nutze diesen Skill, wenn aus einem Epic die zugehörigen User-Story-Tickets, Story-Tickets oder Backlog-Tickets (CLVN-...-STORY-...) erzeugt werden sollen. Das Epic wird als Eingabe übergeben.
---

# User-Story-Tickets aus einem Epic erstellen

Erstelle aus der Liste der User-Story-Sätze in einem Epic einheitliche **User-Story-Tickets** im Backlog.

## Eingabe

`$ARGUMENTS` enthält das **Epic** (Pfad zur Datei unter `docs/produkt/backlog/` oder dessen Ticketname, z. B. `CLVN-1-EPIC-Raumbuchung`).

Fehlt die Angabe, frage nach, bevor du fortfährst.

## Vorgehen

1. **Epic lesen:** Lies das übergebene Epic vollständig ein und entnimm die aufgelisteten **User-Story-Sätze** (`Als … möchte ich … damit …`).
2. **Offene Storys eigenständig ermitteln:** Prüfe unter `docs/produkt/backlog/`, für welche User Storys aus dem Epic noch **kein** `CLVN-<NUMBER>-STORY-*`-Ticket existiert. Erstelle Tickets nur für die **noch nicht** umgesetzten User Storys (keine Duplikate).
3. **Ubiquitous Language:** Verwende durchgängig das Wording aus `docs/produkt/glossar.md`.
4. **Fortlaufende Ticketnummer bestimmen:** Ermittle die höchste bereits vergebene `<NUMBER>` über **alle** Tickets unter `docs/produkt/backlog/` (sowohl `CLVN-<NUMBER>-EPIC-*` als auch `CLVN-<NUMBER>-STORY-*`) und vergib fortlaufend die jeweils **nächste freie** Nummer. **Keine doppelten Ticketnummern** über alle Ticketarten hinweg.
5. **Tickets anlegen:** Lege je User-Story-Ticket eine Datei unter `docs/produkt/backlog/` an. Dateiname einheitlich:

   ```
   CLVN-<NUMBER>-STORY-<NAME>.md
   ```

   `<NAME>` leitet sich aus der User Story ab (einheitlich zu bestehenden Tickets, ohne Umlaute).

## Inhalt eines User-Story-Tickets

- **User Story:** Der vollständige Satz `Als … möchte ich … damit …`.
- **Beschreibung:** Kurze Beschreibung/Kontext der User Story.
- **Akzeptanzkriterien:** Überprüfbare Kriterien, wann die Story erfüllt ist (z. B. als Liste oder Given/When/Then).
- **Definition of Done (DoD):** Was erfüllt sein muss, damit das Ticket als fertig gilt.
- **Epic:** Verlinkung auf das zugehörige Epic (`CLVN-<NUMBER>-EPIC-<NAME>`).

## Ausgabe

Liste am Ende alle neu angelegten Tickets (`CLVN-<NUMBER>-STORY-<NAME>`) mit Dateipfad auf und nenne, welche Storys bereits Tickets hatten und daher übersprungen wurden.

## Einheitlichkeit

Orientiere dich an Aufbau und Formatierung bestehender Tickets unter `docs/produkt/backlog/`, damit alle Tickets einheitlich aussehen.
