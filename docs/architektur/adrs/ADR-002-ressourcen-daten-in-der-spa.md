# ADR-002: Ressourcen-Daten in der SPA (kein eigener Ressource-Service)

**Status**: Akzeptiert
**Datum**: 2026-06-17

## Kontext

Calvin benötigt Stammdaten zu den buchbaren Ressourcen: **Standorte**, **Konferenzräume** und deren **Ausstattung**. Es war zu entscheiden, ob diese Daten von einem eigenen *Ressource-Service* verwaltet werden oder direkt in der SPA liegen.

Für die Prototyping-Phase sind diese Stammdaten statisch und ändern sich nicht zur Laufzeit.

## Entscheidung

Es gibt **keinen eigenen Ressource-Service**. Die Ressourcen-Stammdaten (Standorte, Räume, Ausstattungen) werden als **Mock-Daten in der SPA** hinterlegt (`frontend/src/lib/mock-data.ts`). Der **Booking Service arbeitet ausschließlich mit den IDs** aus diesen Mock-Daten (`standortId`, `raumId`) und kennt selbst keine Ressourcen-Stammdaten.

## Begründung

- Geringere Komplexität: kein zusätzlicher Service, keine zusätzliche Datenhaltung für den Prototyp.
- Höhere Geschwindigkeit in der Prototyping-Phase; Ressourcen sind aktuell statisch.
- Klare Verantwortlichkeit: Die SPA zeigt Ressourcen an, der Booking Service kümmert sich nur um Buchungen (referenziert Ressourcen über IDs).

## Konsequenzen

**Positiv**
- Schnelle Iteration ohne zusätzliche Service-/DB-Infrastruktur.
- Die SPA bleibt eigenständig lauffähig (Anzeige der Räume ohne Backend).

**Negativ / zu beachten**
- Der Booking Service kann die **Existenz/Korrektheit einer Raum-ID nicht autoritativ** prüfen – er vertraut den von der SPA gelieferten IDs.
- Hält das Backend (z. B. aus dem Gerüst) noch eigene Ressourcen-Mock-Daten, entsteht **Redundanz/Inkonsistenzrisiko** → siehe [technische Schulden](../technische-schulden.md) (TS-02).
- Eine spätere Auslagerung in einen echten Ressource-Service (inkl. Pflege-Oberfläche) bleibt möglich, ist aber bewusst aufgeschoben.
