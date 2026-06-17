---
description: Erstellt aus einem Backbone-Item und einer User-Story-Map ein Epic im Backlog
argument-hint: <backbone-item> <pfad-zur-user-story-map>
---

# Epic erstellen

Erstelle ein Epic aus dem übergebenen Backbone-Item und der zugehörigen User-Story-Map.

## Eingabe

`$ARGUMENTS` enthält:
1. Das **Backbone-Item** (entspricht dem Epic).
2. Die **User-Story-Map** (Pfad zur Map-Datei unter `docs/produkt/user-story-maps/` oder deren Name).

Wenn eine der beiden Angaben fehlt, frage nach, bevor du fortfährst.

## Vorgehen

1. **User-Story-Map lesen:** Lies die referenzierte User-Story-Map vollständig ein. Das Backbone-Item ist die Aktivität/Klammer, das Epic fasst die zugehörigen User Storys zusammen.
2. **Ubiquitous Language:** Verwende durchgängig das Wording aus `docs/produkt/glossar.md`.
3. **Fortlaufende Ticketnummer bestimmen:** Sieh dir die vorhandenen Epics unter `docs/produkt/backlog/` an. Ermittle die höchste bereits vergebene `<NUMBER>` aus den Dateinamen `CLVN-<NUMBER>-EPIC-*` und vergib die **nächste freie** Nummer. **Keine doppelten Ticketnummern.** Beginne bei `1`, wenn noch kein Epic existiert.
4. **Datei anlegen:** Lege das Epic unter `docs/produkt/backlog/` ab. Dateiname einheitlich:

   ```
   CLVN-<NUMBER>-EPIC-<NAME>.md
   ```

   `<NAME>` leitet sich aus dem Backbone-Item ab (kebab-case, ohne Umlaute).

## Inhalt des Epics

- **Bezug:** Verlinke Produktvision, Persona, User-Story-Map und ggf. User Journey.
- **Epic-Statement:** Ein übergeordneter `Als … möchte ich … damit …`-Satz.
- **Zugehörige User Storys:** Eine **Liste der User-Story-Sätze** im Format `Als … möchte ich … damit …`, gruppiert nach den Aktivitäten/Schritten der User-Story-Map.

  > **Wichtig:** Es werden nur die **User-Story-Sätze** aufgelistet. Die einzelnen **User-Story-Tickets werden NICHT erstellt.**

- **Akzeptanzkriterien** auf Epic-Ebene.
- **Nicht im Umfang:** Die in der Map als `[Future]` markierten Punkte.

## Ausgabe

Nenne am Ende den vergebenen Ticketnamen (`CLVN-<NUMBER>-EPIC-<NAME>`) und den Dateipfad.
