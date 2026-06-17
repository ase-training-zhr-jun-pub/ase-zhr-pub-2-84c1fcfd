// Globaler Zustand des Prototyps (kein Backend): Buchungen, Favoriten, Theme.
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react"
import { SEED_BUCHUNGEN, type Buchung } from "@/lib/mock-data"

interface BookingState {
  buchungen: Buchung[]
  addBuchung: (b: Omit<Buchung, "id" | "gebuchtVon" | "eigene">) => Buchung
  updateBuchung: (id: string, patch: Partial<Buchung>) => void
  stornieren: (id: string) => void
  buchungById: (id: string) => Buchung | undefined
  favoriten: string[]
  toggleFavorit: (raumId: string) => void
  istFavorit: (raumId: string) => boolean
  theme: "light" | "dark"
  toggleTheme: () => void
}

const BookingContext = createContext<BookingState | null>(null)

function ladeState<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

let idCounter = 0
function neueId(): string {
  idCounter++
  return `b-${Date.now()}-${idCounter}`
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const [buchungen, setBuchungen] = useState<Buchung[]>(() =>
    ladeState("calvin.buchungen", SEED_BUCHUNGEN),
  )
  const [favoriten, setFavoriten] = useState<string[]>(() =>
    ladeState<string[]>("calvin.favoriten", []),
  )
  const [theme, setTheme] = useState<"light" | "dark">(() =>
    ladeState<"light" | "dark">("calvin.theme", "light"),
  )

  useEffect(() => {
    localStorage.setItem("calvin.buchungen", JSON.stringify(buchungen))
  }, [buchungen])
  useEffect(() => {
    localStorage.setItem("calvin.favoriten", JSON.stringify(favoriten))
  }, [favoriten])
  useEffect(() => {
    localStorage.setItem("calvin.theme", JSON.stringify(theme))
    document.documentElement.classList.toggle("dark", theme === "dark")
  }, [theme])

  const addBuchung = useCallback<BookingState["addBuchung"]>((b) => {
    const neu: Buchung = {
      ...b,
      id: neueId(),
      gebuchtVon: "Mara Berger",
      eigene: true,
    }
    setBuchungen((prev) => [...prev, neu])
    return neu
  }, [])

  const updateBuchung = useCallback<BookingState["updateBuchung"]>((id, patch) => {
    setBuchungen((prev) => prev.map((b) => (b.id === id ? { ...b, ...patch } : b)))
  }, [])

  const stornieren = useCallback<BookingState["stornieren"]>((id) => {
    setBuchungen((prev) => prev.filter((b) => b.id !== id))
  }, [])

  const buchungById = useCallback(
    (id: string) => buchungen.find((b) => b.id === id),
    [buchungen],
  )

  const toggleFavorit = useCallback<BookingState["toggleFavorit"]>((raumId) => {
    setFavoriten((prev) =>
      prev.includes(raumId) ? prev.filter((r) => r !== raumId) : [...prev, raumId],
    )
  }, [])

  const istFavorit = useCallback(
    (raumId: string) => favoriten.includes(raumId),
    [favoriten],
  )

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === "light" ? "dark" : "light"))
  }, [])

  const value = useMemo<BookingState>(
    () => ({
      buchungen,
      addBuchung,
      updateBuchung,
      stornieren,
      buchungById,
      favoriten,
      toggleFavorit,
      istFavorit,
      theme,
      toggleTheme,
    }),
    [buchungen, addBuchung, updateBuchung, stornieren, buchungById, favoriten, toggleFavorit, istFavorit, theme, toggleTheme],
  )

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useBooking(): BookingState {
  const ctx = useContext(BookingContext)
  if (!ctx) throw new Error("useBooking muss innerhalb von BookingProvider genutzt werden")
  return ctx
}
