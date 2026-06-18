import { useState } from "react"
import { useParams, useSearchParams, Link, useNavigate } from "react-router-dom"
import { toast } from "sonner"
import { ArrowLeft, CalendarDays, Clock, Users, MapPin, CheckCircle2 } from "lucide-react"
import {
  raumById,
  standortName,
  istVerfuegbar,
  formatDatumLang,
} from "@/lib/mock-data"
import { useBooking } from "@/lib/booking-store"
import { leseKriterien } from "@/lib/such-kriterien"
import { AusstattungBadges } from "@/components/ausstattung-badges"
import { Button, buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"

export function BuchenPage() {
  const { raumId } = useParams()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const k = leseKriterien(searchParams)
  const { buchungen, addBuchung } = useBooking()

  const raum = raumId ? raumById(raumId) : undefined
  const [titel, setTitel] = useState("")
  const [notiz, setNotiz] = useState("")
  const [gebuchteId, setGebuchteId] = useState<string | null>(null)

  if (!raum) {
    return (
      <div className="flex flex-col items-center gap-3 py-20 text-center">
        <p className="text-muted-foreground">Dieser Raum existiert nicht.</p>
        <Link to="/raeume-finden" className={buttonVariants()}>Zurück zur Suche</Link>
      </div>
    )
  }

  const frei = istVerfuegbar(raum.id, k.datum, k.start, k.ende, buchungen)

  const absenden = () => {
    if (!titel.trim()) {
      toast.error("Bitte gib einen Meetingtitel ein.")
      return
    }
    if (!frei) {
      toast.error("Der Raum ist im gewählten Zeitraum nicht mehr frei.")
      return
    }
    const b = addBuchung({
      raumId: raum.id,
      datum: k.datum,
      start: k.start,
      ende: k.ende,
      titel: titel.trim(),
      notiz: notiz.trim() || undefined,
    })
    setGebuchteId(b.id)
    toast.success("Raum verbindlich gebucht!", {
      description: `„${raum.name}" · ${standortName(raum.standortId)} · ${k.start}–${k.ende}`,
    })
  }

  // Erfolgs-Zustand
  if (gebuchteId) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center gap-5 py-16 text-center">
        <div className="flex size-16 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-950">
          <CheckCircle2 className="size-9 text-emerald-600" />
        </div>
        <div>
          <h1 className="text-2xl font-semibold">Raum verbindlich gebucht!</h1>
          <p className="mt-1 text-muted-foreground">
            „{raum.name}" · {standortName(raum.standortId)}
            <br />
            {formatDatumLang(k.datum)} · {k.start}–{k.ende}
          </p>
        </div>
        <div className="flex gap-3">
          <Link to="/meine-buchungen" className={buttonVariants()}>
            Zu meinen Buchungen
          </Link>
          <Link to="/raeume-finden" className={buttonVariants({ variant: "outline" })}>
            Weitere Buchung
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-5">
      <Button variant="ghost" size="sm" className="w-fit gap-1 px-2" onClick={() => navigate(-1)}>
        <ArrowLeft className="size-4" /> Zurück
      </Button>

      <h1 className="text-2xl font-semibold tracking-tight">Buchung bestätigen</h1>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Raum „{raum.name}"</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <div className="grid grid-cols-2 gap-3 text-sm">
            <span className="flex items-center gap-2"><MapPin className="size-4 text-muted-foreground" /> {standortName(raum.standortId)}</span>
            <span className="flex items-center gap-2"><Users className="size-4 text-muted-foreground" /> {raum.kapazitaet} Personen</span>
            <span className="flex items-center gap-2"><CalendarDays className="size-4 text-muted-foreground" /> {formatDatumLang(k.datum)}</span>
            <span className="flex items-center gap-2"><Clock className="size-4 text-muted-foreground" /> {k.start}–{k.ende}</span>
          </div>
          <Separator />
          <AusstattungBadges ausstattung={raum.ausstattung} />
        </CardContent>
      </Card>

      <div className="flex flex-col gap-2">
        <Label htmlFor="titel">Meetingtitel *</Label>
        <Input
          id="titel"
          placeholder="z. B. Architektur-Workshop Kunde X"
          value={titel}
          onChange={(e) => setTitel(e.target.value)}
          autoFocus
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="notiz">Notiz (optional)</Label>
        <Textarea
          id="notiz"
          placeholder="z. B. Bitte Stuhlkreis vorbereiten"
          value={notiz}
          onChange={(e) => setNotiz(e.target.value)}
          rows={3}
        />
      </div>

      {!frei && (
        <p className="text-sm text-destructive">
          Achtung: Dieser Raum ist im gewählten Zeitraum belegt. Bitte wähle einen anderen Zeitraum.
        </p>
      )}

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => navigate(-1)}>Abbrechen</Button>
        <Button onClick={absenden} disabled={!frei}>
          Verbindlich buchen
        </Button>
      </div>
    </div>
  )
}
