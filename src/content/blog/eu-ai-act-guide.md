---
title: The EU AI Act for companies using AI agents — what applies after the 2026 Omnibus
date: 2026-12-30
lang: en
translationKey: eu-ai-act-guide
excerpt: The Digital Omnibus moved the high-risk deadlines to December 2027 and August 2028, but AI literacy, the bans and the transparency duties already apply. What that means for a company that builds or uses AI agents.
seoTitle: "EU AI Act for companies using AI agents (2026 update)"
seoDescription: >-
  The EU AI Act after the 2026 Digital Omnibus: what applies now, the new high-risk dates, transparency duties, and what it means for companies with AI agents.
tags: AI, Compliance, AI Act
readingTime: 8 min read
firstHand: false
keyPoints:
  - >-
      The AI Act, Regulation (EU) 2024/1689, entered into force on 1 August 2024; the bans on prohibited practices and the AI literacy duty have applied since 2 February 2025.
  - >-
      The Digital Omnibus, Regulation (EU) 2026/1744, entered into force on 27 July 2026 and moved the Annex III high-risk obligations to 2 December 2027.
  - >-
      High-risk obligations for AI built into products regulated under Annex I now apply from 2 August 2028 instead of 2 August 2027.
  - >-
      Article 50 transparency duties have applied since 2 August 2026: people must know when they talk to an AI system, and synthetic content must be marked.
  - >-
      Most AI agents in business are not high-risk, but an agent that ranks applicants, allocates tasks to workers or assesses creditworthiness falls into an Annex III area.
  - >-
      Fines reach up to €35 million or 7% of worldwide annual turnover for prohibited practices, and up to €15 million or 3% for most other breaches.
sources:
  - title: "Regulation (EU) 2024/1689 (Artificial Intelligence Act)"
    url: https://eur-lex.europa.eu/eli/reg/2024/1689/oj
    publisher: EUR-Lex
    note: The original legal text; Article 4 (AI literacy), Article 5 (prohibitions), Article 6 and Annex III (high-risk), Article 50 (transparency), Article 99 (penalties).
  - title: "Regulation (EU) 2026/1744 (Digital Omnibus on AI)"
    url: https://eur-lex.europa.eu/eli/reg/2026/1744/oj
    publisher: EUR-Lex
    note: The amending regulation that postponed the high-risk deadlines and added new prohibitions; in force since 27 July 2026.
  - title: Digital Omnibus on AI — Legislative Train
    url: https://www.europarl.europa.eu/legislative-train/package-digital-package/file-digital-omnibus-on-ai
    publisher: European Parliament
    note: Procedure and dates of adoption.
---

The EU AI Act has had a confusing year. In July 2026 the **Digital Omnibus** (Regulation (EU) 2026/1744) postponed the strictest obligations, and many headlines read it as "the AI Act is delayed". It isn't, not entirely. Several duties already apply, and they apply to almost every company that uses AI, including the ones building AI agents.

This is a practical overview for companies that build or deploy AI agents. It is not legal advice; for your own case, read the articles referenced below or ask a lawyer.

## Provider or deployer?

The AI Act assigns obligations by role.

- A **provider** develops an AI system, or has one developed, and places it on the market or puts it into service under its own name. If you build an AI agent into your product, you are its provider.
- A **deployer** uses an AI system under its own authority in a professional context. If your staff use an agent built by someone else, your company is the deployer.

Many companies are both: a provider for the features in their own product, a deployer for the tools their teams use.

## What already applies

| Since | Obligation |
| --- | --- |
| 2 February 2025 | **Prohibited practices** (Article 5), such as manipulative techniques, social scoring and emotion recognition at work |
| 2 February 2025 | **AI literacy** (Article 4): providers and deployers take measures so that staff working with AI understand it well enough |
| 2 August 2025 | Obligations for **general-purpose AI models**, which mainly concern model makers, not companies using them |
| 2 August 2026 | **Transparency** (Article 50), see below |
| 2 December 2026 | New prohibitions added by the Omnibus, covering AI that generates non-consensual intimate imagery or child sexual abuse material |

**Transparency under Article 50** is the one most companies overlook. People must be told when they are interacting with an AI system, unless it is obvious. AI-generated or manipulated images, audio and video (deepfakes) must be disclosed. Text generated to inform the public on matters of public interest must be labelled, unless a human has reviewed it and taken editorial responsibility. Providers of systems that generate synthetic content must mark it in a machine-readable way. For systems placed on the market before 2 August 2026, the marking duty had a grace period until 2 December 2026, which has now ended.

## What the Omnibus postponed

The high-risk obligations, the heaviest part of the Act, now apply later:

- **Annex III high-risk systems** (stand-alone uses in sensitive areas): from **2 December 2027** instead of 2 August 2026.
- **Annex I high-risk systems** (AI in products regulated by other EU laws, such as machinery or medical devices): from **2 August 2028** instead of 2 August 2027.

High-risk providers will need risk management, data governance, technical documentation, logging, human oversight, accuracy and robustness, and a conformity assessment. Deployers of high-risk systems must use them as instructed, assign human oversight, keep logs and, in some cases, carry out a fundamental-rights impact assessment.

## Is your AI agent high-risk?

Most are not. An agent that drafts emails, answers questions from documents or summarises tickets is not high-risk. What makes a system high-risk under Annex III is **the area it is used in**, not the technology. The areas that matter most for business software:

- **Employment and worker management**: recruiting and ranking applicants, decisions on promotion or termination, **allocating tasks based on individual behaviour or personal traits**, and monitoring performance.
- **Access to essential services**: creditworthiness checks and credit scoring, and risk pricing in life and health insurance.
- **Critical infrastructure**: safety components in the management of energy, water, gas, heating or road traffic.
- **Education**: admission, assessment of learning outcomes, and proctoring.

So the same technology can be harmless in one product and high-risk in another. An agent that proposes shift swaps from availability and working-time rules is a different case from one that ranks workers by their past behaviour. If your agent touches one of these areas, check Article 6 and Annex III carefully. There is also an exception for systems that only perform narrow procedural or preparatory tasks without materially influencing the decision.

## Penalties

Article 99 sets fines of up to **€35 million or 7% of worldwide annual turnover** for prohibited practices, up to **€15 million or 3%** for most other breaches, including the transparency duties, and up to €7.5 million or 1% for supplying incorrect information. For SMEs, the lower of the two amounts applies.

## AI Act, security and NIS2

The AI Act asks high-risk systems to be robust and secure against manipulation, but it is not a cybersecurity law. For AI agents, the practical risks are prompt injection, over-broad permissions and data leaking through tool calls; I cover those on the page about [AI agent security](/ai-agent-security). If your company falls under NIS2, its AI agents are part of your risk management under Article 21 as well, see [NIS2 implementation](/nis2).

## A checklist for companies using AI agents

1. **Inventory:** list every AI system you build or use, and your role for each: provider or deployer.
2. **Prohibited practices:** confirm none of them falls under Article 5. This has applied since February 2025.
3. **AI literacy:** train the people who build, operate and use the systems, and document it.
4. **Transparency:** tell users when they talk to an AI, label deepfakes, and mark synthetic content if you provide a generative system.
5. **High-risk check:** for each system, check the Annex III areas. If one applies, plan for December 2027 now; the documentation and oversight work takes longer than it looks.
6. **Security:** give agents only the permissions their task needs, confirm consequential actions, and log every tool call.
