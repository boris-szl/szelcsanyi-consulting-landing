---
title: One source of truth for a franchise's knowledge — and what changes when the AI must run offline
date: 2026-12-04
lang: en
translationKey: single-source-of-truth-knowledge-system
excerpt: How I structured Fragdo, an AI knowledge assistant for franchise gastronomy, around a single source of truth — and how the same design runs on your own hardware when the model may not leave the building.
seoTitle: A single source of truth for an AI knowledge system
seoDescription: >-
  How I designed Fragdo's knowledge layer: one source of truth, permissions before the model, cited answers, and a local AI core that survives an outage.
tags: Architecture, AI, Security
readingTime: 9 min read
firstHand: true
keyPoints:
  - >-
      A single source of truth for an AI assistant is not one copy of every document: the files stay where they live, and the knowledge layer holds the index, versions and permissions.
  - >-
      Permissions are checked before any text reaches the language model, so the model can only ever repeat what the person asking is allowed to read.
  - >-
      Every answer names its document and passage, and "this is not in your documents" is a valid answer rather than a failure.
  - >-
      Moving the AI core on-premises changes the model server, the index location and the sign-in path, not the architecture, if the model sits behind an OpenAI-compatible interface.
  - >-
      During an internet outage, existing sessions keep working within a fixed offline window, while revoking access needs a local block list because Entra ID cannot reach the office.
sources:
  - title: Use delta query to track changes in Microsoft Graph data
    url: https://learn.microsoft.com/en-us/graph/delta-query-overview
    publisher: Microsoft Learn
    note: The change-tracking mechanism behind incremental sync, including deletions.
  - title: Overview of selected permissions in OneDrive and SharePoint
    url: https://learn.microsoft.com/en-us/graph/permissions-selected-overview
    publisher: Microsoft Learn
    note: How an app registration is limited to named sites instead of the whole tenant.
  - title: Signing key rollover in the Microsoft identity platform
    url: https://learn.microsoft.com/en-us/entra/identity-platform/signing-key-rollover
    publisher: Microsoft Learn
    note: Why token validation can run against cached signing keys — and why that cache needs a limit.
  - title: OpenAI-compatible server
    url: https://docs.vllm.ai/en/latest/serving/openai_compatible_server.html
    publisher: vLLM
    note: Serving an open-weight model locally behind the same API shape as a cloud provider.
  - title: pgvector — open-source vector similarity search for Postgres
    url: https://github.com/pgvector/pgvector
    publisher: GitHub
    note: Vectors, text, versions and access data in one database.
  - title: BGE-M3
    url: https://huggingface.co/BAAI/bge-m3
    publisher: BAAI · Hugging Face
    note: A multilingual embedding model that runs locally and handles German well.
  - title: Model Context Protocol
    url: https://modelcontextprotocol.io/
    publisher: Model Context Protocol
    note: The open standard for connecting an AI system to tools and data sources such as till, inventory and scheduling systems.
  - title: Docling
    url: https://github.com/docling-project/docling
    publisher: GitHub
    note: Local parsing of PDF, Word and Excel into structured text for indexing.
---

Every franchise system I have looked at has the same problem. The rule exists — how long the burger sauce keeps once opened, what goes on the closing checklist, when the monthly report is due at head office — but it exists in four places: the 200-page system handbook, a WhatsApp reply from head office last spring, the way the Graz branch has always done it, and the memory of whoever has been there longest. When someone in the kitchen needs the answer at the lunchtime peak, they call head office or guess.

[Fragdo](https://fragdo.com/) is the AI knowledge assistant I lead the engineering for. Branches ask a question in plain language, by typing or speaking, and get the answer from the system's own documents and data — with the source attached. I designed the concept and the architecture and built the MVP. This post is about the decision everything else rests on: what the single source of truth actually is, and how it stays the truth when permissions, versions and outages get involved.

## One source of truth is not one copy of everything

The tempting design is to pull every document into the AI system and treat that copy as the truth. It fails in the first month. The handbook gets edited in SharePoint, the copy does not, and now there are five places instead of four.

So the rule I started from: **the files stay where they live.** Handbooks, recipes, HACCP plans and training material remain in the document store the business already uses — uploads, SharePoint, OneDrive, Teams, Google Drive. Key figures stay where they are produced: in the point-of-sale system, in inventory and purchasing, and in the staff-scheduling tool. Those systems are connected through the vendors' APIs or the open Model Context Protocol (MCP), so a question about last week's food cost is answered from the till data, not from a spreadsheet someone exported. What the knowledge layer owns is everything *about* those sources:

- an **index** of the text, split into passages that can be cited on their own;
- the **version** each passage came from, so an outdated recipe stops answering the moment its source changes;
- the **permissions** that decide who may see which passage;
- the **link back** to the exact document and page.

That separation is what makes "single source of truth" a property you can test rather than a slogan. If the knowledge layer were deleted tonight, nothing would be lost — it can be rebuilt from the sources. If a source changes, the knowledge layer follows it, not the other way round.

## Answers carry their source — and may say "I don't know"

In Fragdo, every answer names the document, and a click shows the passage. That is not decoration. It is the mechanism that keeps the system honest: a crew member can check, a franchisee can see that the answer comes from the current handbook, and head office can see where the handbook itself is unclear.

The second half of the rule matters as much: **if it is not in the documents, the assistant says so.** An assistant that fills gaps with plausible text quietly creates a sixth source of truth — the model's imagination. Treating "not in your documents" as a correct answer turns every gap into a signal for head office to write something down.

## Permissions are checked before the model sees any text

In a franchise system, not everyone may see everything. The crew sees recipes and cleaning plans. Franchisees also see the franchise handbook and their own figures. Head office sees all branches. Financial figures belong only to the people allowed to see them.

Fragdo organises this as libraries per audience, and an "answer as" view lets head office check what each role actually gets. The principle underneath is the one I would defend in any security review: **the language model never decides who sees what.** The permission check happens at retrieval — before a single passage is handed to the model. The model only ever receives text the person asking is already allowed to read, so even a model that misbehaves cannot leak a passage it was never given.

This also makes the control testable on its own, without the model in the loop. Three requests show it:

- **Allowed.** A crew member in a branch asks how many grams of cheese go on the margherita. Retrieval finds the passage in the recipe handbook; the handbook is in the crew library; the passage goes to the model; the answer comes back with "Recipe handbook · p. 14".
- **Denied.** The same crew member asks for last week's food-cost percentage. Retrieval finds the figure, but it sits in a library for franchisees and head office. It is filtered out before the model is called, and the answer says the information is not available to this role — not that it does not exist elsewhere.
- **Revoked.** A franchisee leaves the system. Their access is deactivated; the next request is refused at the gateway, before retrieval runs. Nothing about that decision depends on the model.

Each of those decisions is written to an audit log with the rule that made it. That log, not a demo, is what convinces a security reviewer.

## What if the model may not leave the building?

Fragdo runs on EU language models from Mistral's cloud, and for a restaurant group that is a reasonable trade-off. For a team that needs its AI core in its own server room — usable in the office network even when the internet is down — I would keep the architecture and swap the model behind it. The local version is not a different product. It is the same design with the model server, the index and the permission check on your own hardware.

### "Not the Mistral cloud" does not have to mean "not Mistral"

Several vendors publish their models as open weights — Mistral's smaller models, Qwen, Gemma, and Llama (check its licence). They run on your own hardware without an internet connection. The deciding question for the architecture is whether the model can be replaced, not which vendor makes it. If the system talks to the model through an OpenAI-compatible interface, moving from cloud to local is a configuration change.

### The model never decides who sees what

This is the same principle as above, and it is why the move is safe. Permissions are checked before any text reaches the model, so where the model runs has no bearing on who may see what — and the security review can test the permission check on its own.

### The local AI core

| Layer | Proposal | Why |
| --- | --- | --- |
| Language model | An open-weight model (for example a Mistral Small-class model or Qwen) on vLLM with a GPU; Ollama or llama.cpp for a small pilot | OpenAI-compatible API, so it stays interchangeable |
| Embeddings and reranking | Multilingual open models, for example BGE-M3 plus a reranker | Good with German, runs locally |
| Search index | Postgres with pgvector | Text, vectors, permissions and versions in one database — a familiar tool to operate |
| Document processing | Docling or Apache Tika for PDF, Word and Excel, plus OCR | Runs entirely locally |
| Connection to Microsoft 365 | Graph delta queries with an app registration, limited to named sites through `Sites.Selected` | Fetches only changes, including deletions and permission changes |
| Gateway | A dedicated API in front of the model: sign-in, permission filter, audit log | The only way in, and the place where controls can be tested |

For a pilot in one office, a single server with a GPU of around 48 GB is enough for a mid-sized model plus embeddings. The real cost depends on the hardware quote; plan for a low five-figure amount plus power and maintenance hours.

### Working through an internet outage

The part most designs skip is what happens when the office loses its connection.

| | Online | Offline, office network only |
| --- | --- | --- |
| Questions and cited answers | Yes | Yes, from the local index |
| Showing the source | Link to SharePoint | Cached excerpt from the local copy |
| New documents from Microsoft 365 | Synced through Graph delta | Last synced state; catches up on reconnect |
| People already signed in | Yes | Yes — the gateway validates tokens against cached Entra signing keys, until a fixed offline window ends (for example 8–12 hours) |
| New sign-ins | Entra ID | Not possible by design; optionally an on-premises directory as fallback |
| Interfaces to other systems | Direct | Both sides queue locally and resend idempotently, so retries create no duplicates |

### Revoking access while offline

This is the hard case, and it should be named openly. Online, access removed in Entra ID or SharePoint reaches the local permissions with the next delta sync, so the delay equals the sync interval. Offline, Entra ID cannot tell the office anything. Two measures close the gap:

1. A **local block list** in the gateway that an administrator in the office can set, effective immediately.
2. A **short local session lifetime**, so an outage cannot outlast a revocation by more than a known window.

On reconnect, the gateway resyncs at once and ends every session affected by a change. The audit log records each decision — allowed, denied, revoked, and by which rule.

### What running it yourself costs

Self-hosting moves work from the provider to you, and the plan should say so:

- updating the model and GPU drivers, with a fixed set of synthetic test questions that must pass before each update;
- monitoring GPU load, response time, sync lag and failed permission checks;
- backups — the index can be rebuilt from the sources, so what matters is the permission snapshot and the audit log;
- the local copy of the documents is another data store: encrypt it at rest and delete from it when the source is deleted, which Graph delta reports;
- a cost model that sets amortised hardware, power and maintenance hours against cloud token costs.

## Start with synthetic data

I would not connect real documents in the first pilot. A small, synthetic set — a fake handbook, fake branches, fake people in each role — is enough to prove the three things that matter: answers come back with the right source, a denied passage never reaches the model, and a revoked person is refused even when the internet is down. Once those three hold under test, connecting production systems is a separate, deliberate step with its own approval.

## Write the permission tests first

The three requests above — allowed, denied, revoked — are worth writing as automated tests on day one, before any retrieval code exists, and running in CI from then on. Every architecture decision afterwards gets easier when the permission model has a test suite that fails loudly.
