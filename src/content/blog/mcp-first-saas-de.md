---
title: MCP first – warum SaaS-Produkte aus dem Chatfenster heraus nutzbar sein sollten
date: 2026-12-08
lang: de
translationKey: mcp-first-saas
excerpt: Viele planen ihren Tag längst in ChatGPT und Claude. Was die Zahlen über die Nutzung von Konnektoren sagen, was wir bei OnDuty und Nisura erlebt haben und warum ein neues SaaS-Produkt seinen MCP-Server zusammen mit der Oberfläche ausliefern sollte.
seoTitle: MCP first – warum SaaS früh einen Konnektor braucht
seoDescription: >-
  Konnektoren in ChatGPT und Claude wachsen schnell. Was die Daten zeigen, was wir bei OnDuty und Nisura sahen und wie man SaaS-Produkte MCP first baut.
tags: Architecture, AI, Product
readingTime: 8 Min. Lesezeit
firstHand: true
keyPoints:
  - >-
      ChatGPT erreichte 2026 1,2 Milliarden wöchentliche Nutzer, doch kein Anbieter veröffentlicht, wie viele davon Konnektoren nutzen; der beste öffentliche Näherungswert sind Unternehmensdaten.
  - >-
      In den Unternehmensdaten von OpenAI nutzen 9 % der wöchentlich Aktiven in typischen Firmen Plugins, 21 % in den KI-intensivsten Firmen und 95 % bei OpenAI selbst.
  - >-
      Die monatlichen npm-Downloads des offiziellen MCP-SDK stiegen von rund 35 Millionen im November 2025 auf 379 Millionen im November 2026.
  - >-
      Bei OnDuty wollten neue Kunden Dienste über den Konnektor planen, weil Disponenten selten am Schreibtisch sitzen, wenn eine Lücke entsteht.
  - >-
      MCP first heißt, Abläufe als Aufgaben zu entwerfen, mit derselben Rechteprüfung und demselben Audit-Log wie die Oberfläche, statt jeden Endpunkt als Tool zu verpacken.
sources:
  - title: ChatGPT now has 1.2 billion weekly users, OpenAI says
    url: https://www.theverge.com/ai-artificial-intelligence/1002265/chatgpt-now-has-1-2-billion-weekly-users-openai-says
    publisher: The Verge
    note: Die Zahl, die OpenAI am 29. September 2026 auf dem DevDay nannte.
  - title: "Enterprise signals: What frontier firms are doing differently"
    url: https://openai.com/signals/enterprise-data/
    publisher: OpenAI
    note: Wöchentliche Plugin-Nutzung unter aktiven Nutzern in typischen Firmen, Spitzenfirmen und bei OpenAI, Stand Mitte 2026.
  - title: "@modelcontextprotocol/sdk download counts"
    url: https://api.npmjs.org/downloads/range/2025-11-01:2026-11-30/@modelcontextprotocol/sdk
    publisher: npm
    note: Monatssummen für November 2025 und November 2026.
  - title: How many apps are there in Claude and ChatGPT? (2026)
    url: https://www.nicolassitter.com/research/mcp-apps-census-2026
    publisher: Nicolas Sitter
    note: Eine eigene Zählung beider Verzeichnisse im August 2026, einschließlich der monatlichen Neuzugänge bei Claude.
  - title: "AI usage in the real world: MCP, agents and attribution data"
    url: https://www.appsflyer.com/resources/reports/ai-usage-report-2026/
    publisher: AppsFlyer
    note: Kontowachstum, Host-Anteile und Wiederkehr für den MCP-Server eines SaaS-Anbieters, Januar bis Mai 2026.
  - title: Model Context Protocol specification
    url: https://modelcontextprotocol.io/specification
    publisher: Model Context Protocol
    note: Das Protokoll hinter den Konnektoren in Claude, ChatGPT und den meisten Agent-Werkzeugen.
---

Das erste Fenster, das viele morgens öffnen, ist nicht mehr das Postfach. Immer öfter ist es ChatGPT oder Claude. Dort fragen sie, was heute ansteht, entwerfen die Antwort an einen schwierigen Kunden und prüfen vor einem Termin noch schnell eine Zahl. Jedes SaaS-Produkt, das sie nutzen, ist ein weiterer Tab, für den sie dieses Fenster verlassen müssen.

Ein Konnektor nimmt diesen Schritt weg. Mit einem MCP-Server (Model Context Protocol, der offene Standard, über den ChatGPT, Claude und die meisten Agent-Werkzeuge heute Integrationen anbinden) wird Ihr Produkt zu etwas, aus dem der Assistent lesen und in dem er handeln kann, ohne dass die Person das Gespräch verlässt. Ich glaube, das verändert, wie SaaS-Produkte gebaut werden sollten. Das möchte ich mit Zahlen belegen und mit dem, was wir in zwei eigenen Produkten erlebt haben.

## Wie viele nutzen Konnektoren tatsächlich?

Die kurze Antwort hat einen langen Vorbehalt: **Niemand veröffentlicht, welcher Anteil der ChatGPT- oder Claude-Nutzer einen Konnektor aktiviert hat.** Ich habe gesucht. Weder OpenAI noch Anthropic nennen eine Zahl für Privatnutzer, und die Blogbeiträge, die eine zitieren, nennen keine Methode. Es gibt aber gute Näherungswerte, und sie zeigen in dieselbe Richtung.

| Signal | Zahl | Was sie zeigt |
| --- | --- | --- |
| Wöchentliche ChatGPT-Nutzer | 1,2 Milliarden (Sept. 2026) | Wie groß die Oberfläche ist, in der Menschen bereits arbeiten |
| Wöchentliche Plugin-Nutzung, typisches Unternehmen | 9 % der Aktiven | Wo die meisten Firmen heute stehen |
| Wöchentliche Plugin-Nutzung, Spitzenfirmen (oberste 10 % der KI-Nutzung) | 21 % | Wo die Vorreiter schon sind |
| Wöchentliche Plugin-Nutzung bei OpenAI selbst | 95 % | Wohin es geht, sobald alles, was man nutzt, einen Konnektor hat |
| Monatliche npm-Downloads des offiziellen MCP-SDK | 35 Millionen (Nov. 2025) → 379 Millionen (Nov. 2026) | Mehr als zehnmal so viele in einem Jahr bei den Entwicklern |
| Konnektoren im Verzeichnis von Claude | 1.375 im Aug. 2026, davon 584 allein im Juli neu | Das Angebot wächst exponentiell |
| MCP-Konten eines Anbieters (AppsFlyer) | 12-fach in sechs Monaten; 53 % kommen am 7. Tag oder später zurück | Wer es ausprobiert, bleibt |

Zusammengenommen lautet die ehrliche Zusammenfassung: **Konnektoren nutzt heute eine Minderheit, aber der Anteil wächst am schnellsten bei denen, die KI am intensivsten einsetzen.** Die Mitarbeitenden von OpenAI sind der Extremfall. Wenn jedes Werkzeug, das sie nutzen, einen Konnektor hat, nutzen ihn fast alle jede Woche. Der Abstand zwischen 9 % und 95 % hat nichts mit Interesse zu tun. Er hängt davon ab, welche Produkte aus dem Chatfenster heraus erreichbar sind.

Genau darin liegt die Chance. Die Nutzung ist durch das Angebot begrenzt, und das Angebot hat ein SaaS-Unternehmen selbst in der Hand.

## Was wir bei OnDuty und Nisura erlebt haben

Ich baue zwei Produkte, bei denen das keine Theorie mehr ist.

**OnDuty** ist Software für Sicherheits- und Außendienstteams: Dienste, Objekte, Check-ins, Vorfälle. Die Nutzer sind Disponenten, und das Wesentliche an ihrer Arbeit ist, dass sie selten am Schreibtisch sitzen, wenn etwas schiefgeht. Eine Wachkraft meldet sich um 5 Uhr krank, für eine Veranstaltung am Freitag fehlen zwei Leute, ein Kunde beschwert sich über einen ausgefallenen Rundgang. Die klassische Antwort darauf ist eine mobile App, die die Web-App auf kleinerem Bildschirm wiederholt.

Was neue Kunden stattdessen wollten, hat mich überrascht: Sie wollten **Dienste über den Konnektor planen**. Gemeint war kein Chatbot über OnDuty. Gemeint waren die Abläufe von OnDuty selbst, bedient aus dem Assistenten, den sie ohnehin am Handy offen hatten:

- „Wer hat Samstagnacht Zeit für das Objekt in Favoriten und hat seine Wochenstunden noch nicht erreicht?“
- „Ist die Veranstaltung am Freitag voll besetzt? Wenn nicht, wer könnte einspringen?“
- „Tausch die Dienste von Ahmed und Lena am Dienstag.“
- „Welche Check-ins sind heute Morgen fehlgeschlagen?“

Jede dieser Fragen hat früher mehrere Bildschirme gebraucht. Über den Konnektor ist es ein Satz, und der Assistent kann die Antwort im selben Gespräch mit dem Kalender oder den E-Mails des Disponenten verbinden. Diese Verbindung kann unsere Oberfläche nie bieten.

**Nisura** ist eine Engine zur Quantifizierung von Cyberrisiken: Sie übersetzt die Angriffsfläche einer Organisation in finanzielle Exponierung und NIS2-Haftung. Die Nutzer sind Risikoverantwortliche und Berater, und die wollen kein weiteres Dashboard. Sie wollen die Zahl in dem Dokument, an dem sie gerade schreiben. Für sie bringt der Konnektor die Analyse dorthin, wo die Vorlage für die Geschäftsleitung oder der Kundenbericht gerade entsteht.

In beiden Produkten zeigte sich dasselbe Muster. **Für einen wachsenden Teil der Nutzer ist das Sprachmodell der Eingang, und unsere Oberfläche ist der Ort, an dem sie Details prüfen.** Das ist das eigentliche Argument für MCP first. Ob jemand unser Produkt oder ein anderes bevorzugt, zählt weniger als die Frage, ob der Assistent, in dem er arbeitet, es überhaupt erreichen kann.

## Warum das ein Vorsprung ist – und wie lange

Der Vorteil ist echt, aber er hat ein Ablaufdatum.

1. **Sichtbarkeit.** Die Konnektor-Verzeichnisse sind noch klein: 1.375 Einträge bei Claude und rund zweitausend bei ChatGPT im August 2026. In den meisten Nischen gibt es noch keinen zweiten Konnektor. Der erste zu sein, den ein Assistent nutzen kann, ist ein Regalplatz, der verschwindet, sobald sich die Kategorie füllt.
2. **Gewohnheit.** Wer einmal im Chat gefragt hat „Wer kann Samstag einspringen?“ und eine Antwort bekommen hat, geht nicht zurück zu fünf Klicks. Die Wiederkehrzahlen von AppsFlyer zeigen dasselbe: Konten, die in der ersten Woche einen Nutzen sehen, bleiben.
3. **Kombination.** Ein Assistent mit Ihrem Konnektor und dem Kalender, den E-Mails und Dokumenten der Person kann Arbeit erledigen, die kein einzelnes Produkt schafft. Ist Ihr Produkt das, das er erreicht, werden Sie Teil dieser Arbeit. Ist es das nicht, erledigt der Assistent sie mit einer Tabelle oder mit einem Mitbewerber, der einen Konnektor hat.
4. **Ausgesperrt werden.** Das gilt auch umgekehrt. Produkte, die nur über ihre eigene Oberfläche bedienbar sind, wirken neben solchen, die der Assistent bedienen kann, zunehmend schwerfällig.

Das Zeitfenster beträgt wahrscheinlich ein bis zwei Jahre. Danach wird ein Konnektor erwartet, wie eine API 2015 oder eine mobile App 2012, und er bringt keinen Vorsprung mehr.

## Was MCP first in der Praxis heißt

MCP first heißt nicht, „für jeden REST-Endpunkt ein Tool zu erzeugen“. Das ergibt einen Konnektor mit achtzig Tools, zwischen denen das Modell nicht wählen kann, und Berechtigungen, über die niemand nachgedacht hat. Für ein neues Produkt sind es vier Entscheidungen, die man am Anfang trifft:

**Abläufe als Aufgaben entwerfen, nicht als Tabellen.** „Verfügbare Mitarbeitende für einen Dienst finden“ ist ein Tool mit klarem Zweck. Es sind nicht drei Aufrufe an `/employees`, `/shifts` und `/absences`, die das Modell selbst zusammenführen muss. Dieselben aufgabenförmigen Abläufe ergeben auch die bessere Oberfläche. Das ist also keine Zusatzarbeit, sondern das sauber aufgeschriebene Fachmodell.

**Eine Rechteprüfung für jede Tür.** Der Konnektor darf keine eigenen, lockereren Regeln haben. Jeder Tool-Aufruf läuft durch dieselbe Autorisierung wie die Web-App, als angemeldete Person und mit denselben Rollengrenzen. Es ist dasselbe Prinzip wie die Rechteprüfung, bevor das Modell Text sieht, die ich für [das Wissenssystem von Fragdo](/de/blog/single-source-of-truth-knowledge-system) beschrieben habe. Die Anmeldung läuft über OAuth, sodass die Person den Zugriff auf ihr eigenes Konto freigibt. Geteilte API-Schlüssel gibt es nicht.

**Lesen ist frei, Schreiben wird bestätigt.** Den Dienstplan zu lesen ist harmlos, zwei Dienste zu tauschen nicht. Schreibende Abläufe liefern zuerst eine Vorschau und laufen erst nach Bestätigung. Jede Änderung landet im selben Audit-Log wie eine Änderung über die Oberfläche, mit gekennzeichneter Quelle.

**Tool-Beschreibungen sind Produkttext.** Das Modell wählt ein Tool anhand von Name und Beschreibung. Diese Texte verdienen dieselbe Sorgfalt wie Beschriftungen von Schaltflächen, und sie brauchen Tests: eine feste Menge an Beispielanfragen, die vor jedem Release beim richtigen Tool landen müssen.

Für ein **bestehendes Produkt** zählt die Reihenfolge. Beginnen Sie mit einem reinen Lese-Konnektor für die drei oder vier Fragen, die Kunden am häufigsten stellen. Er ist in Wochen fertig und birgt kaum Risiko. Schreibende Abläufe kommen einzeln dazu, jeweils mit Bestätigung und Audit, sobald sichtbar ist, welche die Leute tatsächlich brauchen.

## Worauf man achten muss

Ein Konnektor ist ein weiterer Zugang zu Ihrem Produkt und verdient dieselbe Prüfung wie Ihre öffentliche API. Zwei Risiken wiegen am schwersten. Erstens kann Text in Ihren Daten (ein Ticket, eine E-Mail, ein Dokument) versuchen, dem Modell Anweisungen zu geben. Ein schreibender Ablauf darf deshalb nie nur deshalb laufen, weil irgendein Text darum gebeten hat. Zweitens ist ein Token mit weitem Geltungsbereich in einem Assistenten ein Token an mehr Orten, als Sie kontrollieren. Halten Sie die Geltungsbereiche eng, die Sitzungen kurz und den Widerruf sofort wirksam.

Nichts davon ist ein Grund zu warten. Es ist ein Grund, den Konnektor von Anfang an bewusst zu entwerfen, statt ihn später in Eile nachzurüsten.

## Kurz gesagt

Menschen beginnen ihre Arbeit bereits im Chatfenster, und wer KI am intensivsten nutzt, übernimmt Konnektoren am schnellsten. Bei einem neuen SaaS-Produkt gehört der MCP-Server in dieselbe Roadmap-Zeile wie die Oberfläche. Bei einem bestehenden ist ein reiner Lese-Konnektor in diesem Quartal günstig, und er kann den Unterschied machen, ob Ihr Produkt das Werkzeug ist, das der Assistent nutzt, oder der Tab, den niemand mehr öffnet.
