/* The service landing pages, shared by the header menu, the footer and the home page. */
import type { Locale } from '@/i18n'

export interface Solution {
  to: string
  label: Record<Locale, string>
  /** One short line for the header menu. */
  blurb: Record<Locale, string>
  group: 'ai' | 'security' | 'build'
}

export const solutions: Solution[] = [
  {
    to: '/ai-consulting',
    group: 'ai',
    label: { en: 'AI consulting & AI agents', de: 'KI-Beratung & KI-Agenten' },
    blurb: { en: 'Find where AI pays off, then build it', de: 'Wo KI sich lohnt – und die Umsetzung' },
  },
  {
    to: '/mcp-server-development',
    group: 'ai',
    label: { en: 'MCP server development', de: 'MCP-Server-Entwicklung' },
    blurb: { en: 'Your product inside ChatGPT and Claude', de: 'Ihr Produkt in ChatGPT und Claude' },
  },
  {
    to: '/rag-development',
    group: 'ai',
    label: { en: 'RAG development & consulting', de: 'RAG-Entwicklung & Beratung' },
    blurb: { en: 'AI answers from your own documents', de: 'KI-Antworten aus Ihren Dokumenten' },
  },
  {
    to: '/ai-agent-security',
    group: 'security',
    label: { en: 'AI agent security', de: 'Sicherheit für KI-Agenten' },
    blurb: { en: 'Prompt injection, permissions, audit', de: 'Prompt Injection, Rechte, Audit' },
  },
  {
    to: '/nis2',
    group: 'security',
    label: { en: 'NIS2 consulting & implementation', de: 'NIS2-Beratung & Umsetzung' },
    blurb: { en: 'Risk management and reporting duties', de: 'Risikomanagement und Meldepflichten' },
  },
  {
    to: '/fractional-cto',
    group: 'build',
    label: { en: 'Fractional CTO', de: 'Fractional CTO' },
    blurb: { en: 'Technical leadership, part-time', de: 'Technische Leitung in Teilzeit' },
  },
  {
    to: '/mvp-development',
    group: 'build',
    label: { en: 'MVP development', de: 'MVP-Entwicklung' },
    blurb: { en: 'From idea to a product in production', de: 'Von der Idee zum laufenden Produkt' },
  },
]

export const solutionGroups: Record<Solution['group'], Record<Locale, string>> = {
  ai: { en: 'AI', de: 'KI' },
  security: { en: 'Security', de: 'Sicherheit' },
  build: { en: 'Engineering', de: 'Entwicklung' },
}

export const solutionLabel = (to: string, lang: Locale) =>
  solutions.find((s) => s.to === to)?.label[lang] ?? to
