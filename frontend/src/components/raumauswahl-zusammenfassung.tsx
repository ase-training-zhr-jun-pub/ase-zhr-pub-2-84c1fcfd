import { format, parse } from "date-fns"
import { de } from "date-fns/locale"
import { MapPin, Users, Clock, CalendarDays, ArrowRight } from "lucide-react"
import { type Konferenzraum, standortName } from "@/lib/mock-data"
import { type SuchKriterien } from "@/lib/such-kriterien"
import { AusstattungBadges } from "@/components/ausstattung-badges"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

interface Props {
  raum: Konferenzraum
  kriterien: SuchKriterien
  onBestaetigen: () => void
  onAuswahlAendern: () => void
}

export function RaumauswahlZusammenfassung({ raum, kriterien, onBestaetigen, onAuswahlAendern }: Props) {
  const datum = parse(kriterien.datum, "yyyy-MM-dd", new Date())
  const datumFormatiert = format(datum, "EEEE, d. MMMM yyyy", { locale: de })

  return (
    <Card className="border-primary/40 bg-primary/5">
      <CardHeader className="pb-3">
        <CardTitle className="text-base">Ausgewählter Konferenzraum</CardTitle>
      </CardHeader>

      <CardContent className="flex flex-col gap-3">
        <div>
          <h3 className="text-lg font-semibold">{raum.name}</h3>
          <p className="flex items-center gap-1 text-sm text-muted-foreground">
            <MapPin className="size-3.5" />
            {standortName(raum.standortId)} · {raum.etage}. Etage
          </p>
        </div>

        <div className="flex flex-wrap gap-4 text-sm">
          <span className="flex items-center gap-1.5">
            <Users className="size-4 text-muted-foreground" />
            {raum.kapazitaet} Personen
          </span>
          <span className="flex items-center gap-1.5">
            <CalendarDays className="size-4 text-muted-foreground" />
            {datumFormatiert}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="size-4 text-muted-foreground" />
            {kriterien.start} – {kriterien.ende} Uhr
          </span>
        </div>

        <AusstattungBadges ausstattung={raum.ausstattung} />
      </CardContent>

      <CardFooter className="flex gap-2 pt-0">
        <Button variant="outline" size="sm" onClick={onAuswahlAendern}>
          Auswahl ändern
        </Button>
        <Button size="sm" onClick={onBestaetigen} className="flex-1">
          Raum bestätigen <ArrowRight className="size-4" />
        </Button>
      </CardFooter>
    </Card>
  )
}
