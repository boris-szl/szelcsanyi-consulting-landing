---
title: Der Cyber Resilience Act für Softwarehersteller – was jetzt gilt und was ab Dezember 2027
date: 2026-12-30
lang: de
translationKey: cyber-resilience-act-guide
excerpt: Seit dem 11. September 2026 müssen Hersteller aktiv ausgenutzte Schwachstellen binnen 24 Stunden melden. Was der EU Cyber Resilience Act erfasst, welche Fristen jetzt laufen und was bis Dezember 2027 gebaut sein muss.
seoTitle: "Cyber Resilience Act: Pflichten für Softwarehersteller"
seoDescription: >-
  Der EU Cyber Resilience Act für Softwarehersteller: Geltungsbereich, 24-Stunden-Meldepflicht seit September 2026, SBOM, Supportzeitraum und die Frist 2027.
tags: Security, Compliance, CRA
readingTime: 8 Min. Lesezeit
firstHand: false
keyPoints:
  - >-
      Der Cyber Resilience Act, Verordnung (EU) 2024/2847, gilt für Hard- und Software als „Produkte mit digitalen Elementen“, die auf dem EU-Markt angeboten werden.
  - >-
      Seit dem 11. September 2026 müssen Hersteller aktiv ausgenutzte Schwachstellen und schwere Vorfälle melden: Frühwarnung binnen 24 Stunden, Meldung binnen 72 Stunden.
  - >-
      Gemeldet wird über die Single Reporting Platform der ENISA, die am 11. September 2026 in Betrieb ging; eine Meldung erreicht das koordinierende CSIRT und die ENISA.
  - >-
      Die meisten übrigen Pflichten gelten ab dem 11. Dezember 2027, darunter die grundlegenden Sicherheitsanforderungen, eine Software-Stückliste (SBOM) und ein festgelegter Supportzeitraum.
  - >-
      Bei Verstößen gegen die grundlegenden Anforderungen und die Meldepflichten drohen Bußgelder bis 15 Mio. Euro oder 2,5 % des weltweiten Jahresumsatzes.
  - >-
      Reines SaaS fällt meist nicht unter den CRA, sondern eher unter NIS2; installierbare Software, mobile Apps und die Backends, von denen sie abhängen, sind dagegen erfasst.
sources:
  - title: "Verordnung (EU) 2024/2847 (Cyber Resilience Act)"
    url: https://eur-lex.europa.eu/eli/reg/2024/2847/oj
    publisher: EUR-Lex
    note: Der Rechtstext; Art. 14 zur Meldepflicht, Art. 13 und Anhang I zu den Herstellerpflichten, Art. 64 zu Sanktionen, Art. 71 zum Geltungsbeginn.
  - title: Cyber Resilience Act — Reporting obligations
    url: https://digital-strategy.ec.europa.eu/en/policies/cra-reporting
    publisher: Europäische Kommission
    note: Bestätigt, dass die Meldepflicht seit dem 11. September 2026 gilt und die Single Reporting Platform der ENISA in Betrieb ist.
  - title: "Richtlinie (EU) 2022/2555 (NIS2)"
    url: https://eur-lex.europa.eu/eli/dir/2022/2555/oj
    publisher: EUR-Lex
    note: Das benachbarte Regelwerk für Betreiber und Diensteanbieter, darunter viele SaaS-Unternehmen.
---

Der Cyber Resilience Act (CRA) ist das Sicherheitsgesetz der EU für Produkte: alles mit Software, was in der EU verkauft wird. Der Großteil gilt erst ab Dezember 2027, und so landet das Thema leicht auf der Liste für später. Das wäre ein Fehler, denn ein Teil gilt bereits seit dem **11. September 2026**: die Pflicht, aktiv ausgenutzte Schwachstellen und schwere Vorfälle zu melden.

Dieser Beitrag ist ein praktischer Überblick für Unternehmen, die Software oder vernetzte Geräte herstellen. Er ist keine Rechtsberatung; für das eigene Produkt lohnt der Blick in die genannten Artikel oder zu einer Anwältin.

## Für wen der CRA gilt

Der CRA erfasst **Produkte mit digitalen Elementen**: Hard- und Software, deren bestimmungsgemäße Verwendung eine Datenverbindung zu einem Gerät oder Netz einschließt. Dazu gehören installierbare Software, mobile Apps, Firmware, vernetzte Geräte und die Datenverarbeitung aus der Ferne, die ein Produkt zum Funktionieren braucht, etwa das Backend einer mobilen App.

Die Hauptpflichten trägt der **Hersteller**, also wer das Produkt unter eigenem Namen auf den EU-Markt bringt. Importeure und Händler haben geringere Pflichten. Ein Schweizer oder anderes Nicht-EU-Unternehmen, das in die EU verkauft, ist genauso erfasst.

**Was meist nicht darunter fällt:** reines Software-as-a-Service ohne Produkt auf Kundenseite. SaaS-Anbieter fallen in der Regel unter NIS2. Produkte mit eigenen Branchenregeln (Medizinprodukte, Fahrzeuge, Luftfahrt) sind ausgenommen, und für freie, nicht kommerzielle Open-Source-Software gibt es eine leichtere Regelung für „Open-Source-Software-Verwalter“.

## Was jetzt gilt: die Meldepflicht

Seit dem 11. September 2026 muss ein Hersteller nach Art. 14 melden:

- **Aktiv ausgenutzte Schwachstellen** in seinen Produkten und
- **Schwere Vorfälle**, die die Sicherheit seiner Produkte beeinträchtigen.

Die Fristen laufen ab dem Zeitpunkt, an dem der Hersteller davon erfährt:

| Schritt | Ausgenutzte Schwachstelle | Schwerer Vorfall |
| --- | --- | --- |
| Frühwarnung | binnen 24 Stunden | binnen 24 Stunden |
| Meldung | binnen 72 Stunden | binnen 72 Stunden |
| Abschlussbericht | binnen 14 Tagen nach Verfügbarkeit einer Korrektur oder Abhilfe | binnen eines Monats nach der Meldung |

Gemeldet wird über die **Single Reporting Platform der ENISA**, die am 11. September 2026 in Betrieb ging. Eine Meldung erreicht sowohl das nationale CSIRT, das als Koordinator handelt, als auch die ENISA. Zusätzlich müssen die Nutzer des Produkts informiert werden, damit sie sich schützen können.

Vierundzwanzig Stunden sind kurz. Praktisch heißt das, Sie brauchen schon heute: einen Weg, über den Forschende und Kunden Ihnen Schwachstellen melden können, jemanden in Bereitschaft, der beurteilen kann, ob eine Meldung echt ist und ausgenutzt wird, und einen vorbereiteten Meldeprozess mit Zugang zur Plattform.

## Was ab dem 11. Dezember 2027 gilt

Der Großteil der Verordnung gilt ab dem 11. Dezember 2027. Kern sind **grundlegende Cybersicherheitsanforderungen** in Anhang I. Dazu gehören:

- Produkte kommen **ohne bekannte ausnutzbare Schwachstellen** auf den Markt.
- **Sicher ab Werk**: sichere Standardkonfiguration, mit der Möglichkeit zum Zurücksetzen.
- Schutz der Daten durch Zugriffskontrolle, Verschlüsselung und Integritätsprüfung.
- **Sicherheitsupdates** für einen festgelegten **Supportzeitraum**, grundsätzlich mindestens fünf Jahre, sofern das Produkt nicht kürzer genutzt wird, nach Möglichkeit getrennt von Funktionsupdates.
- Eine **Software-Stückliste (SBOM)**, die mindestens die direkten Abhängigkeiten erfasst.
- Ein **Prozess für den Umgang mit Schwachstellen**: eine veröffentlichte Meldeadresse, eine Richtlinie zur koordinierten Offenlegung und Korrekturen ohne Verzug.

Der Hersteller dokumentiert all das in der technischen Dokumentation und erklärt die Konformität mit dem CE-Zeichen.

## Produktklassen und Konformitätsbewertung

Die meisten Produkte fallen in die Standardkategorie, und der Hersteller kann die Konformität selbst bewerten. Für **wichtige** Produkte nach Anhang III gelten strengere Regeln: Klasse I umfasst etwa Browser, Passwortmanager, VPNs, Betriebssysteme und Router, Klasse II etwa Firewalls, Systeme zur Angriffserkennung und Hypervisoren. Produkte der Klasse I können weiterhin selbst bewertet werden, wenn harmonisierte Normen vollständig angewendet werden; Produkte der Klasse II brauchen eine Bewertung durch Dritte. Für eine kurze Liste **kritischer** Produkte in Anhang IV kann eine europäische Zertifizierung verlangt werden.

## Sanktionen

Art. 64 sieht Bußgelder bis **15 Mio. Euro oder 2,5 % des weltweiten Jahresumsatzes** vor, je nachdem, welcher Betrag höher ist, bei Verstößen gegen die grundlegenden Anforderungen und die Meldepflichten. Andere Verstöße können bis 10 Mio. Euro oder 2 % kosten, falsche Angaben bis 5 Mio. Euro oder 1 %.

## CRA und NIS2: was gilt für Sie?

Die beiden Gesetze ergänzen sich. **NIS2 regelt Organisationen**, die wesentliche oder wichtige Dienste betreiben, darunter viele digitale Diensteanbieter. **Der CRA regelt Produkte**, die auf den Markt kommen. Ein Unternehmen, das eine mobile App verkauft und das SaaS dahinter betreibt, kann unter beide fallen: unter den CRA für die App und ihr Backend, unter NIS2 als Diensteanbieter. Die Meldepflichten ähneln sich bewusst, sind aber getrennte Pflichten mit getrennten Empfängern. Wenn NIS2 für Sie die drängendere Frage ist, finden Sie mehr zur [Umsetzung von NIS2](/de/nis2) auf einer eigenen Seite.

## Eine Checkliste für 2027

1. **Jetzt:** ein Meldekanal für Schwachstellen, eine Person in Bereitschaft und ein getesteter 24-Stunden-Meldeprozess.
2. **Bestandsaufnahme:** Welche Ihrer Produkte sind Produkte mit digitalen Elementen, und in welcher Klasse?
3. **SBOM:** automatisch in der Build-Pipeline erzeugen, nicht von Hand.
4. **Supportzeitraum:** pro Produkt festlegen, veröffentlichen und sicherstellen, dass der Release-Prozess Sicherheitsupdates getrennt ausliefern kann.
5. **Sicher ab Werk:** Standardkonfigurationen, Authentifizierung und Update-Mechanismen prüfen.
6. **Dokumentation:** die technische Dokumentation früh beginnen; während der Entwicklung schreibt sie sich leichter als danach.

Das meiste davon ist gute Ingenieurspraxis, die Teams unter Zeitdruck auslassen. Der CRA macht daraus eine gesetzliche Pflicht, mit Datum.
