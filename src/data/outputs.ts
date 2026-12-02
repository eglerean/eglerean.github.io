// Recent outputs shown on the landing page (src/components/RecentOutputs.astro).
// Add one entry per item; the newest few per type are shown. Types with no items are hidden.
// Optional `thumb`: a square image in /public/assets/thumbs (240x240 webp works well).

export type OutputType = "slides" | "videos" | "books" | "papers" | "tools";

export interface Output {
  type: OutputType;
  title: string; // keep it short: shown as caption
  href: string; // local file under /public, or any external URL (YouTube, DOI, ...)
  date: string; // YYYY-MM-DD, used for sorting
  thumb?: string;
}

export const OUTPUTS: Output[] = [
  // Teaching materials (type "slides": slides, lessons, course pages)
  {
    type: "slides",
    title: "Responsible use of generative AI in assisted coding (CodeRefinery lesson)",
    href: "https://coderefinery.github.io/coding-with-ai/",
    date: "2026-11-13", // last update of the lesson repo
    thumb: "/assets/thumbs/coderefinery-coding-with-ai.webp",
  },
  {
    type: "slides",
    title: "Data, ethics, law, technologies, individuals",
    href: "https://eglerean.github.io/delti/",
    date: "2026-11-24",
    thumb: "/assets/thumbs/delti.webp",
  },
  {
    type: "slides",
    title: "As open as possible, as closed as necessary",
    href: "https://eglerean.github.io/ajar/",
    date: "2026-11-03",
    thumb: "/assets/thumbs/ajar.webp",
  },
  {
    type: "slides",
    title: "Literature reviews and AI",
    href: "https://eglerean.github.io/litrev-with-ai/",
    date: "2026-10-19",
    thumb: "/assets/thumbs/litrev-with-ai.webp",
  },
  {
    type: "slides",
    title: "AI tools, research integrity and ethics",
    href: "https://eglerean.github.io/genAI_researchintegrity/",
    date: "2026-10-15",
    thumb: "/assets/thumbs/genAI_researchintegrity.webp",
  },
  {
    type: "slides",
    title: "Responsible use of AI in research work and support: ethics, integrity, compliance",
    href: "/assets/docs/2026_05_06_AI_research_risks.pdf",
    date: "2026-05-06",
    thumb: "/assets/thumbs/slides-ai-research-risks.webp",
  },
  {
    type: "slides",
    title: "Scientific computing skills: at Aalto, in Finland, in the Nordics, and beyond",
    href: "/assets/docs/scs_scientific_computing_skills.pdf",
    date: "2026-04-01",
    thumb: "/assets/thumbs/slides-scs.webp",
  },
  {
    type: "slides",
    title: "Ethics, integrity, compliance",
    href: "/assets/docs/EthicsIngegrityCompliance.pdf",
    date: "2025-10-21",
  },

  // Books
  {
    type: "books",
    title: "Fundamentals of Secure AI Systems with Personal Data (EDPB)",
    href: "https://www.edpb.europa.eu/documents/support-pool-of-experts/fundamentals-of-secure-ai-systems-with-personal-data_en",
    date: "2025-06-05",
    thumb: "/assets/thumbs/edpb-secure-ai.webp",
  },

  // Tools
  {
    type: "tools",
    title: "GDPR & scientific research explorer",
    href: "https://eglerean.github.io/SciResGDPR/",
    date: "2026-09-17",
    thumb: "/assets/thumbs/sciresgdpr.webp",
  },
  {
    type: "tools",
    title: "Research Ethics Course explorer",
    href: "https://eglerean.github.io/ethicscourse/",
    date: "2026-10-22",
    thumb: "/assets/thumbs/ethicscourse.webp",
  },

  // Videos
  {
    type: "videos",
    title: "AI tools and research integrity and ethics (lecture)",
    href: "https://aalto.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=37267879-d5fc-44a8-8a0c-b4e700d0fdbd",
    date: "2026-10-15",
    thumb: "/assets/thumbs/video-genai-integrity.webp",
  },

  // Papers
  {
    type: "papers",
    title:
      "Reduced social brain coupling to others' face threats in narcissism (Cerebral Cortex, 2026)",
    href: "https://doi.org/10.1093/cercor/bhag175",
    date: "2026-10-27",
    thumb: "/assets/thumbs/cercor-narcissism-2026.webp",
  },
  {
    type: "papers",
    title:
      "Measuring audience experience across 20 showings of the same theatre performance (PLOS One, 2026)",
    href: "https://doi.org/10.1371/journal.pone.0344225",
    date: "2026-10-22",
    thumb: "/assets/thumbs/plos-theatre-2026.webp",
  },
  {
    type: "papers",
    title:
      "Relational dissonance in human-AI interactions: the case of knowledge work (CHI 2026)",
    href: "https://doi.org/10.1145/3772318.3791180",
    date: "2026-04-13",
    thumb: "/assets/thumbs/chi-relational-dissonance-2026.webp",
  },
  {
    type: "papers",
    title:
      "Investigating the analytical robustness of the social and behavioural sciences (Nature, 2026)",
    href: "https://doi.org/10.1038/s41586-025-09844-9",
    date: "2026-04-01",
    thumb: "/assets/thumbs/nature-robustness-2026.webp",
  },
];
