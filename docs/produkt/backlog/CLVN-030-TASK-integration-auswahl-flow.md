---
Ticket-ID: CLVN-030
Type: Task
Story: CLVN-016
Status: TODO
---
# Integration: Auswahl-Flow auf Räume-finden-Seite

## Ziel

Den Auswahl-State, das Zusammenfassungs-Panel und die "Bestätigen"-Navigation auf der `raeume-finden.tsx`-Seite einbauen und damit den vollständigen CLVN-016-Flow zusammenführen.

## Scope

- State `ausgewaehlterRaum: Raum | null` in `raeume-finden.tsx` einführen
- `RaumKarte`-Liste übergibt `selected` und `onSelect`-Props (aus CLVN-028)
- `RaumauswahlZusammenfassung` (aus CLVN-029) wird eingeblendet, sobald ein Raum ausgewählt ist
- "Bestätigen"-Button in der Zusammenfassung navigiert zu `/buchen/:raumId?[params]`
- Auswahl kann geändert werden: Klick auf andere Karte wechselt die Auswahl; Button zum expliziten Abbrechen setzt Auswahl zurück
- URL-Parameter aus `SuchKriterien` (Datum, Von, Bis, Standort) werden korrekt an den Buchungsschritt weitergegeben

## Betroffene Dateien

- `frontend/src/pages/raeume-finden.tsx`

## Akzeptanzkriterium

Vollständiger Flow funktioniert: Raum anklicken → Raum wird hervorgehoben + Zusammenfassung erscheint → "Bestätigen" klicken → Weiterleitung zu `/buchen/:raumId?[params]`. Auswahl lässt sich vor der Bestätigung noch ändern.

## Abhängigkeiten

- CLVN-028 (RaumKarte Auswahlzustand) muss fertig sein
- CLVN-029 (Zusammenfassungs-Komponente) muss fertig sein

## Zugehörige Story

[CLVN-016 – Raumauswahl bestätigen](/docs/produkt/backlog/CLVN-016-STORY-raumauswahl-bestaetigen.md)
