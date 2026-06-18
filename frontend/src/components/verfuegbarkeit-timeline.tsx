import {
  OEFFNUNG_START,
  OEFFNUNG_ENDE,
  belegteSlots,
  zeitZuMinuten,
  type Buchung,
} from "@/lib/mock-data"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

const STUNDEN = Array.from(
  { length: OEFFNUNG_ENDE - OEFFNUNG_START + 1 },
  (_, i) => OEFFNUNG_START + i,
)

/**
 * Visualisiert die Tagesbelegung eines Raums (08–18 Uhr).
 * Belegte Slots = grau, die aktuelle Auswahl = primär hervorgehoben.
 */
export function VerfuegbarkeitTimeline({
  raumId,
  datumISO,
  auswahlStart,
  auswahlEnde,
  zusaetzlicheBuchungen = [],
  className,
}: {
  raumId: string
  datumISO: string
  auswahlStart?: string
  auswahlEnde?: string
  zusaetzlicheBuchungen?: Buchung[]
  className?: string
}) {
  const startMin = OEFFNUNG_START * 60
  const endeMin = OEFFNUNG_ENDE * 60
  const spanne = endeMin - startMin

  const belegt = [
    ...belegteSlots(raumId, datumISO),
    ...zusaetzlicheBuchungen
      .filter((b) => b.raumId === raumId && b.datum === datumISO)
      .map((b) => ({ start: b.start, ende: b.ende, titel: b.titel })),
  ]

  const prozent = (min: number) => ((min - startMin) / spanne) * 100

  return (
    <div className={cn("w-full", className)}>
      <div className="relative h-9 w-full overflow-hidden rounded-md bg-emerald-100 dark:bg-emerald-950/40">
        {/* Belegte Slots */}
        {belegt.map((slot, i) => {
          const s = zeitZuMinuten(slot.start)
          const e = zeitZuMinuten(slot.ende)
          return (
            <Tooltip key={i}>
              <TooltipTrigger
                render={
                  <div
                    className="absolute top-0 h-full bg-muted-foreground/30 hover:bg-muted-foreground/40"
                    style={{ left: `${prozent(s)}%`, width: `${prozent(e) - prozent(s)}%` }}
                  />
                }
              />
              <TooltipContent>
                {slot.start}–{slot.ende} · {slot.titel} (belegt)
              </TooltipContent>
            </Tooltip>
          )
        })}

        {/* Aktuelle Auswahl */}
        {auswahlStart && auswahlEnde && (
          <div
            className="absolute top-0 h-full rounded-sm bg-primary/80 ring-2 ring-primary"
            style={{
              left: `${prozent(zeitZuMinuten(auswahlStart))}%`,
              width: `${prozent(zeitZuMinuten(auswahlEnde)) - prozent(zeitZuMinuten(auswahlStart))}%`,
            }}
          />
        )}
      </div>

      {/* Stundenraster */}
      <div className="mt-1 flex justify-between text-[10px] text-muted-foreground">
        {STUNDEN.map((h) => (
          <span key={h}>{h}</span>
        ))}
      </div>

      {/* Legende */}
      <div className="mt-2 flex gap-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="size-3 rounded-sm bg-emerald-200 dark:bg-emerald-900" /> frei
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-3 rounded-sm bg-muted-foreground/30" /> belegt
        </span>
        {auswahlStart && (
          <span className="flex items-center gap-1.5">
            <span className="size-3 rounded-sm bg-primary/80" /> deine Auswahl
          </span>
        )}
      </div>
    </div>
  )
}
