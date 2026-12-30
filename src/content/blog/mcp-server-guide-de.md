---
title: MCP-Server entwickeln – eine Anleitung aus zwei produktiven Servern
date: 2026-12-30
lang: de
translationKey: mcp-server-guide
excerpt: Was ein MCP-Server ist, wie man seine Werkzeuge entwirft, wie Anmeldung und Berechtigungen funktionieren und wie man ihn testet und betreibt – aus der Entwicklung der Server hinter OnDuty und Nisura.
seoTitle: "MCP-Server entwickeln: eine Anleitung aus der Praxis"
seoDescription: >-
  MCP-Server entwickeln: Werkzeuge, Ressourcen, Transport, OAuth-Anmeldung, Berechtigungen, Tests und Betrieb – Erfahrungen aus zwei MCP-Servern im Einsatz.
tags: AI, MCP, Architecture
readingTime: 9 Min. Lesezeit
firstHand: true
keyPoints:
  - >-
      Ein MCP-Server stellt KI-Clients wie ChatGPT und Claude drei Dinge bereit: Werkzeuge (Aktionen), Ressourcen (lesbare Daten) und Prompts (wiederverwendbare Vorlagen).
  - >-
      Entfernte MCP-Server laufen über Streamable HTTP; stdio ist für lokale Server, die der Client selbst startet. Ein Server für Kunden braucht den entfernten Transport.
  - >-
      Im Autorisierungsmodell von MCP ist der Server ein OAuth-Resource-Server: Nutzer melden sich mit ihrem eigenen Konto an, geteilte API-Schlüssel gibt es nicht.
  - >-
      Werkzeuge sollten Aufgaben abbilden („verfügbare Mitarbeitende für eine Schicht finden“), nicht je einen REST-Endpunkt; zwischen achtzig ähnlichen Werkzeugen wählt ein Modell schlecht.
  - >-
      Lesen darf sofort laufen; Schreiben sollte eine Vorschau liefern, erst nach Bestätigung ausgeführt werden und im selben Audit-Log landen wie Änderungen in der App.
sources:
  - title: Model Context Protocol specification
    url: https://modelcontextprotocol.io/specification
    publisher: Model Context Protocol
    note: Grundbausteine, Transporte, Lebenszyklus und Autorisierungsmodell.
  - title: MCP TypeScript SDK
    url: https://github.com/modelcontextprotocol/typescript-sdk
    publisher: Model Context Protocol
    note: Das offizielle SDK aus dem Beispiel unten.
  - title: MCP Inspector
    url: https://github.com/modelcontextprotocol/inspector
    publisher: Model Context Protocol
    note: Das offizielle Werkzeug, um die Werkzeuge eines Servers während der Entwicklung von Hand aufzurufen.
  - title: "RFC 9728: OAuth 2.0 Protected Resource Metadata"
    url: https://www.rfc-editor.org/rfc/rfc9728
    publisher: IETF
    note: Wie ein MCP-Server Clients mitteilt, welchen Autorisierungsserver sie nutzen sollen.
  - title: OWASP Top 10 for LLM Applications
    url: https://genai.owasp.org/llm-top-10/
    publisher: OWASP
    note: Prompt Injection und zu weit gefasste Handlungsfreiheit, die beiden wichtigsten Risiken für MCP-Server.
---

In einem [früheren Beitrag](/de/blog/mcp-first-saas) habe ich begründet, warum SaaS-Produkte ihren MCP-Server zusammen mit der Oberfläche ausliefern sollten. Dieser Beitrag ist die praktische Fortsetzung: wie man einen MCP-Server tatsächlich entwickelt. Er beruht auf den beiden Servern, die ich produktiv betreibe, für OnDuty (Dienstplanung für Sicherheits- und Außendienstunternehmen) und Nisura (Quantifizierung von Cyber-Risiken).

## Was ein MCP-Server ist

MCP, das Model Context Protocol, ist der offene Standard, über den ChatGPT, Claude und die meisten Agenten-Werkzeuge externe Systeme anbinden. Die KI-Anwendung ist der **Client**, Ihr Produkt stellt einen **Server** bereit. Der Server bietet drei Arten von Bausteinen an:

| Baustein | Was er ist | Beispiel |
| --- | --- | --- |
| Werkzeuge (Tools) | Aktionen, die das Modell mit typisierten Eingaben aufrufen kann | `find_available_employees`, `swap_shifts` |
| Ressourcen | Daten, die der Client lesen kann | Übergabenotizen eines Objekts, ein Risikobericht |
| Prompts | Wiederverwendbare Vorlagen zur Auswahl | „Wöchentliche Besetzungsprüfung“ |

In der Praxis steckt der meiste Nutzen in den Werkzeugen. Ressourcen und Prompts lohnen sich, sobald die Werkzeuge funktionieren.

## Lokal oder entfernt: zuerst den Transport wählen

MCP definiert zwei Transporte. **stdio** startet den Server als lokalen Prozess des Clients, das passt für Entwicklerwerkzeuge auf einem Rechner. **Streamable HTTP** betreibt den Server als Webdienst, den jeder Client über das Netz erreicht.

Ein Server für Ihre Kunden ist ein entfernter Server: Er läuft neben Ihrem Produkt unter Ihrer Domain, und alle Nutzer verbinden sich mit demselben Endpunkt, jeweils mit dem eigenen Konto. Diese eine Entscheidung prägt den Rest: Anmeldung, Rate Limits, Logging und Deployment funktionieren wie bei einer öffentlichen API.

## Werkzeuge als Aufgaben entwerfen, nicht als Tabellen

Hier gehen die meisten ersten Versuche schief. Wer für jeden REST-Endpunkt ein Werkzeug erzeugt, gibt dem Modell dutzende fast gleiche Optionen und lässt es Daten verknüpfen, die der Server selbst hätte verknüpfen können.

Ein gutes Werkzeug entspricht einer Sache, die ein Nutzer erledigt haben will:

- **Aufgabenorientiert:** „Finde Mitarbeitende, die am Samstagabend für Objekt X frei sind und ihre Wochenstunden noch nicht erreicht haben.“ Ein Werkzeug, ein klarer Zweck.
- **Nicht tabellenorientiert:** drei Aufrufe an `/employees`, `/shifts` und `/absences`, die das Modell selbst zusammenführen muss.

Name und Beschreibung liest das Modell, wenn es ein Werkzeug auswählt. Behandeln Sie sie deshalb wie Produkttexte: was das Werkzeug tut, wann man es nutzt und was es zurückgibt. Eingabeschemas sollten klein und typisiert sein, mit Aufzählungen, wo die möglichen Werte bekannt sind.

Ein minimales Werkzeug mit dem offiziellen TypeScript-SDK sieht so aus (API von SDK 1.x):

```ts
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { z } from 'zod'

const server = new McpServer({ name: 'onduty', version: '1.0.0' })

server.registerTool(
  'find_available_employees',
  {
    title: 'Verfügbare Mitarbeitende finden',
    description:
      'Findet Mitarbeitende, die für eine Schicht frei sind und ihre Wochenarbeitszeit noch nicht erreicht haben. Vor jedem Vorschlag nutzen, wer eine Schicht übernehmen könnte.',
    inputSchema: {
      siteId: z.string(),
      start: z.string().describe('Schichtbeginn im Format ISO 8601'),
      end: z.string().describe('Schichtende im Format ISO 8601'),
    },
  },
  async ({ siteId, start, end }, extra) => {
    // Derselbe Service, dieselbe Berechtigungsprüfung wie in der Web-App, als angemeldeter Nutzer.
    const people = await scheduling.findAvailable(currentUser(extra), { siteId, start, end })
    return { content: [{ type: 'text', text: JSON.stringify(people) }] }
  },
)
```

Der Handler ruft dieselbe Service-Schicht auf wie die Web-App. Genau darum geht es: Der MCP-Server ist eine weitere Tür in das Produkt, kein zweites Produkt mit eigenen Regeln.

## Anmeldung und Berechtigungen

Im Autorisierungsmodell von MCP ist ein entfernter Server ein **OAuth-Resource-Server**. Der Client erfährt aus den Protected-Resource-Metadaten des Servers (RFC 9728), welchen Autorisierungsserver er nutzen soll. Der Nutzer meldet sich mit seinem eigenen Konto an, und jede Anfrage trägt ein Token für genau diesen Nutzer.

Daraus folgen drei Regeln:

1. **Keine geteilten API-Schlüssel.** Jeder Aufruf läuft als echter Nutzer, Sie wissen also, wer was getan hat.
2. **Eine Berechtigungsschicht.** Werkzeugaufrufe durchlaufen exakt dieselben Prüfungen wie die Oberfläche. Wer in der App den Dienstplan einer anderen Filiale nicht sieht, sieht ihn auch über den Assistenten nicht.
3. **Enge Scopes, kurze Sitzungen, sofortiger Widerruf.** Ein Token in einem Assistenten liegt an mehr Orten, als Sie kontrollieren.

## Lesen läuft, Schreiben wird bestätigt

Einen Dienstplan zu lesen ist harmlos. Zwei Schichten zu tauschen nicht. Bewährt hat sich dieses Muster:

- Lesende Werkzeuge laufen sofort.
- Schreibende Werkzeuge liefern zuerst eine **Vorschau** der Änderung („Ahmed wechselt in den Spätdienst am Dienstag, Lena in den Frühdienst“) und werden erst nach Bestätigung ausgeführt.
- Jede Änderung landet im **selben Audit-Log** wie eine Änderung in der Oberfläche, mit gekennzeichneter Quelle.

Das begrenzt auch den Schaden durch Prompt Injection. Text in Ihren Daten, etwa ein Ticket, eine E-Mail oder ein Dokument, kann versuchen, dem Modell Anweisungen zu geben. Wenn kein Schreibvorgang ohne bestätigte Vorschau läuft, kann eine eingeschleuste Anweisung nichts unbemerkt verändern.

## Den Server testen wie eine API, die Werkzeuge wie Texte

Zwei Arten von Tests zählen:

- **Funktionstests** für jedes Werkzeug: Eingaben, Berechtigungen, Fehler. Während der Entwicklung können Sie mit dem MCP Inspector Werkzeuge von Hand aufrufen und sehen genau, was der Client sieht.
- **Routing-Tests:** ein fester Satz realistischer Anfragen („Wer kann am Samstag übernehmen?“), die das Modell zum richtigen Werkzeug führen müssen. Lassen Sie sie vor jedem Release laufen, denn schon eine umformulierte Beschreibung kann ändern, welches Werkzeug das Modell wählt.

## Betrieb wie bei einer öffentlichen API

Ein entfernter MCP-Server ist Produktionsinfrastruktur. Er braucht dieselbe Sorgfalt wie jeder öffentliche Endpunkt: Rate Limits pro Nutzer, strukturierte Logs für jeden Werkzeugaufruf, Metriken für Latenz und Fehler, Alarme und versionierte Releases. Wenn Sie bereits einen Observability-Stack betreiben, gehört der Server vom ersten Tag an dazu.

## Wo man anfängt

Bei einem bestehenden Produkt klein anfangen. Nehmen Sie die drei oder vier Fragen, die Kunden am häufigsten stellen, bauen Sie dafür lesende Werkzeuge und liefern Sie aus. Das ist fast ohne Risiko und zeigt schnell, welche Fragen Nutzer tatsächlich über den Assistenten stellen. Schreibende Werkzeuge kommen dann einzeln hinzu, jeweils mit Vorschau, Bestätigung und Audit.

Wenn Sie Unterstützung beim Entwurf oder bei der Entwicklung eines MCP-Servers für Ihr Produkt möchten: Das ist [Arbeit, die ich mache](/de/mcp-server-development).
