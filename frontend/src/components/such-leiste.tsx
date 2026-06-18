import { useSearchParams } from "react-router-dom"
import { CalendarIcon, Users } from "lucide-react"
import {
  STANDORTE,
  OEFFNUNG_START,
  OEFFNUNG_ENDE,
  minutenZuZeit,
  formatDatumLang,
} from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useState } from "react"

function zeitOptionen(von: number, bis: number): string[] {
  const out: string[] = []
  for (let m = von * 60; m <= bis * 60; m += 30) out.push(minutenZuZeit(m))
  return out
}

export function SuchLeiste({ standort, datum, start, ende, personen }: {
  standort: string
  datum: string
  start: string
  ende: string
  personen: number
}) {
  const [, setSearchParams] = useSearchParams()
  const [open, setOpen] = useState(false)

  const update = (patch: Record<string, string>) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev)
      Object.entries(patch).forEach(([k, v]) => next.set(k, v))
      return next
    })
  }

  const startOptionen = zeitOptionen(OEFFNUNG_START, OEFFNUNG_ENDE - 1)
  const endeOptionen = zeitOptionen(OEFFNUNG_START + 1, OEFFNUNG_ENDE).filter(
    (z) => z > start,
  )

  return (
    <div className="grid grid-cols-1 gap-3 rounded-xl border bg-card p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-[1.4fr_1.2fr_1fr_1fr_0.8fr]">
      <div className="flex flex-col gap-1.5">
        <Label className="text-xs text-muted-foreground">Standort</Label>
        <Select value={standort} onValueChange={(v) => v && update({ standort: v })}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {STANDORTE.map((s) => (
              <SelectItem key={s.id} value={s.id}>
                {s.name} {s.land === "CH" ? "🇨🇭" : "🇩🇪"}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label className="text-xs text-muted-foreground">Datum</Label>
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger
            render={<Button variant="outline" className="justify-start font-normal" />}
          >
            <CalendarIcon className="size-4" />
            {formatDatumLang(datum)}
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              selected={new Date(datum)}
              onSelect={(d) => {
                if (d) {
                  const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`
                  update({ datum: iso })
                  setOpen(false)
                }
              }}
              disabled={{ before: new Date() }}
            />
          </PopoverContent>
        </Popover>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label className="text-xs text-muted-foreground">Von</Label>
        <Select value={start} onValueChange={(v) => v && update({ start: v })}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {startOptionen.map((z) => (
              <SelectItem key={z} value={z}>{z}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label className="text-xs text-muted-foreground">Bis</Label>
        <Select value={ende} onValueChange={(v) => v && update({ ende: v })}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {endeOptionen.map((z) => (
              <SelectItem key={z} value={z}>{z}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label className="text-xs text-muted-foreground">Personen</Label>
        <div className="relative">
          <Users className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="number"
            min={1}
            max={50}
            value={personen}
            onChange={(e) => update({ personen: e.target.value || "1" })}
            className="pl-8"
          />
        </div>
      </div>
    </div>
  )
}
