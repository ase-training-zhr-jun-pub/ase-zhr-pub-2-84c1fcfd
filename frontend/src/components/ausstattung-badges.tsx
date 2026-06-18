import { AUSSTATTUNG, type AusstattungKey } from "@/lib/mock-data"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

export function AusstattungBadges({
  ausstattung,
  className,
}: {
  ausstattung: AusstattungKey[]
  className?: string
}) {
  return (
    <div className={cn("flex flex-wrap gap-1.5", className)}>
      {ausstattung.map((key) => {
        const info = AUSSTATTUNG[key]
        const Icon = info.icon
        return (
          <Badge key={key} variant="secondary" className="gap-1 font-normal">
            <Icon className="size-3" />
            {info.label}
          </Badge>
        )
      })}
    </div>
  )
}
