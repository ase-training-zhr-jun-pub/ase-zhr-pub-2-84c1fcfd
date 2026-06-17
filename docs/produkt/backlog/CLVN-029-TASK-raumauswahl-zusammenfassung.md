---
Ticket-ID: CLVN-029
Type: Task
Story: CLVN-016
Status: TODO
---
# Raumauswahl-Zusammenfassung-Komponente

## Ziel

Eine neue Komponente `RaumauswahlZusammenfassung` erstellen, die nach der Raumauswahl Raumdetails und den gewählten Zeitraum übersichtlich darstellt.

## Scope

- Neue Komponente `frontend/src/components/raumauswahl-zusammenfassung.tsx` anlegen
- Props: ausgewählter Raum (Typ `Raum`) sowie Suchkriterien (Datum, Von, Bis aus `SuchKriterien`)
- Zeigt: Raumname, Standort, Kapazität, Ausstattung (via vorhandene `AusstattungBadges`-Komponente), Datum, Zeitraum (Von–Bis)
- Nutzt ShadCN `Card`-Komponente für das Layout
- Wiederverwendung von `frontend/src/components/ausstattung-badges.tsx`

## Betroffene Dateien

- `frontend/src/components/raumauswahl-zusammenfassung.tsx` (neu)
- Wiederverwendung: `frontend/src/components/ausstattung-badges.tsx`

## Akzeptanzkriterium

Die Komponente zeigt alle Pflichtfelder (Name, Standort, Kapazität, Ausstattung, Datum, Zeitraum) korrekt an, wenn sie mit einem Raum und Suchkriterien als Props befüllt wird.

## Zugehörige Story

[CLVN-016 – Raumauswahl bestätigen](/docs/produkt/backlog/CLVN-016-STORY-raumauswahl-bestaetigen.md)
