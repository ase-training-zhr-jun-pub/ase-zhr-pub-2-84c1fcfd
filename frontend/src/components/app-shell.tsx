import { NavLink, Outlet, Link } from "react-router-dom"
import { CalendarCheck, Moon, Sun, Search, CalendarDays } from "lucide-react"
import { AKTUELLER_NUTZER } from "@/lib/mock-data"
import { useBooking } from "@/lib/booking-store"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { BackendStatus } from "@/components/backend-status"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

const NAV = [
  { to: "/raeume-finden", label: "Räume finden", icon: Search },
  { to: "/meine-buchungen", label: "Meine Buchungen", icon: CalendarDays },
]

export function AppShell() {
  const { theme, toggleTheme, buchungen } = useBooking()
  const anstehend = buchungen.filter((b) => b.eigene).length

  return (
    <div className="flex min-h-svh flex-col bg-muted/30">
      <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
        <div className="mx-auto flex h-14 w-full max-w-6xl items-center gap-3 px-4 sm:gap-6">
          <Link to="/raeume-finden" className="flex items-center gap-2 font-semibold">
            <span className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <CalendarCheck className="size-4" />
            </span>
            Calvin
          </Link>

          <nav className="flex items-center gap-1">
            {NAV.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-accent text-accent-foreground"
                      : "text-muted-foreground hover:bg-accent/60 hover:text-foreground",
                  )
                }
              >
                <Icon className="size-4" />
                <span className="hidden sm:inline">{label}</span>
                {to === "/meine-buchungen" && anstehend > 0 && (
                  <span className="ml-0.5 rounded-full bg-primary px-1.5 text-xs text-primary-foreground">
                    {anstehend}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <BackendStatus />
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              aria-label="Theme wechseln"
            >
              {theme === "light" ? <Moon className="size-4" /> : <Sun className="size-4" />}
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger
                render={<button className="flex items-center gap-2 rounded-full outline-none" />}
              >
                <Avatar className="size-8">
                  <AvatarFallback>{AKTUELLER_NUTZER.initialen}</AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <div className="font-medium">{AKTUELLER_NUTZER.name}</div>
                  <div className="text-xs font-normal text-muted-foreground">
                    {AKTUELLER_NUTZER.rolle}
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem render={<Link to="/meine-buchungen" />}>
                  Meine Buchungen
                </DropdownMenuItem>
                <DropdownMenuItem disabled>Einstellungen</DropdownMenuItem>
                <DropdownMenuItem disabled>Abmelden</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6">
        <Outlet />
      </main>
    </div>
  )
}
