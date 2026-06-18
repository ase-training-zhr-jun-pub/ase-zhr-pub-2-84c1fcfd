import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { RaumauswahlZusammenfassung } from "@/components/raumauswahl-zusammenfassung"
import type { Konferenzraum } from "@/lib/mock-data"
import type { SuchKriterien } from "@/lib/such-kriterien"

const testRaum: Konferenzraum = {
  id: "berlin-turing",
  name: "Turing",
  standortId: "berlin",
  kapazitaet: 10,
  etage: 3,
  ausstattung: ["beamer", "wlan"],
  beschreibung: "Testraum",
}

const testKriterien: SuchKriterien = {
  standort: "berlin",
  datum: "2026-06-18",
  start: "10:00",
  ende: "11:30",
  personen: 6,
}

function renderKomponente(
  onBestaetigen = vi.fn(),
  onAuswahlAendern = vi.fn(),
) {
  return render(
    <RaumauswahlZusammenfassung
      raum={testRaum}
      kriterien={testKriterien}
      onBestaetigen={onBestaetigen}
      onAuswahlAendern={onAuswahlAendern}
    />,
  )
}

describe("RaumauswahlZusammenfassung", () => {
  it("zeigt Raumname, Standort und Kapazität an", () => {
    renderKomponente()
    expect(screen.getByText("Turing")).toBeInTheDocument()
    expect(screen.getByText(/Berlin/)).toBeInTheDocument()
    expect(screen.getByText(/10 Personen/)).toBeInTheDocument()
  })

  it("zeigt Datum und Zeitraum an", () => {
    renderKomponente()
    // Datum deutsch formatiert: Donnerstag, 18. Juni 2026
    expect(screen.getByText(/18\. Juni 2026/)).toBeInTheDocument()
    expect(screen.getByText(/10:00\s*–\s*11:30/)).toBeInTheDocument()
  })

  it("zeigt die Ausstattungs-Badges an", () => {
    renderKomponente()
    expect(screen.getByText("Beamer")).toBeInTheDocument()
    expect(screen.getByText("WLAN")).toBeInTheDocument()
  })

  it("ruft onBestaetigen beim Klick auf Raum bestätigen auf", async () => {
    const onBestaetigen = vi.fn()
    renderKomponente(onBestaetigen)
    await userEvent.click(screen.getByRole("button", { name: /raum bestätigen/i }))
    expect(onBestaetigen).toHaveBeenCalledOnce()
  })

  it("ruft onAuswahlAendern beim Klick auf Auswahl ändern auf", async () => {
    const onAuswahlAendern = vi.fn()
    renderKomponente(vi.fn(), onAuswahlAendern)
    await userEvent.click(screen.getByRole("button", { name: /auswahl ändern/i }))
    expect(onAuswahlAendern).toHaveBeenCalledOnce()
  })
})
