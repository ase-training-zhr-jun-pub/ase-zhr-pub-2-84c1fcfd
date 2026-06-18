Übung 1 (DEMO): Glossar
Der Startpunkt für unser System, das wir in diesem Training zusammen entwickeln, ist die Produktvision. In der Produktvision kommen viele Begriffe aus unserer Ubiquitous Language vor. Damit alle Begrifflichkeiten für den KI-Agenten klar definiert sind und der Agent sich an die Ubiquitous Language hält, definieren wir ein Glossar.
Startpunkt: `uebung-1-1`
Aufgabe:
Unter `docs/product/product-vision.md` findest du die Produktvision. Erstelle aus der Produktvision ein Glossar und lege es unter `docs/product/glossary.md` ab.

Übung 2: Proto Persona
Im Repository haben wir schon ein Glossar vorbereitet.
Startpunkt: `uebung-1-2`
Aufgabe
Lasse den KI-Agenten eine Proto-Persona für den INNOQ-Mitarbeiter auf Basis der Dokumente im Docs-Verzeichnis erstellen. Die Persona soll unter `docs/product/personas/innoq-mitarbeiter.md` abgelegt werden.

Übung 4: User Story
Nachdem wir jetzt unser erstes Epic in unserem Backlog haben, wollen wir auch unsere User Stories zum Backlog hinzufügen
Startpunkt: `uebung-1-4`

Übung 3: Epic
In dem User-Story-Map-Workshop haben wir entdeckt, was passieren muss, um die User-Journey umzusetzen. Eine Markdown-Repräsentation existiert jetzt im Repository unter `docs/product/user-story-maps/raumbuchung.md`.
Die Backbone-Items aus der User-Story-Map lassen sich zu Epics mappen. Die Post-its unter den Backbone-Items lassen sich zu User-Stories übertragen.
Startpunkt: `uebung-1-3`
Aufgabe:
Erstelle einen Skill, der aus einem Backbone-Item der User-Story-Map einheitliche Epics erstellt.
Anforderungen:
•	Das Backbone Item und die User-Story-Map muss über die `$ARGUMENTS` übergeben werden
•	Das Epic entspricht dem Backbone-Item.
•	Epics werden unter `docs/product/backlog` abgelegt.
•	Im Epic gibt es eine Liste an zugehörigen User-Stories. Wichtig: Die User-Story-Tickets werden noch nicht erstellt. Es werden nur die User-Story-Sätze im Epic aufgelistet.
•	Alle Epics sind einheitlich fortlaufend benannt als: `CLVN-<NUMBER>-EPIC-<NAME>` ohne doppelte Ticketnummern
Commands werden unter `.claude/commands` abgelegt. Erstelle also eine Markdown-Datei `.claude/skills/epic/SKILL.md`, in der der Prompt zum Erstellen des Epics liegt. Mit `/epic` kannst du den Skill dann ausführen. Sollte `/epic` nicht gefunden werden, oder die Änderungen aus dem Prompt nicht berücksichtigt werden, musst du Claude Code neu starten.
Docs:
https://code.claude.com/docs/en/skills

Aufgabe:
Erstelle einen Skill, der aus der Liste an User-Stories im Epic einheitliche User-Story-Tickets im Backlog erstellt.
Anforderungen:
•	Das Epic muss über die `$ARGUMENTS` übergeben werden
•	Der Agent findet eigenständig heraus, für welche User-Story im Epic ein Ticket erstellt werden soll
•	Im Ticket gibt es eine Beschreibung der User Story, Akzeptanzkriterien und ein DoD (Definition of Done).
•	Das zugehörige Epic wird verlinkt
•	Alle Stories sind einheitlich fortlaufend benannt als: `CLVN-<NUMBER>-STORY-<NAME>` ohne doppelte Ticketnummern

•	Übung 5: 
Frontend-Prototyp bauen
•	Wir haben inzwischen einen kompletten Backlog vorbereitet. Bevor wir weiter an einzelnen Stories feilen, wollen wir die wichtigsten Abläufe greifbar machen und mithilfe unseres KI-Agenten einen Frontend-Prototyp der Buchungs-Anwendung bauen.
•	Bei dieser Übung darfst du bewusst kreativ sein: Der Agent darf gerne neue Funktionalität ergänzen, die im Backlog noch gar nicht spezifiziert ist. Es geht nicht um Vollständigkeit oder strikte Konformität zur Spezifikation, sondern darum, schnell etwas Anfassbares zu erzeugen und zu beobachten, wie eigenständig der Agent sinnvolle Produkt- und UI-Entscheidungen trifft.
•	Startpunkt: main
•	Aufgabe:
•	Nutze den Skill frontend-prototype, um mit dem KI-Agenten einen lauffähigen Frontend-Prototyp zu bauen. Gib dem Agenten dabei Raum, eigene Ideen einzubringen und das UI über den bestehenden Backlog hinaus zu erweitern
bung 1: Qualitätsanforderungen

Unter `docs/architektur` bauen wir jetzt unsere Architekturdokumentation auf. Damit die technischen Anforderungen klarer werden, wollen wir Qualitätsanforderungen in Form von Qualitätsszenarien definieren.

: `uebung-2-1`

Aufgabe:
Erstelle fünf Qualitätsszenarien für das System und lege sie unter `docs/architektur/qualitätsanforderungen.md` ab. Verlinke außerdem die Datei in der Readme der Architekturdokumentation.

Nutze dafür einen Interview-Prompt. Das bedeutet, die KI interviewt dich zuerst und benutzt das Interview als Kontext für die Qualitätsszenarien.

Template:
<Environment> <Source> <Event> <Artifact> <Response> <Measure>

Beispiel:
In normal use, a consultant views the bookings of an office on the Calvin Website. The bookings are visible and interactive (first contentful paint) in 300ms for 95% of the requests.

Docs:
https://docs.arc42.org/section-10/

Übung 2: Entscheidungen treffen

Die Architekturdokumentation ist weiter gewachsen.

Es gab außerdem die Entscheidung, dass das Buchen der Räume in einen einzelnen Service ausgelagert werden soll. Jetzt ist offen, welche Technologie für den Booking-Service gewählt werden soll.

Startpunkt: `uebung-2-2`

Aufgabe:
Entscheide zusammen mit dem Agenten welche Technologie der Service nutzen soll. Wäge dazu die Vor- und Nachteile von drei Technologien ab. Dokumentiere deine Entscheidung anschließend in einem ADR unter `docs/architektur/adrs/ADR-001-technologie-stack-fuer-booking-service.md`.

Anforderungen:
Du wirst in einer späteren Aufgabe diesen Service implementieren. Nutze also eine Technologie in der du dich auskennst.
REST-API
Kompatibilität mit dateibasierter Datenbank z.B. SQLite, H2, ...
Perspektivisch muss eine Okta-Integration möglich sein
Schnelle Entwicklung möglich

Übung 3: 
Dokumentation

Das Team hat weitere Entscheidungen getroffen und diese als ADRs dokumentiert.
Der Ressource-Service wird in die SPA integriert. Die Standorte, Räume und Ausstattungen werden als Mock-Daten in der SPA hinterlegt. Der Booking-Service arbeitet nur mit den IDs aus den Mock-Daten.
Wir verzichten auf eine Okta-Integration für den Prototypen. Diese liefern wir nach, wenn das System in Produktion geht. Wir setzen stattdessen auf Basic-Auth ohne Passwörter, damit wir schnell mit verschiedenen Nutzern testen können und gleichzeitig keine Abhängigkeiten zu Drittsystemen haben.

Startpunkt: `uebung-2-3`

Aufgabe:
Passe die bisherige Dokumentation an die neuen Entscheidungen aus den ADRs an. Erweitere die Architekturdokumentation außerdem um `docs/architektur/technische-schulden.md` für technische Schulden.

´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´´
Übung 1: SDK Setup

In der letzten Übung habt ihr euch für eine Technologie für euer Backend entschieden. Damit ihr mit dieser Technologie auch entwickeln könnt, müssen in eurem Codespace die nötigen SDKs und VS‑Code‑Extensions installiert werden. 
Aufgabe:
Erstellt mithilfe von Claude Code ein Bash-Skript, das die nötigen SDKs für eure Backend-Technologie installiert und legt es im Repository unter `/scripts/install-sdk.sh` ab. Führt es nun aus und installiert das SDK.

Öffnet außerdem den Extensions-Tab und installiert die für eure Technologie notwendigen Extensions. Welche die notwendigen Extensions sind, könnt ihr bei Claude Code erfragen. Fügt die neu installierten Extensions zusätzlich der `devcontainer.json` hinzu. Siehe Bild.


Hinweis:
Nach einem Neustart des Codespaces müsst ihr das Skript zum Installieren des SDKs neu ausführen. Um das zu automatisieren, könnt ihr auch in der `devcontainer.json` das Skript automatisch mit als `onCreateCommand` ausführen. Dependencies könnt ihr dann automatisiert im `postCreateCommand` installieren lassen

Übung 2: Backend aufsetzen

Damit wir in den folgenden Übungen mit der "richtigen" Implementierung starten können, müssen wir unser Backend erst richtig aufsetzen.

Aufgabe:
Erzeuge eine lauffähige Backend-Anwendung in eurer gewählten Technologie.
Nutze einen Initializer. Z. B. Spring Initializr / `rails new`/ `npx create-next-app` / etc.
Das Backed muss unter `/backend` liegen.
Erzeuge einen Endpunkt unter `/api/hello`, der `Hello World!` antwortet
Installiere die Dependencies des Frontends über `npm ci` und starte es über `npm run dev`
Verbinde das Frontend mit dem Backend und frage den `/api/hello`-Endpunkt an und gebe das Ergebnis aus, um eine laufende Verbindung zwischen Front- und Backend zu testen.

Hinweis für Codespaces im Web:
Da Front- und Backend innerhalb des Codespaces laufen, können wir nicht über `localhost` zugreifen. GitHub macht aber ein automatisches Port-Forwarding und bietet den Port unter `https://CODESPACENAME-PORT.app.github.dev` an. Unser Frontend (SPA) kann über diese URL auf die Backend-API zugreifen.

Nötiges Setup:
Im Frontend-Code die Codespace-URL zum Zugriff auf die Backend-API verwenden
Den Backend-Port auf öffentlich gestellt werden. Sonst kann das Frontend ohne entsprechende GitHub-Credentials in den Request-Headern nicht auf das Backend zugreifen. Siehe Screenshot
Im Backend CORS für die Frontend-Codespace-URL erlauben.

Übung 3: Agent Setup

Um dem Agenten mit dem Kontext zu helfen und zusätzliche Tools zur Verfügung zu stellen, müssen wir in richtig aufsetzen.

1. Aufgabe:

 Context-File
Erstelle eine `CLAUDE.md` Datei im `/backend` Verzeichnis. Diese wird dann nur in den Kontext geladen, wenn der Agent im Backend-Ordner arbeiten möchte. Die Datei sollte Informationen über Folgendes enthalten:
Link zur Domänen- und Architekturdokumentation
Backend-Technologie
Allgemeine Ordner-Struktur
Allgemeine Backend-Architektur (Layered, Hexagonal, ...)
Wichtige Dateien
Wichtige Bash-Commands
Code Smells
Run Configurations
Andere Informationen, die wichtig für Claude Code sind

2. Aufgabe:

 Hooks Erstelle eine Settings-Datei  `/.claude/settings.json`Füge eine Hook hinzu, die bei Writes und Edits den Formatter eurer Backend-Sprache ausführt.

Teste anschließend, ob die Hook funktioniert.

Doku:
https://docs.anthropic.com/en/docs/claude-code/hooks#project-specific-hook-scripts
https://docs.anthropic.com/en/docs/claude-code/hooks-guide#code-formatting-hook

3. Aufgabe: MCPs
Füge Context7 und Playwright als MCP-Server im Project Scope hinzu. Die MCP-Server sollten dann in der `.mcp.json` konfiguriert sein.

Teste anschließend beide MCP-Server.

Suche anschließend nach weiteren spannenden MCP-Servern für deine Technologie. Eine Sammlung findest du unter anderem unter:
https://github.com/punkpeye/awesome-mcp-servers
Hinweis:
Du benötigst keinen API-Key für Context7. Nur wenn die Rate Limits nicht mehr reichen.

Für Playwright musst du in den Codespaces die `--no-sandbox` und `--isolated` Flags setzen.

Docs:
https://github.com/upstash/context7
https://github.com/microsoft/playwright-mcp
https://docs.anthropic.com/en/docs/claude-code/mcp#project-scope


4. Aufgabe: LSP

Suche nach bestimmten Funktionen oder Methoden im Frontend und/oder Backend. Claude wird wahrscheinlich eine Volltextsuche machen. Das geht auch besser!

Installiere Plugins für LSP-Unterstützung - Typescript fürs Frontend und das passende LSP-Plugin fürs Backend. Plugins lassen sich in Claude übers Command /plugin installieren. Dann im Suchfeld die gewünschte Programmiersprache eingeben und eine LSP-Option auswählen. Das Plugin sollte automatisch auch einen LSP-Server installieren, sodass man nichts mehr machen muss.

Eine Liste mit den Sprachen, die Anthropic anbietet, findet man hier: https://code.claude.com/docs/en/discover-plugins#code-intelligence

Nachdem das Plugin installiert ist, wiederhole die Suche vom Anfang der Aufgabe. Jetzt sollte Claude keine Volltextsuche mehr machen, sondern über das LSP-Plugin die Funktionen/Methoden finden und in den Treffern die Source-Dateien mit den passenden Codezeilen anzeigen.



Übung 5: Planning & Task Breakdown

Nachdem wir gesehen haben, dass Vibe-Coding auf diese Art und Weise Glücksspiel ist und das Ergebnis alleine durch die Menge an Code kaum reviewbar scheint, kommen wir zum Schluss, dass Anforderungen alleine mit Agenten nicht ausreichen. Wir müssen weiterhin richtiges Software-Engineering betreiben, um zuverlässig zu guten Ergebnissen zu kommen.

Wir schmeißen also die Ergebnisse des Vibe-Codings weg und fangen noch einmal neu an.

Im richtigen Software-Engineering würden wir uns erst einmal überlegen, wie wir etwas umsetzen wollen und was dafür sinnvolle Aufgabenpakete sind. Das machen wir jetzt auch.

Wir möchten Story 016 Sprints umsetzen und fangen mit einem Planning & Task Breakdown an. Unterstützend dafür gibt es einen Command `/plan`

Aufgabe:
Wechsle zurück auf main
Starte Claude Code neu, ohne das `--dangerously-skip-permissions`-Flag
Sieh dir Story 016 an und plane mit dem Agenten zusammen, wie die Story umgesetzt werden soll. Breche die Story dann in sinnvolle Subtasks herunter, die wieder als Tickets in den Backlog gelegt werden. Jeder Subtask soll eine reviewbare Einheit an Code werden.Nutze dafür den `/plan` Command.
Committe die neuen Tickets


Nutzung des Plan Commands:

Nutze den Command so: `/plan @userstory`. Der Command plant dann mit dir zusammen die Story und erstellt automatisch am Ende die Subtasks an der richtigen Stelle.