# ADR-003: Basic-Auth ohne Passwörter im Prototyp (Okta später)

**Status**: Akzeptiert
**Datum**: 2026-06-17

## Kontext

[QS-06](../qualitätsanforderungen.md) fordert einen Zugriffsschutz: Nur INNOQ-Mitarbeiter dürfen buchen und Buchungen einsehen. Das langfristige Zielbild ist eine **SSO-Integration über Okta**.

Für die Prototyping-Phase wollen wir jedoch **schnell mit verschiedenen Nutzern testen** und **keine Abhängigkeit zu einem Drittsystem** eingehen.

> Hinweis: Frühere Annahmen nannten Entra ID als Identity-Provider. Die aktuelle Team-Entscheidung legt **Okta** als Ziel-Identity-Provider fest; dieser ADR ist hierfür maßgeblich.

## Entscheidung

Im Prototyp wird **auf die Okta-Integration verzichtet**. Stattdessen kommt **Basic-Auth ohne Passwörter** zum Einsatz: Der Nutzername identifiziert den jeweiligen INNOQ-Mitarbeiter, ein Passwort wird nicht geprüft. Die **Okta-Integration wird nachgeliefert, sobald das System in Produktion geht**.

## Begründung

- **Keine Drittsystem-Abhängigkeit** – der Prototyp läuft eigenständig.
- **Schnelles Testen** als verschiedene Nutzer (einfacher Wechsel der Identität).
- Geringer Implementierungsaufwand, Fokus bleibt auf den Kern-Features.

## Konsequenzen

**Positiv**
- Sofort einsatzfähig, unabhängig, einfaches Durchspielen verschiedener Nutzerrollen.

**Negativ / zu beachten**
- **QS-06 ist im Prototyp NICHT erfüllt**: Ohne Passwort-/Identitätsprüfung besteht kein echter Zugriffsschutz und keine Authentizität der Nutzer → bewusste **technische Schuld**, siehe [technische Schulden](../technische-schulden.md) (TS-03).
- Basic-Auth ohne Passwörter ist **ausschließlich für den Prototyp** vertretbar und **nicht produktionstauglich**.
- Vor Produktivgang ist die **Okta-Integration zwingend nachzuliefern** (Erfüllung von QS-06).
