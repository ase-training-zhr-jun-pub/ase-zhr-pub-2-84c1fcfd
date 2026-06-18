import { describe, it, expect, vi, beforeEach } from "vitest"
import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { MemoryRouter, Route, Routes } from "react-router-dom"
import { BookingProvider } from "@/lib/booking-store"
import { RaeumeFindenPage } from "@/pages/raeume-finden"
import type { Konferenzraum } from "@/lib/mock-data"

vi.mock("@/lib/mock-data", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/mock-data")>()
  return {
    ...actual,
    istVerfuegbar: vi.fn().mockReturnValue(true),
    raeumeFuerStandort: vi.fn().mockReturnValue([
      {
        id: "berlin-turing",
        name: "Turing",
        standortId: "berlin",
        kapazitaet: 8,
        etage: 2,
        ausstattung: ["wlan"],
        beschreibung: "",
      },
      {
        id: "berlin-lovelace",
        name: "Lovelace",
        standortId: "berlin",
        kapazitaet: 4,
        etage: 1,
        ausstattung: ["beamer"],
        beschreibung: "",
      },
    ] as Konferenzraum[]),
  }
})

import { istVerfuegbar } from "@/lib/mock-data"

const SEARCH = "?standort=berlin&datum=2026-06-18&start=09:00&ende=10:00&personen=4"

function renderPage() {
  return render(
    <MemoryRouter initialEntries={[`/${SEARCH}`]}>
      <BookingProvider>
        <Routes>
          <Route path="/" element={<RaeumeFindenPage />} />
          <Route path="/buchen/:raumId" element={<div>Buchen-Seite</div>} />
        </Routes>
      </BookingProvider>
    </MemoryRouter>,
  )
}

describe("RaeumeFindenPage – Auswahl-Flow (CLVN-030)", () => {
  beforeEach(() => {
    vi.mocked(istVerfuegbar).mockReturnValue(true)
  })

  it("zeigt nach Raumklick die Zusammenfassung", async () => {
    renderPage()
    await userEvent.click(screen.getAllByRole("button", { name: /auswählen/i })[0])
    expect(screen.getByText("Ausgewählter Konferenzraum")).toBeInTheDocument()
  })

  it("zeigt den angeklickten Raumnamen in der Zusammenfassung", async () => {
    renderPage()
    // Lovelace (Kapazität 4) kommt durch Kapazitätssortierung vor Turing (8) → Index 0
    await userEvent.click(screen.getAllByRole("button", { name: /auswählen/i })[0])
    const summaryCard = screen.getByText("Ausgewählter Konferenzraum").closest('[data-slot="card"]')!
    expect(within(summaryCard).getByRole("heading", { name: "Lovelace" })).toBeInTheDocument()
  })

  it("blendet die Zusammenfassung nach Auswahl ändern wieder aus", async () => {
    renderPage()
    await userEvent.click(screen.getAllByRole("button", { name: /auswählen/i })[0])
    expect(screen.getByText("Ausgewählter Konferenzraum")).toBeInTheDocument()

    await userEvent.click(screen.getByRole("button", { name: /auswahl ändern/i }))
    expect(screen.queryByText("Ausgewählter Konferenzraum")).not.toBeInTheDocument()
  })

  it("wechselt die Auswahl beim Klick auf einen anderen Raum", async () => {
    renderPage()
    // Lovelace auswählen (Index 0 wegen Kapazitätssortierung) → Button wechselt zu "Ausgewählt"
    await userEvent.click(screen.getAllByRole("button", { name: /auswählen/i })[0])
    // Nur noch Turing hat "Auswählen" → klicken
    await userEvent.click(screen.getAllByRole("button", { name: /auswählen/i })[0])
    const summaryCard = screen.getByText("Ausgewählter Konferenzraum").closest('[data-slot="card"]')!
    expect(within(summaryCard).getByRole("heading", { name: "Turing" })).toBeInTheDocument()
  })

  it("navigiert nach Bestätigen zu /buchen/:raumId", async () => {
    renderPage()
    await userEvent.click(screen.getAllByRole("button", { name: /auswählen/i })[0])
    await userEvent.click(screen.getByRole("button", { name: /raum bestätigen/i }))
    expect(screen.getByText("Buchen-Seite")).toBeInTheDocument()
  })
})
