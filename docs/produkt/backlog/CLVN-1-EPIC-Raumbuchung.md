# Epic: Raumbuchung

## Bezug

- **Produktvision:** [Calvin](../../produkt/produktvision.md) – „Mühelos den passenden Raum finden und buchen – an jedem INNOQ-Standort."
- **Persona:** [INNOQ-Mitarbeiter](../../produkt/personas/innoq-mitarbeiter.md)
- **User Story Map:** [Raum buchen](../../produkt/user-story-maps/raumbuchung.md)
- **User Journey:** [Einen Raum buchen](../../produkt/user-journeys/raumbuchung.md)

## Epic-Statement

> Als **INNOQ-Mitarbeiter** möchte ich an jedem **Standort** einen passenden **Konferenzraum** finden und verbindlich buchen, damit ich mich darauf verlassen kann, dass der Raum zur gebuchten Zeit tatsächlich frei ist – ohne **Doppelbuchungen**.

## Ziel

Dieses Epic umfasst den durchgängigen Ablauf der **Raumbuchung** im MVP: vom Auswählen des **Standorts** über das Finden eines verfügbaren **Konferenzraums** und das Prüfen der **Verfügbarkeit** für einen Zeitraum bis zur bestätigten Buchung und deren Übersicht. Die **Verfügbarkeitsanzeige** verhindert dabei zuverlässig **Doppelbuchungen**.

## User Storys (MVP)

> Hinweis: Hier werden nur die User-Story-Sätze aufgelistet. Die einzelnen Tickets werden noch **nicht** erstellt.

### Räume finden

- Als INNOQ-Mitarbeiter möchte ich einen der acht **Standorte** auswählen, damit ich nur dort vorhandene Konferenzräume sehe.
- Als INNOQ-Mitarbeiter möchte ich die Konferenzräume am gewählten Standort sehen, damit ich einen passenden Raum auswählen kann.
- Als INNOQ-Mitarbeiter möchte ich die Details eines Konferenzraums (Kapazität, **Ausstattung**) sehen, damit ich den passenden Raum für meinen Anlass finde.

### Auswahl treffen

- Als INNOQ-Mitarbeiter möchte ich das gewünschte Datum festlegen, damit ich für den richtigen Tag buche.
- Als INNOQ-Mitarbeiter möchte ich Start- und Endzeit angeben, damit der Raum für genau diesen Zeitraum reserviert wird.
- Als INNOQ-Mitarbeiter möchte ich für den gewählten Zeitraum die **Verfügbarkeit** sehen, inklusive bereits belegter Zeitfenster, damit ich nur freie Räume buche.
- Als INNOQ-Mitarbeiter möchte ich **Ausstattung** und Kapazität mit meinen Anforderungen (Anlass, Teilnehmerzahl) abgleichen, damit der Raum wirklich passt.

### Raum buchen

- Als INNOQ-Mitarbeiter möchte ich meine Raumauswahl bestätigen, damit ich die Buchung vor dem Absenden überprüfen kann.
- Als INNOQ-Mitarbeiter möchte ich die **Raumbuchung** absenden, damit der Raum verbindlich für mich reserviert ist.
- Als INNOQ-Mitarbeiter möchte ich eine Bestätigung erhalten, damit ich sicher bin, dass die Buchung erfolgreich war.

### Buchungen verwalten

- Als INNOQ-Mitarbeiter möchte ich die Seite „Meine Buchungen" öffnen, damit ich meine Reservierungen wiederfinde.
- Als INNOQ-Mitarbeiter möchte ich eine Übersicht aller meiner Raumbuchungen sehen, damit ich meine Termine im Blick behalte.

## Akzeptanzkriterien (Epic-Ebene)

- Ein INNOQ-Mitarbeiter kann den Ablauf von der Standortauswahl bis zur Buchungsbestätigung vollständig durchlaufen.
- Bereits belegte Zeitfenster werden in der **Verfügbarkeitsanzeige** kenntlich gemacht; eine Buchung auf einem belegten Zeitfenster ist nicht möglich (**keine Doppelbuchung**).
- Eine erfolgreiche **Raumbuchung** erscheint unmittelbar unter „Meine Buchungen".
- Alle acht **Standorte** sind auswählbar.

## Nicht im Umfang (Future)

Aus der User Story Map als `[Future]` markiert und damit **nicht** Teil dieses Epics:

- Bedarf identifizieren: Kalender einsehen, Bedarf erkennen, Zeitfenster festlegen, Teilnehmerzahl bestimmen
- Räume nach Kapazität / Ausstattung filtern
- Alternative Zeitfenster anzeigen
- Buchungsnotiz und Meetingtitel hinzufügen
- Einzelne Buchung im Detail ansehen, exportieren/teilen, stornieren, ändern/verschieben
- **Arbeitsplatzbuchung** (spätere Produktphase)

## Offene Fragen

- Werden Buchungen nur clientseitig angezeigt oder gibt es Benachrichtigungen (z. B. E-Mail/Kalender)?
- Wie wird mit gleichzeitigen Buchungsversuchen auf denselben Raum/Zeitraum umgegangen (Konfliktbehandlung)?
- Gibt es Authentifizierung/Identifikation des INNOQ-Mitarbeiters bereits im MVP?
