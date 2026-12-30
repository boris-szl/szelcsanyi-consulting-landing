/* Copy shape for the service landing pages rendered by ServiceLanding.astro. */
export interface LandingCopy {
  title: string
  metaTitle: string
  description: string
  eyebrow: string
  intro: string
  sections: { h: string; p: string }[]
  proofTitle: string
  faqTitle: string
  faq: { q: string; a: string }[]
}
