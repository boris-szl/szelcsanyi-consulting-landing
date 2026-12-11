---
title: MCP first — why SaaS products should be usable from the chat window
date: 2026-12-08
lang: en
translationKey: mcp-first-saas
excerpt: People already plan their day in ChatGPT and Claude. What the numbers say about connector use, what we saw at OnDuty and Nisura, and why a new SaaS product should ship its MCP server alongside its UI.
seoTitle: MCP first — why SaaS should ship a connector early
seoDescription: >-
  Connector use in ChatGPT and Claude is early but compounding. What the data shows, what we saw at OnDuty and Nisura, and how to build a SaaS product MCP first.
tags: Architecture, AI, Product
readingTime: 8 min read
firstHand: true
keyPoints:
  - >-
      ChatGPT reached 1.2 billion weekly users in 2026, but no provider publishes what share of them use connectors; the best public proxy is enterprise data.
  - >-
      In OpenAI's enterprise data, 9% of weekly users at typical firms use plugins, 21% at the most AI-intensive firms and 95% inside OpenAI itself.
  - >-
      Monthly npm downloads of the official MCP SDK rose from about 35 million in November 2025 to 379 million in November 2026.
  - >-
      At OnDuty, new customers asked to plan shifts through the connector, because dispatchers are rarely at a desk when a gap opens.
  - >-
      MCP first means designing operations as tasks, with the same permission layer and audit log as the UI, not wrapping every endpoint as a tool.
sources:
  - title: ChatGPT now has 1.2 billion weekly users, OpenAI says
    url: https://www.theverge.com/ai-artificial-intelligence/1002265/chatgpt-now-has-1-2-billion-weekly-users-openai-says
    publisher: The Verge
    note: The figure OpenAI gave at DevDay on 29 September 2026.
  - title: "Enterprise signals: What frontier firms are doing differently"
    url: https://openai.com/signals/enterprise-data/
    publisher: OpenAI
    note: Weekly plugin use among active users at typical firms, frontier firms and OpenAI, as of mid-2026.
  - title: "@modelcontextprotocol/sdk download counts"
    url: https://api.npmjs.org/downloads/range/2025-11-01:2026-11-30/@modelcontextprotocol/sdk
    publisher: npm
    note: Monthly totals for November 2025 and November 2026.
  - title: How many apps are there in Claude and ChatGPT? (2026)
    url: https://www.nicolassitter.com/research/mcp-apps-census-2026
    publisher: Nicolas Sitter
    note: A first-party count of both directories in August 2026, including Claude's per-month additions.
  - title: "AI usage in the real world: MCP, agents and attribution data"
    url: https://www.appsflyer.com/resources/reports/ai-usage-report-2026/
    publisher: AppsFlyer
    note: Account growth, host share and retention for one SaaS vendor's MCP server, January to May 2026.
  - title: Model Context Protocol specification
    url: https://modelcontextprotocol.io/specification
    publisher: Model Context Protocol
    note: The protocol behind connectors in Claude, ChatGPT and most agent tools.
---

The window most people open first in the morning is no longer their inbox. More and more often it is ChatGPT or Claude. They ask what is on today, draft the reply to a difficult customer, and check a number before a meeting. Every SaaS product they use is one more tab they have to leave that window for.

A connector removes that step. With an MCP server (Model Context Protocol, the open standard that ChatGPT, Claude and most agent tools now use for integrations), your product becomes something the assistant can read from and act in. The user never leaves the conversation. I think this changes how SaaS products should be built, and I want to back that up with numbers and with what we saw in two of our own products.

## How many people actually use connectors?

This is a short answer with a long caveat: **nobody publishes what share of ChatGPT or Claude users have a connector switched on.** I looked. Neither OpenAI nor Anthropic gives a consumer figure, and the blog posts that quote one cite no method. What we do have are good proxies, and they point the same way.

| Signal | Number | What it tells you |
| --- | --- | --- |
| ChatGPT weekly users | 1.2 billion (Sept 2026) | The size of the surface people already work in |
| Weekly plugin use, typical enterprise | 9% of active users | Where most companies are today |
| Weekly plugin use, frontier firms (top 10% of AI usage) | 21% | Where the leaders already are |
| Weekly plugin use inside OpenAI | 95% | Where it goes once connectors exist for everything you use |
| Monthly npm downloads, official MCP SDK | 35 million (Nov 2025) → 379 million (Nov 2026) | Builders: more than ten times as many in a year |
| Connectors in Claude's directory | 1,375 in Aug 2026, 584 added in July alone | Supply is compounding |
| One vendor's MCP accounts (AppsFlyer) | 12× in six months; 53% return on day 7 or later | People who try it come back |

Read together, the honest summary is: **connector use is a minority habit today, but it is growing fastest among the people who use AI most.** OpenAI's own staff are the extreme case. When every tool they use has a connector, almost everyone uses them every week. The gap between 9% and 95% is not about interest. It is about which products are reachable from the chat window.

That is the opportunity. Adoption is limited by supply, and supply is something a SaaS company controls.

## What we saw at OnDuty and Nisura

I build two products where this stopped being theory.

**OnDuty** is software for security and field-service teams: shifts, sites, check-ins, incidents. Its users are dispatchers (*Disponenten*), and the defining fact of their job is that they are rarely at a desk when something goes wrong. A guard calls in sick at 5 a.m., an event needs two more people by Friday, a client complains about a missed patrol. The classic answer is a mobile app that repeats the web app on a smaller screen.

What new customers asked for instead surprised me: they wanted to **plan shifts through the connector**. They didn't mean a chatbot about OnDuty. They meant OnDuty's own operations, used from the assistant they already had open on their phone:

- "Who is available Saturday night for the site in Favoriten and hasn't hit their weekly hours?"
- "Is the event on Friday fully staffed? If not, who could cover?"
- "Swap Ahmed's and Lena's shifts on Tuesday."
- "Which check-ins failed this morning?"

Each of these used to take several screens. Through the connector they take one sentence, and the assistant can combine the answer with the dispatcher's calendar or email in the same conversation. That combination is something our UI can never offer.

**Nisura** is a cyber risk quantification engine: it turns an organisation's attack surface into financial exposure and NIS2 liability. Its users are risk owners and consultants, and they don't want another dashboard. They want the number inside the document they are already writing. For them the connector puts the analysis where the board memo or the client report is being drafted.

In both products the pattern was the same. **For a growing share of users, the LLM is the front door, and our UI is where they go to check details.** That is the real argument for MCP first. Whether a user prefers our product or someone else's matters less than whether the assistant they work in can reach it at all.

## Why it is an edge — and for how long

The advantage is real, but it has an expiry date.

1. **Distribution.** Connector directories are still small: 1,375 entries in Claude's directory, about two thousand in ChatGPT's, in August 2026. In most niches there is no second connector yet. Being the first one an assistant can use is the kind of shelf space that disappears once the category fills up.
2. **Habit.** Once a dispatcher has asked "who can cover Saturday?" in the chat and got an answer, they don't go back to five clicks. AppsFlyer's retention numbers show the same thing: accounts that get value in the first week stay.
3. **Combination.** An assistant with your connector and the user's calendar, mail and documents can do work that no single product can. If yours is the product it can reach, you become part of that work. If it isn't, the assistant does the job with a spreadsheet, or with a competitor that has a connector.
4. **Lock-out risk.** The reverse is also true. Products that are only usable through their own UI will feel increasingly heavy next to ones the assistant can operate.

The window is probably a year or two. After that, a connector is expected, like an API in 2015 or a mobile app in 2012, and having one wins you nothing.

## What MCP first means in practice

MCP first does not mean "generate a tool for every REST endpoint." That produces a connector with eighty tools that the model can't choose between, and permissions that nobody thought about. For a new product it means four decisions, made at the start:

**Design operations as tasks, not tables.** "Find available employees for a shift" is one tool with a clear purpose. It isn't three calls to `/employees`, `/shifts` and `/absences` that the model has to join. The same task-shaped operations make a better UI too, so this is not extra work. It is the domain model written down properly.

**One permission layer for every door.** The connector must not have its own, looser rules. Every tool call goes through the same authorisation as the web app, as the signed-in user, with the same role limits. That is the same principle as checking permissions before the model sees any text, which I described for [Fragdo's knowledge system](/blog/single-source-of-truth-knowledge-system). Sign-in runs through OAuth, so the user grants access to their own account. There are no shared API keys.

**Reads are free, writes are confirmed.** Reading the roster is harmless. Swapping two people's shifts is not. Write operations return a preview first and run only after the user confirms, and every write lands in the same audit log as a change made in the UI, with the source marked.

**Tool descriptions are product copy.** The model chooses a tool by reading its name and description. These texts deserve the same care as button labels, and they need tests: a fixed set of example requests that must route to the right tool before each release.

For an **existing product**, the order matters. Start with a read-only connector covering the three or four questions customers ask most. It ships in weeks and carries almost no risk. Add write operations one at a time, each with confirmation and audit, once you see which ones people reach for.

## What to be careful about

A connector is another way into your product, and it should get the same scrutiny as your public API. Two risks matter most. First, text inside your data (a ticket, an email, a document) can try to instruct the model, so a write operation must never run just because some text asked for it. Second, a token with broad scope in an assistant is a token in more places than you control. Keep scopes narrow, sessions short and revocation instant.

None of this is a reason to wait. It is a reason to design the connector deliberately from the start instead of adding it later in a hurry.

## The short version

People already start their work in the chat window, and the ones who use AI most are the ones adopting connectors fastest. For a new SaaS product, the MCP server belongs on the same roadmap line as the UI. For an existing one, a read-only connector this quarter is cheap, and it might be the difference between being the tool the assistant uses and the tab nobody opens.
