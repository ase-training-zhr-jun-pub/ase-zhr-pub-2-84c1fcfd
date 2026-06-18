import { describe, it, expect } from "vitest"
import {
  RAEUME,
  STANDORTE,
  raeumeFuerStandort,
  istVerfuegbar,
  belegteSlots,
  zeitZuMinuten,
  minutenZuZeit,
  type Buchung,
} from "@/lib/mock-data"

describe("Zeit-Helfer", () => {
  it("zeitZuMinuten und minutenZuZeit sind invers", () => {
    expect(zeitZuMinuten("09:30")).toBe(570)
    expect(minutenZuZeit(570)).toBe("09:30")
  })
})

describe("Stammdaten", () => {
  it("hat 8 Standorte und generierte Räume mit Standort-Präfix in der ID", () => {
    expect(STANDORTE).toHaveLength(8)
    expect(RAEUME.length).toBeGreaterThan(0)
    const berlin = raeumeFuerStandort("berlin")
    expect(berlin.length).toBeGreaterThan(0)
    berlin.forEach((r) => expect(r.id.startsWith("berlin-")).toBe(true))
  })
})

describe("belegteSlots", () => {
  it("ist deterministisch für gleiche Argumente", () => {
    const a = belegteSlots("berlin-test", "2026-06-17")
    const b = belegteSlots("berlin-test", "2026-06-17")
    expect(a).toEqual(b)
  })
})

describe("istVerfuegbar verhindert Doppelbuchung (QS-01)", () => {
  const raum = RAEUME[0]
  const datum = "2026-06-17"

  function freiesFenster(): { start: string; ende: string } {
    for (let m = 8 * 60; m + 30 <= 18 * 60; m += 30) {
      const start = minutenZuZeit(m)
      const ende = minutenZuZeit(m + 30)
      if (istVerfuegbar(raum.id, datum, start, ende, [])) return { start, ende }
    }
    throw new Error("kein freies Fenster gefunden")
  }

  it("eine überlappende Buchung macht denselben Slot unverfügbar", () => {
    const { start, ende } = freiesFenster()
    const buchung: Buchung = {
      id: "t1", raumId: raum.id, datum, start, ende,
      titel: "Workshop", gebuchtVon: "Mara Berger", eigene: true,
    }
    expect(istVerfuegbar(raum.id, datum, start, ende, [])).toBe(true)
    expect(istVerfuegbar(raum.id, datum, start, ende, [buchung])).toBe(false)
  })

  it("eine Buchung in Raum A beeinflusst die Verfügbarkeit von Raum B nicht", () => {
    const { start, ende } = freiesFenster()
    const buchung: Buchung = {
      id: "t2", raumId: raum.id, datum, start, ende,
      titel: "Workshop", gebuchtVon: "Mara Berger", eigene: true,
    }
    const andererRaum = RAEUME.find((r) => r.id !== raum.id)!
    expect(istVerfuegbar(andererRaum.id, datum, start, ende, [buchung])).toBe(
      istVerfuegbar(andererRaum.id, datum, start, ende, []),
    )
  })
})
