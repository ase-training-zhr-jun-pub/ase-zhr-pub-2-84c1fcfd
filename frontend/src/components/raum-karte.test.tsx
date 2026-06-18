import { describe, it, expect, vi, beforeEach } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { MemoryRouter } from "react-router-dom"
import { BookingProvider } from "@/lib/booking-store"
import { RaumKarte } from "@/components/raum-karte"
import type { Konferenzraum } from "@/lib/mock-data"

vi.mock("@/lib/mock-data", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/mock-data")>()
  return { ...actual, istVerfuegbar: vi.fn().mockReturnValue(true) }
})

import { istVerfuegbar } from "@/lib/mock-data"

const testRaum: Konferenzraum = {
  id: "test-raum",
  name: "Turing",
  standortId: "berlin",
  kapazitaet: 8,
  etage: 2,
  ausstattung: ["wlan", "beamer"],
  beschreibung: "Testraum",
}

function renderRaumKarte(props: Partial<React.ComponentProps<typeof RaumKarte>> = {}) {
  return render(
    <MemoryRouter>
      <BookingProvider>
        <RaumKarte
          raum={testRaum}
          datum="2026-06-18"
          start="09:00"
          ende="10:00"
          personen={4}
          {...props}
        />
      </BookingProvider>
    </MemoryRouter>,
  )
}

describe("RaumKarte", () => {
  beforeEach(() => {
    vi.mocked(istVerfuegbar).mockReturnValue(true)
  })

  it("hebt ausgewählte Karte visuell hervor", () => {
    const { container } = renderRaumKarte({ selected: true, onSelect: vi.fn() })
    expect(container.firstElementChild).toHaveClass("ring-2")
  })

  it("ruft onSelect beim Klick auf verfügbare Karte auf", async () => {
    const onSelect = vi.fn()
    renderRaumKarte({ onSelect })
    await userEvent.click(screen.getByRole("button", { name: /auswählen/i }))
    expect(onSelect).toHaveBeenCalledOnce()
  })

  it("ruft onSelect beim Klick auf belegte Karte nicht auf", async () => {
    vi.mocked(istVerfuegbar).mockReturnValue(false)
    const onSelect = vi.fn()
    renderRaumKarte({ onSelect })
    expect(screen.queryByRole("button", { name: /auswählen/i })).not.toBeInTheDocument()
    expect(onSelect).not.toHaveBeenCalled()
  })
})
