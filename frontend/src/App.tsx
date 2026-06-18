import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import { BookingProvider } from "@/lib/booking-store"
import { TooltipProvider } from "@/components/ui/tooltip"
import { Toaster } from "@/components/ui/sonner"
import { AppShell } from "@/components/app-shell"
import { RaeumeFindenPage } from "@/pages/raeume-finden"
import { RaumDetailsPage } from "@/pages/raum-details"
import { BuchenPage } from "@/pages/buchen"
import { MeineBuchungenPage } from "@/pages/meine-buchungen"

// Basis-Pfad aus Vite (hinter dem Proxy z.B. "/…/proxy/5173/"), lokal "/"
const basename = import.meta.env.BASE_URL.replace(/\/$/, "") || "/"

function App() {
  return (
    <BookingProvider>
      <TooltipProvider delay={200}>
        <BrowserRouter basename={basename}>
          <Routes>
            <Route element={<AppShell />}>
              <Route index element={<Navigate to="/raeume-finden" replace />} />
              <Route path="/raeume-finden" element={<RaeumeFindenPage />} />
              <Route path="/raeume/:raumId" element={<RaumDetailsPage />} />
              <Route path="/buchen/:raumId" element={<BuchenPage />} />
              <Route path="/meine-buchungen" element={<MeineBuchungenPage />} />
              <Route path="*" element={<Navigate to="/raeume-finden" replace />} />
            </Route>
          </Routes>
        </BrowserRouter>
        <Toaster richColors position="top-right" />
      </TooltipProvider>
    </BookingProvider>
  )
}

export default App
