// /llms.txt — a Markdown summary of the site for LLMs and AI agents (https://llmstxt.org).
// Generated at build time from src/data/outputs.ts and the blog collection.
import { getCollection } from "astro:content";
import { getPath } from "@/utils/getPath";
import getSortedPosts from "@/utils/getSortedPosts";
import { SITE } from "@/config";
import { OUTPUTS, type OutputType } from "@/data/outputs";

const RECENT_POSTS = 20;

const SECTIONS: { type: OutputType; heading: string }[] = [
  { type: "slides", heading: "Teaching materials and talks" },
  { type: "videos", heading: "Videos" },
  { type: "papers", heading: "Recent peer-reviewed papers" },
  { type: "books", heading: "Books and training curricula" },
  { type: "tools", heading: "Interactive tools" },
];

const abs = (href: string) => new URL(href, SITE.website).href;

export async function GET() {
  const posts = getSortedPosts(await getCollection("blog"));

  const sections = SECTIONS.map(({ type, heading }) => {
    const items = OUTPUTS.filter(o => o.type === type).sort((a, b) =>
      b.date.localeCompare(a.date)
    );
    if (items.length === 0) return "";
    return [
      `## ${heading}`,
      "",
      ...items.map(o => `- [${o.title}](${abs(o.href)}): ${o.date}`),
      "",
    ].join("\n");
  }).join("\n");

  const recent = posts
    .slice(0, RECENT_POSTS)
    .map(
      ({ data, id, filePath }) =>
        `- [${data.title}](${abs(getPath(id, filePath))}): ${data.pubDatetime.toISOString().slice(0, 10)}. ${data.description}`
    )
    .join("\n");

  const body = `# ${SITE.author}

> Staff Scientist at Aalto University (Finland) working on research ethics, data protection, cybersecurity, responsible AI, high-performance computing, neuroimaging, statistics, reproducibility and open science. All content on this site is licensed CC BY 4.0 unless stated otherwise.

Current roles:

- Staff Scientist and Data Agent, Aalto University (Aalto Scientific Computing)
- Member of the Support Pool of Experts (SPE), European Data Protection Board
- Member of the EU AI Act Advisory Forum
- Co-founder, Finnish Reproducibility Network
- Workshop coordinator, CodeRefinery

Background in cognitive neuroscience (fMRI, brain networks, social cognition, emotions). Teaches research ethics for doctoral students, scientific computing, HPC and reproducibility, and trains researchers on handling personal data.

- [About](${abs("/about")}): longer biography
- [Google Scholar](https://scholar.google.fi/citations?user=sD90SmMAAAAJ&hl=en): full publication list
- [GitHub](https://github.com/eglerean/): code, slides and lesson sources

${sections}
## Recent blog posts

${recent}

## Optional

- [All blog posts](${abs("/posts/")})
- [RSS feed](${abs("/rss.xml")})
`;

  return new Response(body, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
