---
title: The Cyber Resilience Act for software makers — what applies now and what applies from December 2027
date: 2026-12-30
lang: en
translationKey: cyber-resilience-act-guide
excerpt: Since 11 September 2026, manufacturers must report actively exploited vulnerabilities within 24 hours. What the EU Cyber Resilience Act covers, which deadlines run now, and what to build before December 2027.
seoTitle: "Cyber Resilience Act: what software makers must do now"
seoDescription: >-
  The EU Cyber Resilience Act explained for software makers: scope, the 24-hour reporting duty since September 2026, SBOMs, support periods and the 2027 deadline.
tags: Security, Compliance, CRA
readingTime: 8 min read
firstHand: false
keyPoints:
  - >-
      The Cyber Resilience Act, Regulation (EU) 2024/2847, applies to hardware and software "products with digital elements" placed on the EU market.
  - >-
      Since 11 September 2026, manufacturers must report actively exploited vulnerabilities and severe incidents: early warning within 24 hours, notification within 72 hours.
  - >-
      Reports go through ENISA's Single Reporting Platform, which went live on 11 September 2026; one filing reaches the coordinating CSIRT and ENISA.
  - >-
      Most other obligations apply from 11 December 2027, including the essential security requirements, a software bill of materials and a defined support period.
  - >-
      Fines reach up to €15 million or 2.5% of worldwide annual turnover for breaches of the essential requirements and reporting duties.
  - >-
      Pure SaaS is generally outside the CRA and closer to NIS2, but installable software, mobile apps and the remote back ends they depend on are in scope.
sources:
  - title: "Regulation (EU) 2024/2847 (Cyber Resilience Act)"
    url: https://eur-lex.europa.eu/eli/reg/2024/2847/oj
    publisher: EUR-Lex
    note: The legal text; Article 14 for reporting, Article 13 and Annex I for manufacturer obligations, Article 64 for penalties, Article 71 for application dates.
  - title: Cyber Resilience Act — Reporting obligations
    url: https://digital-strategy.ec.europa.eu/en/policies/cra-reporting
    publisher: European Commission
    note: Confirms that reporting applies from 11 September 2026 and that ENISA's Single Reporting Platform is operational.
  - title: "Directive (EU) 2022/2555 (NIS2)"
    url: https://eur-lex.europa.eu/eli/dir/2022/2555/oj
    publisher: EUR-Lex
    note: The neighbouring regime for operators and service providers, including many SaaS companies.
---

The Cyber Resilience Act (CRA) is the EU's security law for products: anything with software in it that is sold in the EU. Most of it applies from December 2027, which makes it easy to file under "later". That would be a mistake, because one part has applied since **11 September 2026**: the duty to report actively exploited vulnerabilities and severe incidents.

This is a practical overview for companies that build software or connected devices. It is not legal advice; for your own product, read the articles referenced below or ask a lawyer.

## Who the CRA applies to

The CRA covers **products with digital elements**: hardware and software whose intended use includes a data connection to a device or network. That includes installable software, mobile apps, firmware, connected devices, and the remote data processing a product needs to work, such as the back end of a mobile app.

The main obligations sit with the **manufacturer**, meaning whoever puts the product on the EU market under their name. Importers and distributors have lighter duties. A Swiss or other non-EU company that sells into the EU is covered just the same.

**What is mostly out of scope:** pure software-as-a-service with no product on the customer's side. SaaS providers are usually covered by NIS2 instead. Products already regulated by their own sectoral rules (medical devices, cars, aviation) are excluded, and free, non-commercial open source has its own light regime for "open-source software stewards".

## What applies now: reporting

Since 11 September 2026, under Article 14, a manufacturer must report:

- **Actively exploited vulnerabilities** in its products, and
- **Severe incidents** that affect the security of its products.

The deadlines run from the moment the manufacturer becomes aware:

| Step | Exploited vulnerability | Severe incident |
| --- | --- | --- |
| Early warning | within 24 hours | within 24 hours |
| Notification | within 72 hours | within 72 hours |
| Final report | within 14 days after a fix or mitigation is available | within one month after the notification |

Reports go through **ENISA's Single Reporting Platform**, which went live on 11 September 2026. One submission reaches both the national CSIRT acting as coordinator and ENISA. Users of the product must also be informed so they can protect themselves.

Twenty-four hours is short. In practice this means you need, today: a way for researchers and customers to report vulnerabilities to you, someone on call who can judge whether a report is real and exploited, and a prepared reporting process with access to the platform.

## What applies from 11 December 2027

Most of the regulation applies from 11 December 2027. The core is a set of **essential cybersecurity requirements** in Annex I. Among them:

- Products are placed on the market **without known exploitable vulnerabilities**.
- **Secure by default**: secure configuration out of the box, with a way to reset.
- Protection of data through access control, encryption and integrity checks.
- **Security updates** for a defined **support period**, generally at least five years unless the product is expected to be used for less, delivered separately from feature updates where possible.
- A **software bill of materials (SBOM)** covering at least the top-level dependencies.
- A **vulnerability handling process**: a published contact for reports, a coordinated disclosure policy, and fixes without delay.

The manufacturer documents all this in technical documentation and declares conformity with a CE mark.

## Product classes and conformity assessment

Most products are in the default category, and the manufacturer can assess conformity itself. Products listed in Annex III as **important** face stricter rules: class I includes browsers, password managers, VPNs, operating systems and routers; class II includes firewalls, intrusion detection systems and hypervisors. Class I products can still be self-assessed if harmonised standards are applied in full; class II products need a third-party assessment. A short list of **critical** products in Annex IV may require European certification.

## Penalties

Article 64 sets fines of up to **€15 million or 2.5% of worldwide annual turnover**, whichever is higher, for breaches of the essential requirements and the reporting duties. Other breaches can cost up to €10 million or 2%, and supplying incorrect information up to €5 million or 1%.

## CRA and NIS2: which one applies to you?

The two laws complement each other. **NIS2 regulates organisations** that run essential or important services, including many digital service providers. **The CRA regulates products** that are placed on the market. A company that sells a mobile app and runs the SaaS behind it can fall under both: the CRA for the app and its back end, NIS2 for the company as a service provider. The reporting duties look similar on purpose, but they are separate obligations with separate recipients. If NIS2 is the more pressing question for you, I have written about [NIS2 implementation](/nis2) separately.

## A checklist for 2027

1. **Now:** a vulnerability reporting channel, a person on call, and a tested 24-hour reporting process.
2. **Inventory:** which of your products are products with digital elements, and in which class.
3. **SBOM:** generate it automatically in your build pipeline, not by hand.
4. **Support period:** decide it per product, publish it, and make sure your release process can ship security updates separately.
5. **Secure by default:** review default configurations, authentication and update mechanisms.
6. **Documentation:** start the technical file early; it is easier to write while the product is being built than afterwards.

Most of this is good engineering practice that teams skip under deadline pressure. The CRA turns it into a legal requirement, with a date.
