---
Ticket-ID: CLVN-028
Type: Task
Story: CLVN-016
Status: TODO
---
# RaumKarte: Auswahlzustand

## Ziel

Die `RaumKarte`-Komponente um einen `selected`-Zustand erweitern, sodass ein ausgewählter Raum visuell hervorgehoben wird und die Karte eine `onSelect`-Callback-Funktion unterstützt.

## Scope

- Neues optionales Prop `selected?: boolean` an `RaumKarte` hinzufügen
- Neues optionales Prop `onSelect?: () => void` an `RaumKarte` hinzufügen
- Visuelles Highlighting bei `selected === true` (z.B. farbiger Border, Hintergrundton via Tailwind)
- Klick auf die Karte löst `onSelect` aus
- Nur verfügbare Räume sind auswählbar (belegte Räume ignorieren den Klick)

## Betroffene Dateien

- `frontend/src/components/raum-karte.tsx`

## Akzeptanzkriterium

Die `RaumKarte`-Komponente lässt sich per Prop als ausgewählt darstellen und ruft `onSelect` beim Klick auf. Der Auswahlzustand ist visuell klar erkennbar.

## Zugehörige Story

[CLVN-016 – Raumauswahl bestätigen](/docs/produkt/backlog/CLVN-016-STORY-raumauswahl-bestaetigen.md)
