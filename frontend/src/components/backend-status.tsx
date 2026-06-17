import { useEffect, useState } from "react"
import { Server } from "lucide-react"
import { getHello } from "@/lib/api"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

/**
 * Zeigt den Verbindungsstatus zum Backend an, indem beim Mount der
 * Endpunkt /api/hello aufgerufen und dessen Antwort dargestellt wird.
 * Dient als sichtbarer Beleg für die Front-/Backend-Verbindung (Übung 2).
 */
export function BackendStatus() {
  const [status, setStatus] = useState<"loading" | "ok" | "error">("loading")
  const [message, setMessage] = useState("")

  useEffect(() => {
    let aktiv = true
    getHello()
      .then((m) => aktiv && (setMessage(m), setStatus("ok")))
      .catch(() => aktiv && setStatus("error"))
    return () => {
      aktiv = false
    }
  }, [])

  const label =
    status === "loading" ? "Backend …" : status === "ok" ? `Backend: ${message}` : "Backend offline"

  return (
    <Badge
      variant="outline"
      title="Antwort von /api/hello"
      className={cn(
        "hidden gap-1.5 font-normal sm:inline-flex",
        status === "ok" && "border-emerald-300 text-emerald-700 dark:text-emerald-400",
        status === "error" && "border-destructive/40 text-destructive",
      )}
    >
      <Server className="size-3" />
      {label}
    </Badge>
  )
}
