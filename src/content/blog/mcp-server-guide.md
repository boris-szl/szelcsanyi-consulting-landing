---
title: Building an MCP server — a practical guide from two production servers
date: 2026-12-30
lang: en
translationKey: mcp-server-guide
excerpt: What an MCP server is, how to design its tools, how sign-in and permissions work, and how to test and run it — from building the servers behind OnDuty and Nisura.
seoTitle: "Building an MCP server: a practical guide"
seoDescription: >-
  How to build an MCP server: tools, resources, transports, OAuth sign-in, permissions, testing and operation — lessons from two MCP servers in production.
tags: AI, MCP, Architecture
readingTime: 9 min read
firstHand: true
keyPoints:
  - >-
      An MCP server exposes three things to AI clients such as ChatGPT and Claude: tools (actions), resources (data to read) and prompts (reusable templates).
  - >-
      Remote MCP servers run over Streamable HTTP; stdio is for local servers started by the client. A server for customers needs the remote transport.
  - >-
      In the MCP authorization model the server is an OAuth resource server: users sign in to their own account, and the server never sees shared API keys.
  - >-
      Design tools as tasks ("find available employees for a shift"), not as one tool per REST endpoint; a model chooses badly between eighty similar tools.
  - >-
      Reads can run freely; writes should return a preview, run only after confirmation and land in the same audit log as changes made in the UI.
sources:
  - title: Model Context Protocol specification
    url: https://modelcontextprotocol.io/specification
    publisher: Model Context Protocol
    note: Primitives, transports, lifecycle and the authorization model.
  - title: MCP TypeScript SDK
    url: https://github.com/modelcontextprotocol/typescript-sdk
    publisher: Model Context Protocol
    note: The official SDK used in the example below.
  - title: MCP Inspector
    url: https://github.com/modelcontextprotocol/inspector
    publisher: Model Context Protocol
    note: The official tool for calling a server's tools by hand during development.
  - title: "RFC 9728: OAuth 2.0 Protected Resource Metadata"
    url: https://www.rfc-editor.org/rfc/rfc9728
    publisher: IETF
    note: How an MCP server tells clients which authorization server to use.
  - title: OWASP Top 10 for LLM Applications
    url: https://genai.owasp.org/llm-top-10/
    publisher: OWASP
    note: Prompt injection and excessive agency, the two risks that matter most for MCP servers.
---

In an [earlier post](/blog/mcp-first-saas) I argued that SaaS products should ship an MCP server alongside their UI. This one is the practical follow-up: how to actually build one. It is based on the two servers I run in production, for OnDuty (shift planning for security and field-service teams) and Nisura (cyber risk quantification).

## What an MCP server is

MCP, the Model Context Protocol, is the open standard that ChatGPT, Claude and most agent tools use to connect to external systems. The AI application is the **client**; your product exposes a **server**. The server offers three kinds of things:

| Primitive | What it is | Example |
| --- | --- | --- |
| Tools | Actions the model can call, with typed inputs | `find_available_employees`, `swap_shifts` |
| Resources | Data the client can read | a site's handover notes, a risk report |
| Prompts | Reusable templates the user can pick | "Weekly staffing review" |

In practice, tools carry most of the value. Resources and prompts are worth adding once the tools work.

## Local or remote: pick the transport first

MCP defines two transports. **stdio** runs the server as a local process started by the client, which suits developer tools on one machine. **Streamable HTTP** runs the server as a web service that any client can reach over the network.

A server for your customers is a remote server: it runs next to your product, behind your domain, and every user connects to the same endpoint with their own account. That one decision shapes the rest: sign-in, rate limits, logging and deployment all work like a public API.

## Design tools as tasks, not tables

This is where most first attempts go wrong. Generating one tool per REST endpoint gives the model dozens of near-identical options and makes it join data the server could have joined itself.

A good tool maps to one thing a user wants done:

- **Task-shaped:** "Find employees who are free on Saturday night at site X and still under their weekly hours." One tool, one clear purpose.
- **Not table-shaped:** three calls to `/employees`, `/shifts` and `/absences` that the model has to combine.

The name and description are what the model reads when it chooses a tool, so treat them as product copy. Say what the tool does, when to use it and what it returns. Keep input schemas small and typed, with enums where the set of values is known.

A minimal tool with the official TypeScript SDK looks like this (SDK 1.x API):

```ts
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { z } from 'zod'

const server = new McpServer({ name: 'onduty', version: '1.0.0' })

server.registerTool(
  'find_available_employees',
  {
    title: 'Find available employees',
    description:
      'Find employees who are free for a given shift and still within their weekly working hours. Use this before proposing who could cover a shift.',
    inputSchema: {
      siteId: z.string(),
      start: z.string().describe('ISO 8601 start of the shift'),
      end: z.string().describe('ISO 8601 end of the shift'),
    },
  },
  async ({ siteId, start, end }, extra) => {
    // Same service, same permission check as the web app, as the signed-in user.
    const people = await scheduling.findAvailable(currentUser(extra), { siteId, start, end })
    return { content: [{ type: 'text', text: JSON.stringify(people) }] }
  },
)
```

The handler calls the same service layer as the web app. That is the point: the MCP server is another door into the product, not a second product with its own rules.

## Sign-in and permissions

In the MCP authorization model, a remote server acts as an **OAuth resource server**. The client discovers which authorization server to use from the server's protected-resource metadata (RFC 9728), the user signs in to their own account, and every request carries a token for that user.

Three rules follow from this:

1. **No shared API keys.** Each call runs as a real user, so you know who did what.
2. **One permission layer.** Tool calls go through exactly the same authorization checks as the UI. A dispatcher who cannot see another branch's roster in the app cannot see it through the assistant either.
3. **Narrow scopes, short sessions, instant revocation.** A token inside an assistant lives in more places than you control.

## Reads run, writes are confirmed

Reading a roster is harmless. Swapping two people's shifts is not. The pattern that works:

- Read tools run immediately.
- Write tools return a **preview** of the change first ("Ahmed moves to Tuesday late, Lena to Tuesday early") and execute only after the user confirms.
- Every write lands in the **same audit log** as a change in the UI, marked with its source.

This also limits the damage from prompt injection. Text inside your data (a ticket, an email, a document) can try to instruct the model. If no write runs without a confirmed preview, an injected instruction cannot quietly change anything.

## Test the server like an API, and the tools like copy

Two kinds of tests matter:

- **Functional tests** for each tool: inputs, permissions, errors. During development, the MCP Inspector lets you call tools by hand and see exactly what the client sees.
- **Routing tests**: a fixed set of realistic requests ("who can cover Saturday?") that must lead the model to the right tool. Run them before every release, because a reworded description can change which tool the model picks.

## Run it like a public API

A remote MCP server is production infrastructure. It needs the same care as any public endpoint: rate limits per user, structured logs for every tool call, metrics for latency and errors, alerts, and versioned releases. If you already run an observability stack, the server belongs in it from day one.

## Where to start

For an existing product, start small. Pick the three or four questions customers ask most, build read-only tools for them, and ship. That carries almost no risk and shows quickly which questions people actually ask through the assistant. Add write tools one at a time, each with preview, confirmation and audit.

If you want help designing or building an MCP server for your product, that is [work I do](/mcp-server-development).
