import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { AusstattungBadges } from "@/components/ausstattung-badges"

describe("AusstattungBadges", () => {
  it("rendert die Labels der übergebenen Ausstattung", () => {
    render(<AusstattungBadges ausstattung={["beamer", "wlan"]} />)
    expect(screen.getByText("Beamer")).toBeInTheDocument()
    expect(screen.getByText("WLAN")).toBeInTheDocument()
  })

  it("rendert keine Badges bei leerer Liste", () => {
    const { container } = render(<AusstattungBadges ausstattung={[]} />)
    expect(container.firstElementChild?.childElementCount).toBe(0)
  })
})
