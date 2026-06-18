"""Calvin Booking Service – FastAPI-Anwendung.

Minimales, lauffähiges Backend-Gerüst (Übung 2). Bietet aktuell einen
Hello-World-Endpunkt zum Testen der Verbindung zwischen Frontend (SPA) und
Backend sowie einen Health-Check.
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="Calvin Booking Service",
    description="REST API für die Konferenzraum-Buchung von Calvin",
    version="0.1.0",
)

# CORS: Die SPA (Frontend) muss das Backend aufrufen dürfen.
# Im Prototyp werden alle Origins erlaubt (kein Cookie-/Credentials-Flow),
# damit der Zugriff auch über die Codespace-/Proxy-URL funktioniert.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def root() -> dict[str, object]:
    """Einstiegspunkt mit Übersicht der verfügbaren Endpunkte."""
    return {
        "service": "calvin-booking-service",
        "docs": "/docs",
        "endpoints": ["/api/hello", "/api/health"],
    }


@app.get("/api/hello")
def hello() -> dict[str, str]:
    """Test-Endpunkt zur Verbindungsprüfung zwischen Frontend und Backend."""
    return {"message": "Hello World!"}


@app.get("/api/health")
def health() -> dict[str, str]:
    """Health-Check des Booking Service."""
    return {"status": "ok", "service": "calvin-booking-service"}
