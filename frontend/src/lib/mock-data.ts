// Zentrale Mock-Daten für den Calvin-Frontend-Prototyp.
// Kein Backend — alle Daten werden hier gemockt (siehe .claude/rules/frontend/prototyp-scope.md).

import {
  Monitor,
  PenSquare,
  Video,
  Tv,
  Presentation,
  Phone,
  Wifi,
  Accessibility,
  type LucideIcon,
} from "lucide-react"

// ---------------------------------------------------------------------------
// Typen (Ubiquitous Language aus docs/produkt/glossar.md)
// ---------------------------------------------------------------------------

export type AusstattungKey =
  | "beamer"
  | "whiteboard"
  | "videokonferenz"
  | "tv"
  | "flipchart"
  | "telefon"
  | "wlan"
  | "barrierefrei"

export interface AusstattungInfo {
  key: AusstattungKey
  label: string
  icon: LucideIcon
}

export interface Standort {
  id: string
  name: string
  land: "DE" | "CH"
}

export interface Konferenzraum {
  id: string
  name: string
  standortId: string
  kapazitaet: number
  etage: number
  ausstattung: AusstattungKey[]
  beschreibung: string
}

export interface Buchung {
  id: string
  raumId: string
  /** ISO-Datum YYYY-MM-DD */
  datum: string
  /** HH:mm */
  start: string
  /** HH:mm */
  ende: string
  titel: string
  notiz?: string
  gebuchtVon: string
  /** true = Buchung der aktuellen Persona (Mara) */
  eigene: boolean
}

// ---------------------------------------------------------------------------
// Aktuelle Persona
// ---------------------------------------------------------------------------

export const AKTUELLER_NUTZER = {
  name: "Mara Berger",
  initialen: "MB",
  rolle: "Senior Consultant",
  standortId: "berlin",
}

// ---------------------------------------------------------------------------
// Ausstattung
// ---------------------------------------------------------------------------

export const AUSSTATTUNG: Record<AusstattungKey, AusstattungInfo> = {
  beamer: { key: "beamer", label: "Beamer", icon: Presentation },
  whiteboard: { key: "whiteboard", label: "Whiteboard", icon: PenSquare },
  videokonferenz: { key: "videokonferenz", label: "Videokonferenz", icon: Video },
  tv: { key: "tv", label: "TV / Display", icon: Tv },
  flipchart: { key: "flipchart", label: "Flipchart", icon: Monitor },
  telefon: { key: "telefon", label: "Telefon", icon: Phone },
  wlan: { key: "wlan", label: "WLAN", icon: Wifi },
  barrierefrei: { key: "barrierefrei", label: "Barrierefrei", icon: Accessibility },
}

export const ALLE_AUSSTATTUNGEN = Object.values(AUSSTATTUNG)

// ---------------------------------------------------------------------------
// Standorte (alle 8 echten INNOQ-Standorte)
// ---------------------------------------------------------------------------

export const STANDORTE: Standort[] = [
  { id: "monheim", name: "Monheim am Rhein", land: "DE" },
  { id: "berlin", name: "Berlin", land: "DE" },
  { id: "hamburg", name: "Hamburg", land: "DE" },
  { id: "koeln", name: "Köln", land: "DE" },
  { id: "muenchen", name: "München", land: "DE" },
  { id: "offenbach", name: "Offenbach", land: "DE" },
  { id: "zuerich", name: "Zürich", land: "CH" },
  { id: "baar", name: "Baar", land: "CH" },
]

export function standortName(id: string): string {
  return STANDORTE.find((s) => s.id === id)?.name ?? id
}

// ---------------------------------------------------------------------------
// Konferenzräume — generiert aus Namens-Pools (Informatik-Pioniere)
// ---------------------------------------------------------------------------

const RAUM_NAMEN = [
  "Turing", "Lovelace", "Hopper", "Knuth", "Dijkstra", "Liskov",
  "Torvalds", "Ritchie", "Hamilton", "Neumann", "Curie", "Engelbart",
  "Wirth", "Backus", "Codd", "Berners-Lee", "Babbage", "Kay",
  "Boole", "Shannon", "Perlis", "Allen", "Cerf", "Goldberg",
  "Lamport", "Floyd", "Iverson", "Naur", "Milner", "Thompson",
  "Hoare", "Stallman",
]

const AUSSTATTUNG_VARIANTEN: AusstattungKey[][] = [
  ["beamer", "whiteboard", "videokonferenz", "wlan"],
  ["tv", "videokonferenz", "wlan", "telefon"],
  ["whiteboard", "flipchart", "wlan"],
  ["beamer", "whiteboard", "wlan", "barrierefrei"],
  ["tv", "whiteboard", "videokonferenz", "wlan", "telefon"],
  ["flipchart", "whiteboard", "wlan"],
]

const KAPAZITAETEN = [2, 4, 4, 6, 8, 10, 12, 16, 20]

// einfacher deterministischer Hash, damit Daten bei jedem Render stabil sind
function hash(str: string): number {
  let h = 2166136261
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return Math.abs(h)
}

function buildRaeume(): Konferenzraum[] {
  const raeume: Konferenzraum[] = []
  let nameIndex = 0
  for (const standort of STANDORTE) {
    const anzahl = 3 + (hash(standort.id) % 3) // 3–5 Räume je Standort
    for (let i = 0; i < anzahl; i++) {
      const name = RAUM_NAMEN[nameIndex % RAUM_NAMEN.length]
      nameIndex++
      const seed = hash(`${standort.id}-${name}`)
      const kapazitaet = KAPAZITAETEN[seed % KAPAZITAETEN.length]
      const ausstattung = AUSSTATTUNG_VARIANTEN[seed % AUSSTATTUNG_VARIANTEN.length]
      raeume.push({
        id: `${standort.id}-${name.toLowerCase()}`,
        name,
        standortId: standort.id,
        kapazitaet,
        etage: seed % 4,
        ausstattung,
        beschreibung: `Konferenzraum „${name}" am Standort ${standort.name} mit Platz für ${kapazitaet} Personen.`,
      })
    }
  }
  return raeume
}

export const RAEUME: Konferenzraum[] = buildRaeume()

export function raumById(id: string): Konferenzraum | undefined {
  return RAEUME.find((r) => r.id === id)
}

export function raeumeFuerStandort(standortId: string): Konferenzraum[] {
  return RAEUME.filter((r) => r.standortId === standortId)
}

export function raumCountProStandort(): Record<string, number> {
  return RAEUME.reduce<Record<string, number>>((acc, r) => {
    acc[r.standortId] = (acc[r.standortId] ?? 0) + 1
    return acc
  }, {})
}

// ---------------------------------------------------------------------------
// Belegung / Verfügbarkeit
// ---------------------------------------------------------------------------

export const OEFFNUNG_START = 8 // 08:00
export const OEFFNUNG_ENDE = 18 // 18:00

export function zeitZuMinuten(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number)
  return h * 60 + m
}

export function minutenZuZeit(min: number): string {
  const h = Math.floor(min / 60)
  const m = min % 60
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`
}

const MEETING_TITEL = [
  "Team-Sync", "Kunden-Workshop", "Sprint Review", "Architektur-Runde",
  "1:1", "Onboarding", "Retrospektive", "Pairing", "Design-Session",
]

/** Deterministisch erzeugte Fremd-Belegungen für einen Raum an einem Tag. */
export function belegteSlots(
  raumId: string,
  datumISO: string,
): { start: string; ende: string; titel: string }[] {
  const seed = hash(`${raumId}|${datumISO}`)
  const anzahl = seed % 4 // 0–3 belegte Slots
  const slots: { start: string; ende: string; titel: string }[] = []
  let cursor = OEFFNUNG_START * 60 + (seed % 2) * 30
  for (let i = 0; i < anzahl; i++) {
    const s = hash(`${raumId}|${datumISO}|${i}`)
    cursor += (s % 3) * 30 // Lücke
    const dauer = (1 + (s % 3)) * 30 // 30–90 min
    const start = cursor
    const ende = start + dauer
    if (ende > OEFFNUNG_ENDE * 60) break
    slots.push({
      start: minutenZuZeit(start),
      ende: minutenZuZeit(ende),
      titel: MEETING_TITEL[s % MEETING_TITEL.length],
    })
    cursor = ende + 30
  }
  return slots
}

/** Prüft, ob ein Raum für [start, ende) am gegebenen Tag frei ist. */
export function istVerfuegbar(
  raumId: string,
  datumISO: string,
  start: string,
  ende: string,
  zusaetzlicheBuchungen: Buchung[] = [],
): boolean {
  const s = zeitZuMinuten(start)
  const e = zeitZuMinuten(ende)
  const belegt = [
    ...belegteSlots(raumId, datumISO),
    ...zusaetzlicheBuchungen
      .filter((b) => b.raumId === raumId && b.datum === datumISO)
      .map((b) => ({ start: b.start, ende: b.ende })),
  ]
  return !belegt.some((slot) => {
    const bs = zeitZuMinuten(slot.start)
    const be = zeitZuMinuten(slot.ende)
    return s < be && e > bs // Überlappung
  })
}

// ---------------------------------------------------------------------------
// Datum-Helfer
// ---------------------------------------------------------------------------

export function toISODate(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate(),
  ).padStart(2, "0")}`
}

export function formatDatumLang(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number)
  const date = new Date(y, m - 1, d)
  return date.toLocaleDateString("de-DE", {
    weekday: "short",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  })
}

export function heuteISO(): string {
  return toISODate(new Date())
}

// ---------------------------------------------------------------------------
// Vorhandene eigene Buchungen (Seed für „Meine Buchungen")
// ---------------------------------------------------------------------------

function tagPlus(tage: number): string {
  const d = new Date()
  d.setDate(d.getDate() + tage)
  return toISODate(d)
}

// Echte, generierte Räume referenzieren (Namen werden dynamisch vergeben)
const _berlin = raeumeFuerStandort("berlin")
const _hamburg = raeumeFuerStandort("hamburg")

export const SEED_BUCHUNGEN: Buchung[] = [
  {
    id: "b-seed-1",
    raumId: _berlin[0]?.id ?? RAEUME[0].id,
    datum: tagPlus(0),
    start: "11:00",
    ende: "12:00",
    titel: "Architektur-Workshop Kunde X",
    notiz: "Bitte Stuhlkreis vorbereiten",
    gebuchtVon: AKTUELLER_NUTZER.name,
    eigene: true,
  },
  {
    id: "b-seed-2",
    raumId: _hamburg[0]?.id ?? RAEUME[0].id,
    datum: tagPlus(1),
    start: "14:00",
    ende: "15:30",
    titel: "Team-Sync",
    gebuchtVon: AKTUELLER_NUTZER.name,
    eigene: true,
  },
  {
    id: "b-seed-3",
    raumId: _berlin[1]?.id ?? RAEUME[0].id,
    datum: tagPlus(-3),
    start: "11:00",
    ende: "12:00",
    titel: "Sprint Review",
    gebuchtVon: AKTUELLER_NUTZER.name,
    eigene: true,
  },
]
