import { useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { toast } from "sonner"
import {
  CalendarDays,
  Clock,
  MapPin,
  MoreVertical,
  Pencil,
  Share2,
  Download,
  Trash2,
  CalendarPlus,
  Info,
} from "lucide-react"
import {
  raumById,
  standortName,
  formatDatumLang,
  heuteISO,
  minutenZuZeit,
  OEFFNUNG_START,
  OEFFNUNG_ENDE,
  type Buchung,
} from "@/lib/mock-data"
import { useBooking } from "@/lib/booking-store"
import { downloadICS } from "@/lib/ics"
import { AusstattungBadges } from "@/components/ausstattung-badges"
import { Button, buttonVariants } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

function zeitOptionen(von: number, bis: number): string[] {
  const out: string[] = []
  for (let m = von * 60; m <= bis * 60; m += 30) out.push(minutenZuZeit(m))
  return out
}

export function MeineBuchungenPage() {
  const { buchungen, stornieren, updateBuchung } = useBooking()
  const [detail, setDetail] = useState<Buchung | null>(null)
  const [storno, setStorno] = useState<Buchung | null>(null)
  const [edit, setEdit] = useState<Buchung | null>(null)

  const heute = heuteISO()
  const eigene = useMemo(
    () => buchungen.filter((b) => b.eigene).sort((a, b) => (a.datum + a.start).localeCompare(b.datum + b.start)),
    [buchungen],
  )
  const anstehend = eigene.filter((b) => b.datum >= heute)
  const vergangen = eigene.filter((b) => b.datum < heute).reverse()

  const teilen = async (b: Buchung) => {
    const raum = raumById(b.raumId)
    const text = `${b.titel}\n${formatDatumLang(b.datum)} ${b.start}–${b.ende}\nRaum „${raum?.name}" · ${standortName(b.raumId.split("-")[0])}`
    try {
      await navigator.clipboard.writeText(text)
      toast.success("Buchungsdetails in die Zwischenablage kopiert")
    } catch {
      toast.message(text)
    }
  }

  const renderListe = (liste: Buchung[], vergangenheit = false) => {
    if (liste.length === 0) {
      return (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed py-16 text-center text-muted-foreground">
          <CalendarDays className="size-8" />
          <p className="font-medium">
            {vergangenheit ? "Keine vergangenen Buchungen" : "Noch keine anstehenden Buchungen"}
          </p>
          {!vergangenheit && (
            <Link to="/raeume-finden" className={buttonVariants()}>
              <CalendarPlus className="size-4" /> Raum buchen
            </Link>
          )}
        </div>
      )
    }
    return (
      <div className="flex flex-col gap-3">
        {liste.map((b) => {
          const raum = raumById(b.raumId)
          return (
            <Card key={b.id} className={vergangenheit ? "opacity-70" : undefined}>
              <CardContent className="flex items-center gap-3 p-4 sm:gap-4">
                <div className="flex w-20 shrink-0 flex-col items-center justify-center rounded-lg bg-muted py-2 text-center sm:w-28">
                  <span className="text-xs uppercase text-muted-foreground">
                    {formatDatumLang(b.datum).split(",")[0]}
                  </span>
                  <span className="text-lg font-semibold">{b.datum.slice(8)}.{b.datum.slice(5, 7)}.</span>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="size-3" /> {b.start}–{b.ende}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-medium">{b.titel}</h3>
                  <p className="flex items-center gap-1 text-sm text-muted-foreground">
                    <MapPin className="size-3" /> Raum „{raum?.name}" · {standortName(b.raumId.split("-")[0])}
                  </p>
                  {b.notiz && <p className="mt-0.5 truncate text-xs text-muted-foreground">📝 {b.notiz}</p>}
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="hidden sm:inline-flex"
                    onClick={() => setDetail(b)}
                  >
                    Details
                  </Button>
                  <DropdownMenu>
                    <DropdownMenuTrigger render={<Button variant="ghost" size="icon" />}>
                      <MoreVertical className="size-4" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem className="sm:hidden" onClick={() => setDetail(b)}>
                        <Info className="size-4" /> Details
                      </DropdownMenuItem>
                      <DropdownMenuSeparator className="sm:hidden" />
                      {!vergangenheit && (
                        <DropdownMenuItem onClick={() => setEdit(b)}>
                          <Pencil className="size-4" /> Ändern
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuItem onClick={() => teilen(b)}>
                        <Share2 className="size-4" /> Teilen
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => downloadICS(b)}>
                        <Download className="size-4" /> Export (.ics)
                      </DropdownMenuItem>
                      {!vergangenheit && (
                        <>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            variant="destructive"
                            onClick={() => setStorno(b)}
                          >
                            <Trash2 className="size-4" /> Stornieren
                          </DropdownMenuItem>
                        </>
                      )}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Meine Buchungen</h1>
          <p className="text-sm text-muted-foreground">Deine Raumbuchungen im Überblick.</p>
        </div>
        <Link to="/raeume-finden" className={buttonVariants()}>
          <CalendarPlus className="size-4" /> Raum buchen
        </Link>
      </div>

      <Tabs defaultValue="anstehend">
        <TabsList>
          <TabsTrigger value="anstehend">
            Anstehend
            {anstehend.length > 0 && (
              <Badge variant="secondary" className="ml-2">{anstehend.length}</Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="vergangen">Vergangen</TabsTrigger>
        </TabsList>
        <TabsContent value="anstehend" className="mt-4">{renderListe(anstehend)}</TabsContent>
        <TabsContent value="vergangen" className="mt-4">{renderListe(vergangen, true)}</TabsContent>
      </Tabs>

      {/* Details-Dialog */}
      <Dialog open={!!detail} onOpenChange={(o) => !o && setDetail(null)}>
        <DialogContent>
          {detail && (() => {
            const raum = raumById(detail.raumId)
            return (
              <>
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    <Info className="size-5" /> {detail.titel}
                  </DialogTitle>
                  <DialogDescription>Buchungsdetails</DialogDescription>
                </DialogHeader>
                <div className="flex flex-col gap-3 text-sm">
                  <div className="flex items-center gap-2"><CalendarDays className="size-4 text-muted-foreground" /> {formatDatumLang(detail.datum)}</div>
                  <div className="flex items-center gap-2"><Clock className="size-4 text-muted-foreground" /> {detail.start}–{detail.ende}</div>
                  <div className="flex items-center gap-2"><MapPin className="size-4 text-muted-foreground" /> Raum „{raum?.name}" · {standortName(detail.raumId.split("-")[0])} · {raum?.etage}. Etage</div>
                  {detail.notiz && <p className="rounded-md bg-muted p-2 text-muted-foreground">📝 {detail.notiz}</p>}
                  {raum && <AusstattungBadges ausstattung={raum.ausstattung} className="mt-1" />}
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => downloadICS(detail)}>
                    <Download className="size-4" /> Export (.ics)
                  </Button>
                  <Button onClick={() => setDetail(null)}>Schließen</Button>
                </DialogFooter>
              </>
            )
          })()}
        </DialogContent>
      </Dialog>

      {/* Storno-Dialog */}
      <Dialog open={!!storno} onOpenChange={(o) => !o && setStorno(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Buchung stornieren?</DialogTitle>
            <DialogDescription>
              {storno && `„${storno.titel}" am ${formatDatumLang(storno.datum)} (${storno.start}–${storno.ende}) wird storniert. Der Raum wird dadurch wieder frei.`}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setStorno(null)}>Abbrechen</Button>
            <Button
              variant="destructive"
              onClick={() => {
                if (storno) {
                  stornieren(storno.id)
                  toast.success("Buchung storniert")
                  setStorno(null)
                }
              }}
            >
              Stornieren
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Ändern-Dialog */}
      <EditDialog buchung={edit} onClose={() => setEdit(null)} onSave={updateBuchung} />
    </div>
  )
}

function EditDialog({
  buchung,
  onClose,
  onSave,
}: {
  buchung: Buchung | null
  onClose: () => void
  onSave: (id: string, patch: Partial<Buchung>) => void
}) {
  const [titel, setTitel] = useState("")
  const [start, setStart] = useState("09:00")
  const [ende, setEnde] = useState("10:00")

  // Felder beim Öffnen initialisieren
  const key = buchung?.id
  useMemo(() => {
    if (buchung) {
      setTitel(buchung.titel)
      setStart(buchung.start)
      setEnde(buchung.ende)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  const startOptionen = zeitOptionen(OEFFNUNG_START, OEFFNUNG_ENDE - 1)
  const endeOptionen = zeitOptionen(OEFFNUNG_START + 1, OEFFNUNG_ENDE).filter((z) => z > start)

  return (
    <Dialog open={!!buchung} onOpenChange={(o) => !o && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Buchung ändern</DialogTitle>
          <DialogDescription>Passe Titel und Zeitraum an.</DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="edit-titel">Meetingtitel</Label>
            <Input id="edit-titel" value={titel} onChange={(e) => setTitel(e.target.value)} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-2">
              <Label>Von</Label>
              <Select value={start} onValueChange={(v) => v && setStart(v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {startOptionen.map((z) => <SelectItem key={z} value={z}>{z}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-2">
              <Label>Bis</Label>
              <Select value={ende} onValueChange={(v) => v && setEnde(v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {endeOptionen.map((z) => <SelectItem key={z} value={z}>{z}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Abbrechen</Button>
          <Button
            onClick={() => {
              if (buchung) {
                onSave(buchung.id, { titel: titel.trim() || buchung.titel, start, ende })
                toast.success("Buchung aktualisiert")
                onClose()
              }
            }}
          >
            Speichern
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
