import { useMemo, useState } from "react"
import { useSearchParams, useNavigate } from "react-router-dom"
import { SlidersHorizontal, Star, SearchX } from "lucide-react"
import {
  raeumeFuerStandort,
  standortName,
  istVerfuegbar,
  formatDatumLang,
  ALLE_AUSSTATTUNGEN,
  type AusstattungKey,
  type Konferenzraum,
} from "@/lib/mock-data"
import { useBooking } from "@/lib/booking-store"
import { leseKriterien, kriterienQuery } from "@/lib/such-kriterien"
import { SuchLeiste } from "@/components/such-leiste"
import { RaumKarte } from "@/components/raum-karte"
import { RaumauswahlZusammenfassung } from "@/components/raumauswahl-zusammenfassung"
import { AusstattungBadges } from "@/components/ausstattung-badges"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"

export function RaeumeFindenPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()
  const k = leseKriterien(searchParams)
  const { buchungen, favoriten } = useBooking()
  const [ausgewaehlterRaum, setAusgewaehlterRaum] = useState<Konferenzraum | null>(null)

  const nurVerfuegbar = searchParams.get("nurVerfuegbar") === "1"
  const aktiveAusstattung = (searchParams.get("ausstattung")?.split(",").filter(Boolean) ??
    []) as AusstattungKey[]

  const toggleParam = (key: string, val: string) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev)
      if (next.get(key) === val) next.delete(key)
      else next.set(key, val)
      return next
    })
  }

  const toggleAusstattung = (a: AusstattungKey) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev)
      const set = new Set(aktiveAusstattung)
      if (set.has(a)) set.delete(a)
      else set.add(a)
      if (set.size) next.set("ausstattung", [...set].join(","))
      else next.delete("ausstattung")
      return next
    })
  }

  const raeume = useMemo(() => {
    let liste = raeumeFuerStandort(k.standort)
    if (aktiveAusstattung.length) {
      liste = liste.filter((r) => aktiveAusstattung.every((a) => r.ausstattung.includes(a)))
    }
    if (nurVerfuegbar) {
      liste = liste.filter((r) => istVerfuegbar(r.id, k.datum, k.start, k.ende, buchungen))
    }
    // Sortierung: Favoriten zuerst, dann verfügbare, dann nach Kapazität
    return [...liste].sort((a, b) => {
      const favA = favoriten.includes(a.id) ? 1 : 0
      const favB = favoriten.includes(b.id) ? 1 : 0
      if (favA !== favB) return favB - favA
      const freiA = istVerfuegbar(a.id, k.datum, k.start, k.ende, buchungen) ? 1 : 0
      const freiB = istVerfuegbar(b.id, k.datum, k.start, k.ende, buchungen) ? 1 : 0
      if (freiA !== freiB) return freiB - freiA
      return a.kapazitaet - b.kapazitaet
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [k.standort, k.datum, k.start, k.ende, aktiveAusstattung.join(","), nurVerfuegbar, buchungen, favoriten])

  const verfuegbarCount = raeume.filter((r) =>
    istVerfuegbar(r.id, k.datum, k.start, k.ende, buchungen),
  ).length

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Räume finden</h1>
        <p className="text-sm text-muted-foreground">
          Finde und buche mühelos den passenden Konferenzraum – an jedem INNOQ-Standort.
        </p>
      </div>

      <SuchLeiste {...k} />

      {/* Filter */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
          <SlidersHorizontal className="size-4" /> Ausstattung:
        </span>
        {ALLE_AUSSTATTUNGEN.map(({ key, label, icon: Icon }) => {
          const aktiv = aktiveAusstattung.includes(key)
          return (
            <Button
              key={key}
              variant={aktiv ? "default" : "outline"}
              size="sm"
              className="h-7 gap-1"
              onClick={() => toggleAusstattung(key)}
            >
              <Icon className="size-3" />
              {label}
            </Button>
          )
        })}
        <div className="ml-auto flex items-center gap-2">
          <Switch
            id="nurVerfuegbar"
            checked={nurVerfuegbar}
            onCheckedChange={() => toggleParam("nurVerfuegbar", "1")}
          />
          <Label htmlFor="nurVerfuegbar" className="text-sm">Nur verfügbare</Label>
        </div>
      </div>

      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Badge variant="secondary">{raeume.length} Räume</Badge>
        <span>
          in {standortName(k.standort)} · {formatDatumLang(k.datum)} · {k.start}–{k.ende}
        </span>
        <span className="text-emerald-600">· {verfuegbarCount} frei</span>
        {favoriten.length > 0 && (
          <span className="flex items-center gap-1">
            · <Star className="size-3 fill-amber-400 text-amber-400" /> {favoriten.length} Favoriten
          </span>
        )}
      </div>

      {raeume.length === 0 ? (
        <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed py-16 text-center text-muted-foreground">
          <SearchX className="size-8" />
          <p className="font-medium">Keine Räume gefunden</p>
          <p className="text-sm">Passe Standort, Zeitraum oder Ausstattungsfilter an.</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {raeume.map((raum) => (
              <RaumKarte
                key={raum.id}
                raum={raum}
                datum={k.datum}
                start={k.start}
                ende={k.ende}
                personen={k.personen}
                selected={ausgewaehlterRaum?.id === raum.id}
                onSelect={() => setAusgewaehlterRaum(raum)}
              />
            ))}
          </div>
          {ausgewaehlterRaum && (
            <RaumauswahlZusammenfassung
              raum={ausgewaehlterRaum}
              kriterien={k}
              onBestaetigen={() => navigate(`/buchen/${ausgewaehlterRaum.id}?${kriterienQuery(k)}`)}
              onAuswahlAendern={() => setAusgewaehlterRaum(null)}
            />
          )}
        </>
      )}

      {/* Hinweis bei gesetzten Ausstattungsfiltern */}
      {aktiveAusstattung.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <span>Gefiltert nach:</span>
          <AusstattungBadges ausstattung={aktiveAusstattung} className="inline-flex" />
        </div>
      )}
    </div>
  )
}
