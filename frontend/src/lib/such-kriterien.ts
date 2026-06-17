import { AKTUELLER_NUTZER, heuteISO } from "@/lib/mock-data"

export interface SuchKriterien {
  standort: string
  datum: string
  start: string
  ende: string
  personen: number
}

/** Liest die Suchkriterien aus URL-Parametern und füllt fehlende mit Defaults. */
export function leseKriterien(params: URLSearchParams): SuchKriterien {
  return {
    standort: params.get("standort") ?? AKTUELLER_NUTZER.standortId,
    datum: params.get("datum") ?? heuteISO(),
    start: params.get("start") ?? "09:00",
    ende: params.get("ende") ?? "10:00",
    personen: Number(params.get("personen") ?? "4"),
  }
}

export function kriterienQuery(k: SuchKriterien): string {
  return new URLSearchParams({
    standort: k.standort,
    datum: k.datum,
    start: k.start,
    ende: k.ende,
    personen: String(k.personen),
  }).toString()
}
