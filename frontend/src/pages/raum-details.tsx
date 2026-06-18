import { useMemo } from "react"
import { useNavigate, useParams, useSearchParams, Link } from "react-router-dom"
import { ArrowLeft, ArrowRight, Star, Users, MapPin, CalendarDays } from "lucide-react"
import {
  raumById,
  standortName,
  istVerfuegbar,
  belegteSlots,
  formatDatumLang,
  minutenZuZeit,
  zeitZuMinuten,
  OEFFNUNG_START,
  OEFFNUNG_ENDE,
} from "@/lib/mock-data"
import { useBooking } from "@/lib/booking-store"
import { leseKriterien, kriterienQuery } from "@/lib/such-kriterien"
import { VerfuegbarkeitTimeline } from "@/components/verfuegbarkeit-timeline"
import { AusstattungBadges } from "@/components/ausstattung-badges"
import { Button, buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"

function zeitOptionen(von: number, bis: number): string[] {
  const out: string[] = []
  for (let m = von * 60; m <= bis * 60; m += 30) out.push(minutenZuZeit(m))
  return out
}

export function RaumDetailsPage() {
  const { raumId } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()
  const k = leseKriterien(searchParams)
  const { buchungen, toggleFavorit, istFavorit } = useBooking()

  const raum = raumId ? raumById(raumId) : undefined

  const frei = useMemo(
    () => (raum ? istVerfuegbar(raum.id, k.datum, k.start, k.ende, buchungen) : false),
    [raum, k.datum, k.start, k.ende, buchungen],
  )

  if (!raum) {
    return (
      <div className="flex flex-col items-center gap-3 py-20 text-center">
        <p className="text-muted-foreground">Dieser Raum existiert nicht.</p>
        <Link to="/raeume-finden" className={buttonVariants()}>Zurück zur Suche</Link>
      </div>
    )
  }

  const update = (patch: Record<string, string>) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev)
      Object.entries(patch).forEach(([key, v]) => next.set(key, v))
      return next
    })
  }

  // Alternative freie Slots vorschlagen (1h-Fenster), wenn aktuell belegt
  const alternativen = useMemo(() => {
    const dauer = zeitZuMinuten(k.ende) - zeitZuMinuten(k.start)
    const vorschlaege: { start: string; ende: string }[] = []
    for (let m = OEFFNUNG_START * 60; m + dauer <= OEFFNUNG_ENDE * 60; m += 30) {
      const s = minutenZuZeit(m)
      const e = minutenZuZeit(m + dauer)
      if (istVerfuegbar(raum.id, k.datum, s, e, buchungen)) vorschlaege.push({ start: s, ende: e })
      if (vorschlaege.length >= 4) break
    }
    return vorschlaege
  }, [raum.id, k.datum, k.start, k.ende, buchungen])

  const startOptionen = zeitOptionen(OEFFNUNG_START, OEFFNUNG_ENDE - 1)
  const endeOptionen = zeitOptionen(OEFFNUNG_START + 1, OEFFNUNG_ENDE).filter((z) => z > k.start)
  const fav = istFavorit(raum.id)
  const belegung = belegteSlots(raum.id, k.datum)

  return (
    <div className="flex flex-col gap-5">
      <Button
        variant="ghost"
        size="sm"
        className="w-fit gap-1 px-2"
        onClick={() => navigate(-1)}
      >
        <ArrowLeft className="size-4" /> Zurück
      </Button>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.6fr_1fr]">
        {/* Hauptspalte */}
        <div className="flex flex-col gap-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-semibold tracking-tight">Raum „{raum.name}"</h1>
                {frei ? (
                  <Badge className="border-transparent bg-emerald-600 text-white hover:bg-emerald-600">
                    Verfügbar
                  </Badge>
                ) : (
                  <Badge variant="outline" className="border-destructive/40 text-destructive">
                    Belegt im gewählten Zeitraum
                  </Badge>
                )}
              </div>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="size-4" /> {standortName(raum.standortId)} · {raum.etage}. Etage
                <span className="mx-1">·</span>
                <Users className="size-4" /> {raum.kapazitaet} Personen
              </p>
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={() => toggleFavorit(raum.id)}
              aria-label="Favorit"
            >
              <Star className={cn("size-5", fav && "fill-amber-400 text-amber-400")} />
            </Button>
          </div>

          {/* Foto-Platzhalter */}
          <div className="flex h-48 items-center justify-center rounded-xl bg-gradient-to-br from-muted to-accent text-muted-foreground">
            <CalendarDays className="size-10 opacity-40" />
          </div>

          <p className="text-sm text-muted-foreground">{raum.beschreibung}</p>

          <div>
            <h2 className="mb-2 text-sm font-semibold">Ausstattung</h2>
            <AusstattungBadges ausstattung={raum.ausstattung} />
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Verfügbarkeit am {formatDatumLang(k.datum)}</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <VerfuegbarkeitTimeline
                raumId={raum.id}
                datumISO={k.datum}
                auswahlStart={frei ? k.start : undefined}
                auswahlEnde={frei ? k.ende : undefined}
                zusaetzlicheBuchungen={buchungen}
              />
              {belegung.length > 0 && (
                <ul className="text-xs text-muted-foreground">
                  {belegung.map((s, i) => (
                    <li key={i}>• {s.start}–{s.ende}: {s.titel}</li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Buchungs-Seitenleiste */}
        <div className="lg:sticky lg:top-20 lg:self-start">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Zeitraum wählen</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="text-sm text-muted-foreground">{formatDatumLang(k.datum)}</div>
              <div className="grid grid-cols-2 gap-2">
                <Select value={k.start} onValueChange={(v) => v && update({ start: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {startOptionen.map((z) => <SelectItem key={z} value={z}>{z}</SelectItem>)}
                  </SelectContent>
                </Select>
                <Select value={k.ende} onValueChange={(v) => v && update({ ende: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {endeOptionen.map((z) => <SelectItem key={z} value={z}>{z}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>

              {frei ? (
                <Link
                  to={`/buchen/${raum.id}?${kriterienQuery(k)}`}
                  className={cn(buttonVariants(), "w-full")}
                >
                  Diesen Raum buchen <ArrowRight className="size-4" />
                </Link>
              ) : (
                <div className="flex flex-col gap-2">
                  <p className="text-sm text-destructive">
                    Im gewählten Zeitraum belegt. Alternative freie Zeiten:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {alternativen.map((a) => (
                      <Button
                        key={a.start}
                        variant="secondary"
                        size="sm"
                        onClick={() => update({ start: a.start, ende: a.ende })}
                      >
                        {a.start}–{a.ende}
                      </Button>
                    ))}
                    {alternativen.length === 0 && (
                      <span className="text-xs text-muted-foreground">
                        Heute leider keine freien Fenster.
                      </span>
                    )}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
