import { Link } from "react-router-dom"
import { Star, Users, MapPin, ArrowRight } from "lucide-react"
import {
  istVerfuegbar,
  standortName,
  type Konferenzraum,
} from "@/lib/mock-data"
import { useBooking } from "@/lib/booking-store"
import { AusstattungBadges } from "@/components/ausstattung-badges"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface Props {
  raum: Konferenzraum
  datum: string
  start: string
  ende: string
  personen: number
  selected?: boolean
  onSelect?: () => void
}

export function RaumKarte({ raum, datum, start, ende, personen, selected, onSelect }: Props) {
  const { buchungen, toggleFavorit, istFavorit } = useBooking()
  const frei = istVerfuegbar(raum.id, datum, start, ende, buchungen)
  const passtKapazitaet = raum.kapazitaet >= personen
  const fav = istFavorit(raum.id)

  const query = new URLSearchParams({ datum, start, ende, personen: String(personen) })
  const selectMode = onSelect !== undefined

  return (
    <Card
      className={cn(
        "transition-shadow hover:shadow-md",
        !frei && "opacity-90",
        selectMode && frei && "cursor-pointer",
        selected && "ring-2 ring-primary shadow-md",
      )}
      onClick={selectMode && frei ? onSelect : undefined}
    >
      <CardContent className="flex flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-semibold">{raum.name}</h3>
              {frei ? (
                <Badge className="border-transparent bg-emerald-600 text-white hover:bg-emerald-600">
                  Verfügbar
                </Badge>
              ) : (
                <Badge variant="outline" className="border-destructive/40 text-destructive">
                  Belegt
                </Badge>
              )}
            </div>
            <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
              <MapPin className="size-3" /> {standortName(raum.standortId)} · {raum.etage}. Etage
            </p>
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); toggleFavorit(raum.id) }}
            aria-label={fav ? "Favorit entfernen" : "Als Favorit merken"}
            className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-accent"
          >
            <Star className={cn("size-5", fav && "fill-amber-400 text-amber-400")} />
          </button>
        </div>

        <div className="flex items-center gap-1.5 text-sm">
          <Users className="size-4 text-muted-foreground" />
          <span className={cn(!passtKapazitaet && "text-destructive")}>
            {raum.kapazitaet} Personen
          </span>
          {!passtKapazitaet && (
            <span className="text-xs text-destructive">· zu klein für {personen}</span>
          )}
        </div>

        <AusstattungBadges ausstattung={raum.ausstattung} />

        <div className="mt-1 flex gap-2">
          <Link
            to={`/raeume/${raum.id}?${query}`}
            onClick={(e) => e.stopPropagation()}
            className={cn(buttonVariants({ variant: "outline", size: "sm" }), "flex-1")}
          >
            Details
          </Link>
          {selectMode ? (
            frei && (
              <button
                onClick={(e) => { e.stopPropagation(); onSelect() }}
                className={cn(buttonVariants({ size: "sm" }), "flex-1")}
              >
                {selected ? "Ausgewählt" : "Auswählen"} <ArrowRight className="size-4" />
              </button>
            )
          ) : frei ? (
            <Link
              to={`/buchen/${raum.id}?${query}`}
              className={cn(buttonVariants({ size: "sm" }), "flex-1")}
            >
              Buchen <ArrowRight className="size-4" />
            </Link>
          ) : (
            <Link
              to={`/raeume/${raum.id}?${query}`}
              className={cn(buttonVariants({ variant: "secondary", size: "sm" }), "flex-1")}
            >
              Alt. Zeiten
            </Link>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
