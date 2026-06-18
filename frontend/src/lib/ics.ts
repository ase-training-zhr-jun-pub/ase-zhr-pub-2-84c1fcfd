import { raumById, standortName, type Buchung } from "@/lib/mock-data"

/** Erzeugt einen iCalendar-String für eine Buchung (Export/Teilen). */
export function buchungAlsICS(b: Buchung): string {
  const raum = raumById(b.raumId)
  const ort = raum ? `${raum.name}, ${standortName(raum.standortId)}` : ""
  const dt = (datum: string, zeit: string) =>
    `${datum.replace(/-/g, "")}T${zeit.replace(":", "")}00`
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//INNOQ//Calvin//DE",
    "BEGIN:VEVENT",
    `UID:${b.id}@calvin.innoq`,
    `DTSTART:${dt(b.datum, b.start)}`,
    `DTEND:${dt(b.datum, b.ende)}`,
    `SUMMARY:${b.titel}`,
    `LOCATION:${ort}`,
    b.notiz ? `DESCRIPTION:${b.notiz}` : "",
    "END:VEVENT",
    "END:VCALENDAR",
  ]
    .filter(Boolean)
    .join("\r\n")
}

export function downloadICS(b: Buchung) {
  const blob = new Blob([buchungAlsICS(b)], { type: "text/calendar" })
  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = `${b.titel.replace(/\s+/g, "-")}.ics`
  a.click()
  URL.revokeObjectURL(url)
}
