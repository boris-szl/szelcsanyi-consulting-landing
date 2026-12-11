---
title: Eine Single Source of Truth für das Wissen eines Franchise-Systems – und was sich ändert, wenn die KI offline laufen muss
date: 2026-12-04
lang: de
translationKey: single-source-of-truth-knowledge-system
excerpt: Wie ich Fragdo, einen KI-Wissensassistenten für Franchise-Gastronomie, um eine Single Source of Truth aufgebaut habe – und wie dasselbe Design auf eigener Hardware läuft, wenn das Modell das Haus nicht verlassen darf.
seoTitle: Single Source of Truth für ein KI-Wissenssystem
seoDescription: >-
  Wie ich die Wissensschicht von Fragdo entworfen habe: Single Source of Truth, Rechteprüfung vor dem Modell und ein lokaler KI-Kern, der offline läuft.
tags: Architecture, AI, Security
readingTime: 9 Min. Lesezeit
firstHand: true
keyPoints:
  - >-
      Eine Single Source of Truth für einen KI-Assistenten ist keine Kopie aller Dokumente: Die Dateien bleiben, wo sie liegen; die Wissensschicht hält Index, Versionen und Berechtigungen.
  - >-
      Berechtigungen werden geprüft, bevor ein Text das Sprachmodell erreicht. Das Modell kann nur wiedergeben, was die fragende Person ohnehin lesen darf.
  - >-
      Jede Antwort nennt Dokument und Fundstelle, und „Das steht nicht in Ihren Unterlagen“ ist eine gültige Antwort, kein Fehler.
  - >-
      Wer den KI-Kern ins eigene Haus holt, tauscht Modellserver, Indexstandort und Anmeldeweg – nicht die Architektur, sofern das Modell hinter einer OpenAI-kompatiblen Schnittstelle liegt.
  - >-
      Bei Internetausfall laufen bestehende Sitzungen in einem festen Offline-Fenster weiter; ein Rechteentzug braucht eine lokale Sperrliste, weil Entra ID das Büro nicht erreicht.
sources:
  - title: Use delta query to track changes in Microsoft Graph data
    url: https://learn.microsoft.com/en-us/graph/delta-query-overview
    publisher: Microsoft Learn
    note: Der Mechanismus für die inkrementelle Synchronisation, inklusive gelöschter Elemente.
  - title: Overview of selected permissions in OneDrive and SharePoint
    url: https://learn.microsoft.com/en-us/graph/permissions-selected-overview
    publisher: Microsoft Learn
    note: Wie eine App-Registrierung auf benannte Sites statt auf den ganzen Tenant beschränkt wird.
  - title: Signing key rollover in the Microsoft identity platform
    url: https://learn.microsoft.com/en-us/entra/identity-platform/signing-key-rollover
    publisher: Microsoft Learn
    note: Warum Tokens gegen zwischengespeicherte Signaturschlüssel geprüft werden können – und warum dieser Cache eine Grenze braucht.
  - title: OpenAI-compatible server
    url: https://docs.vllm.ai/en/latest/serving/openai_compatible_server.html
    publisher: vLLM
    note: Ein Open-Weight-Modell lokal betreiben, mit derselben API-Form wie ein Cloud-Anbieter.
  - title: pgvector — open-source vector similarity search for Postgres
    url: https://github.com/pgvector/pgvector
    publisher: GitHub
    note: Vektoren, Text, Versionen und Zugriffsdaten in einer Datenbank.
  - title: BGE-M3
    url: https://huggingface.co/BAAI/bge-m3
    publisher: BAAI · Hugging Face
    note: Ein mehrsprachiges Embedding-Modell, das lokal läuft und mit Deutsch gut umgeht.
  - title: Model Context Protocol
    url: https://modelcontextprotocol.io/
    publisher: Model Context Protocol
    note: Der offene Standard, über den ein KI-System Werkzeuge und Datenquellen wie Kasse, Warenwirtschaft und Dienstplanung anbindet.
  - title: Docling
    url: https://github.com/docling-project/docling
    publisher: GitHub
    note: Lokale Aufbereitung von PDF, Word und Excel zu strukturiertem Text für die Indexierung.
---

Jedes Franchise-System, das ich mir angesehen habe, hat dasselbe Problem. Die Regel gibt es – wie lange die Burgersauce offen hält, was auf die Schließ-Checkliste gehört, bis wann die Monatsabrechnung an die Zentrale muss –, aber sie existiert an vier Stellen: im 200-seitigen Systemhandbuch, in einer WhatsApp-Antwort der Zentrale vom letzten Frühjahr, in der Art, wie die Filiale Graz es schon immer macht, und im Kopf der Person, die am längsten dabei ist. Wer in der Küche in der Mittagsspitze die Antwort braucht, ruft in der Zentrale an oder rät.

[Fragdo](https://fragdo.com/) ist der KI-Wissensassistent, dessen Entwicklung ich als Tech Lead verantworte. Filialen stellen eine Frage in normaler Sprache, getippt oder gesprochen, und bekommen die Antwort aus den eigenen Unterlagen und Daten des Systems – mit Quelle. Ich habe Konzept und Architektur entworfen und das MVP gebaut. In diesem Beitrag geht es um die Entscheidung, auf der alles andere aufbaut: was die Single Source of Truth eigentlich ist und wie sie die Wahrheit bleibt, wenn Berechtigungen, Versionen und Ausfälle ins Spiel kommen.

## Eine Single Source of Truth ist keine Kopie von allem

Das naheliegende Design zieht jedes Dokument ins KI-System und erklärt diese Kopie zur Wahrheit. Es scheitert im ersten Monat. Das Handbuch wird in SharePoint geändert, die Kopie nicht – und schon gibt es fünf Stellen statt vier.

Deshalb die Regel, mit der ich begonnen habe: **Die Dateien bleiben, wo sie liegen.** Handbücher, Rezepturen, HACCP-Pläne und Schulungsunterlagen bleiben in der Ablage, die der Betrieb ohnehin nutzt – Upload, SharePoint, OneDrive, Teams, Google Drive. Kennzahlen bleiben dort, wo sie entstehen: im Kassensystem, in der Warenwirtschaft und im Personaleinsatztool. Diese Systeme sind über die Schnittstellen der Anbieter oder das offene Model Context Protocol (MCP) angebunden – eine Frage nach dem Wareneinsatz der letzten Woche wird aus den Kassendaten beantwortet, nicht aus einer Tabelle, die jemand exportiert hat. Der Wissensschicht gehört alles *über* diese Quellen:

- ein **Index** des Textes, zerlegt in Abschnitte, die sich einzeln zitieren lassen;
- die **Version**, aus der jeder Abschnitt stammt, damit eine veraltete Rezeptur nicht mehr antwortet, sobald sich ihre Quelle ändert;
- die **Berechtigungen**, die festlegen, wer welchen Abschnitt sehen darf;
- der **Rückverweis** auf das genaue Dokument und die Seite.

Diese Trennung macht „Single Source of Truth“ zu einer Eigenschaft, die man testen kann, statt zu einem Schlagwort. Würde die Wissensschicht heute Nacht gelöscht, ginge nichts verloren – sie lässt sich aus den Quellen neu aufbauen. Ändert sich eine Quelle, folgt ihr die Wissensschicht, nicht umgekehrt.

## Antworten tragen ihre Quelle – und dürfen „weiß ich nicht“ sagen

In Fragdo nennt jede Antwort das Dokument, ein Klick zeigt die Stelle. Das ist keine Dekoration, sondern der Mechanismus, der das System ehrlich hält: Die Crew kann nachprüfen, der Franchisenehmer sieht, dass die Antwort aus dem aktuellen Handbuch kommt, und die Zentrale sieht, wo das Handbuch selbst unklar ist.

Die zweite Hälfte der Regel zählt genauso: **Steht es nicht in den Unterlagen, sagt der Assistent das.** Ein Assistent, der Lücken mit plausiblem Text füllt, schafft still eine sechste Stelle, an der die Wahrheit liegen soll – die Fantasie des Modells. Wird „Das steht nicht in Ihren Unterlagen“ als richtige Antwort behandelt, wird jede Lücke zum Hinweis an die Zentrale, etwas aufzuschreiben.

## Berechtigungen werden geprüft, bevor das Modell Text sieht

In einem Franchise-System darf nicht jede Person alles sehen. Die Crew sieht Rezepturen und Reinigungspläne. Franchisenehmer sehen zusätzlich das Franchise-Handbuch und ihre eigenen Zahlen. Die Zentrale sieht alle Filialen. Finanzzahlen gehören nur denen, die sie sehen dürfen.

Fragdo organisiert das als Bibliotheken je Zielgruppe, und mit „Antworten als“ prüft die Zentrale, was jede Rolle tatsächlich bekommt. Das Prinzip darunter würde ich in jeder Sicherheitsprüfung verteidigen: **Das Sprachmodell entscheidet nie, wer was sieht.** Die Berechtigungsprüfung passiert beim Abruf – bevor auch nur ein Abschnitt an das Modell geht. Das Modell bekommt nur Text, den die fragende Person ohnehin lesen darf. Selbst ein Modell, das sich falsch verhält, kann keinen Abschnitt preisgeben, den es nie erhalten hat.

So lässt sich die Kontrolle auch ohne Modell testen. Drei Anfragen zeigen es:

- **Erlaubt.** Eine Mitarbeiterin in einer Filiale fragt, wie viel Gramm Käse auf die Margherita kommen. Der Abruf findet die Stelle im Rezepturhandbuch; das Handbuch liegt in der Crew-Bibliothek; der Abschnitt geht an das Modell; die Antwort kommt mit „Rezepturhandbuch · S. 14“ zurück.
- **Verweigert.** Dieselbe Mitarbeiterin fragt nach dem Wareneinsatz der letzten Woche. Der Abruf findet die Zahl, aber sie liegt in einer Bibliothek für Franchisenehmer und Zentrale. Sie wird ausgefiltert, bevor das Modell aufgerufen wird, und die Antwort sagt, dass diese Information für ihre Rolle nicht verfügbar ist – nicht, dass es sie nirgends gibt.
- **Entzogen.** Ein Franchisenehmer verlässt das System. Sein Zugang wird deaktiviert; die nächste Anfrage wird schon am Gateway abgewiesen, bevor der Abruf läuft. Nichts an dieser Entscheidung hängt vom Modell ab.

Jede dieser Entscheidungen landet mit der auslösenden Regel im Audit-Log. Dieses Log, nicht eine Demo, überzeugt eine Sicherheitsprüfung.

## Was, wenn das Modell das Haus nicht verlassen darf?

Fragdo läuft mit EU-Sprachmodellen aus der Cloud von Mistral, und für eine Restaurantgruppe ist das ein vernünftiger Kompromiss. Für ein Team, das seinen KI-Kern im eigenen Serverraum braucht – im Büronetz nutzbar, auch wenn das Internet ausfällt –, würde ich die Architektur behalten und das Modell dahinter austauschen. Die lokale Variante ist kein anderes Produkt. Es ist dasselbe Design, nur mit Modellserver, Index und Berechtigungsprüfung auf eigener Hardware.

### „Nicht die Mistral-Cloud“ heißt nicht „nicht Mistral“

Mehrere Anbieter veröffentlichen ihre Modelle mit offenen Gewichten – die kleineren Modelle von Mistral, Qwen, Gemma und Llama (Lizenz prüfen). Sie laufen auf eigener Hardware ohne Internetverbindung. Entscheidend für die Architektur ist, ob sich das Modell austauschen lässt, nicht, wer es herstellt. Spricht das System über eine OpenAI-kompatible Schnittstelle mit dem Modell, ist der Wechsel von Cloud zu lokal eine Konfigurationsänderung.

### Das Modell entscheidet nie, wer was sieht

Das ist dasselbe Prinzip wie oben, und es macht den Wechsel sicher. Berechtigungen werden geprüft, bevor Text das Modell erreicht. Wo das Modell läuft, spielt für die Frage, wer was sehen darf, keine Rolle – und die Sicherheitsprüfung kann die Berechtigungsprüfung für sich allein testen.

### Der lokale KI-Kern

| Schicht | Vorschlag | Warum |
| --- | --- | --- |
| Sprachmodell | Ein Open-Weight-Modell (etwa eines in der Klasse von Mistral Small, oder Qwen) auf vLLM mit GPU; Ollama oder llama.cpp für einen kleinen Pilot | OpenAI-kompatible API, dadurch austauschbar |
| Embeddings und Reranking | Mehrsprachige offene Modelle, etwa BGE-M3 plus Reranker | Gut mit Deutsch, läuft lokal |
| Suchindex | Postgres mit pgvector | Text, Vektoren, Berechtigungen und Versionen in einer Datenbank – ein vertrautes Werkzeug im Betrieb |
| Dokumentenaufbereitung | Docling oder Apache Tika für PDF, Word und Excel, plus OCR | Läuft vollständig lokal |
| Anbindung an Microsoft 365 | Graph-Delta-Abfragen über eine App-Registrierung, über `Sites.Selected` auf benannte Sites beschränkt | Holt nur Änderungen, inklusive Löschungen und Berechtigungsänderungen |
| Gateway | Eine eigene API vor dem Modell: Anmeldung, Berechtigungsfilter, Audit-Log | Der einzige Zugang und die Stelle, an der sich Kontrollen testen lassen |

Für einen Pilot in einem Büro reicht ein Server mit einer GPU um die 48 GB für ein mittelgroßes Modell plus Embeddings. Die echten Kosten hängen vom Hardware-Angebot ab; einzuplanen ist ein niedriger fünfstelliger Betrag plus Strom und Wartungsstunden.

### Weiterarbeiten bei Internetausfall

Der Teil, den die meisten Entwürfe auslassen, ist, was passiert, wenn das Büro die Verbindung verliert.

| | Online | Offline, nur Büronetz |
| --- | --- | --- |
| Fragen und Antworten mit Quelle | Ja | Ja, aus dem lokalen Index |
| Anzeige der Quelle | Link zu SharePoint | Zwischengespeicherter Auszug aus der lokalen Kopie |
| Neue Dokumente aus Microsoft 365 | Synchronisiert über Graph-Delta | Letzter synchronisierter Stand; holt beim Wiederverbinden auf |
| Bereits angemeldete Personen | Ja | Ja – das Gateway prüft Tokens gegen zwischengespeicherte Entra-Signaturschlüssel, bis ein festes Offline-Fenster endet (etwa 8–12 Stunden) |
| Neue Anmeldungen | Entra ID | Bewusst nicht möglich; optional ein lokales Verzeichnis als Rückfallebene |
| Schnittstellen zu anderen Systemen | Direkt | Beide Seiten puffern lokal und senden idempotent nach, Wiederholungen erzeugen keine Duplikate |

### Rechteentzug im Offline-Betrieb

Das ist der schwierige Fall, und er gehört offen benannt. Online erreicht ein in Entra ID oder SharePoint entzogener Zugriff die lokalen Berechtigungen mit der nächsten Delta-Synchronisation; die Verzögerung entspricht dem Sync-Intervall. Offline kann Entra ID dem Büro nichts mitteilen. Zwei Maßnahmen schließen die Lücke:

1. Eine **lokale Sperrliste** im Gateway, die eine Administratorin im Büro setzen kann und die sofort wirkt.
2. Eine **kurze lokale Sitzungsdauer**, damit ein Ausfall einen Entzug nicht länger als ein bekanntes Zeitfenster überdauert.

Beim Wiederverbinden synchronisiert das Gateway sofort und beendet jede Sitzung, die von einer Änderung betroffen ist. Das Audit-Log hält jede Entscheidung fest – erlaubt, verweigert, entzogen, und nach welcher Regel.

### Was der Eigenbetrieb kostet

Eigenbetrieb verlagert Arbeit vom Anbieter zu Ihnen, und der Plan sollte das sagen:

- Modell und GPU-Treiber aktualisieren, mit einem festen Satz synthetischer Testfragen, die vor jedem Update bestehen müssen;
- GPU-Last, Antwortzeit, Sync-Verzögerung und fehlgeschlagene Berechtigungsprüfungen überwachen;
- Backups – der Index lässt sich aus den Quellen neu aufbauen, wichtig sind der Berechtigungsstand und das Audit-Log;
- die lokale Kopie der Dokumente ist eine weitere Datenablage: im Ruhezustand verschlüsseln und löschen, wenn die Quelle gelöscht wird, was Graph-Delta meldet;
- ein Kostenmodell, das abgeschriebene Hardware, Strom und Wartungsstunden den Token-Kosten der Cloud gegenüberstellt.

## Mit synthetischen Daten beginnen

Im ersten Pilot würde ich keine echten Dokumente anbinden. Ein kleiner synthetischer Satz – ein erfundenes Handbuch, erfundene Filialen, erfundene Personen in jeder Rolle – reicht, um die drei Dinge zu beweisen, auf die es ankommt: Antworten kommen mit der richtigen Quelle zurück, ein verweigerter Abschnitt erreicht das Modell nie, und eine entzogene Person wird abgewiesen, auch wenn das Internet ausfällt. Erst wenn diese drei unter Test halten, ist die Anbindung produktiver Systeme ein eigener, bewusster Schritt mit eigener Freigabe.

## Die Berechtigungstests zuerst schreiben

Die drei Anfragen von oben – erlaubt, verweigert, entzogen – lohnen sich als automatisierte Tests am ersten Tag, bevor es Abrufcode gibt, und laufen ab dann in der CI. Jede spätere Architekturentscheidung wird leichter, wenn das Berechtigungsmodell eine Testsuite hat, die laut fehlschlägt.
