// Zugriff auf das Backend (Booking Service).
//
// Die Backend-Basis-URL wird umgebungsabhängig bestimmt:
// 1. Expliziter Override via VITE_API_BASE_URL (z. B. in .env)
// 2. Lokale Entwicklung (localhost) -> http://localhost:8000
// 3. Hinter dem Crucible-/Codespace-Proxy: gleiche Origin, Port 5173 -> 8000
export function apiBaseUrl(): string {
  const override = import.meta.env.VITE_API_BASE_URL as string | undefined
  if (override) return override.replace(/\/$/, "")

  const { hostname, origin } = window.location
  if (hostname === "localhost" || hostname === "127.0.0.1") {
    return "http://localhost:8000"
  }

  // GitHub Codespaces: <name>-5173.app.github.dev -> <name>-8000.app.github.dev
  if (hostname.includes("-5173.") && hostname.endsWith(".app.github.dev")) {
    return `https://${hostname.replace("-5173.", "-8000.")}`
  }

  // Crucible-/VS-Code-Proxy: Base z. B. "/t/<token>/s/<session>/proxy/5173/"
  const base = import.meta.env.BASE_URL
  if (base.includes("/proxy/5173/")) {
    return origin + base.replace("/proxy/5173/", "/proxy/8000/").replace(/\/$/, "")
  }
  return origin
}

/** Ruft den Test-Endpunkt /api/hello auf und liefert die Nachricht zurück. */
export async function getHello(): Promise<string> {
  const res = await fetch(`${apiBaseUrl()}/api/hello`)
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const data = (await res.json()) as { message: string }
  return data.message
}
