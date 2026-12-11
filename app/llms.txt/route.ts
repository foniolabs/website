import { sanityFetch } from "@/lib/sanity/fetch";
import { postsListQuery, productsListQuery } from "@/lib/sanity/queries";

// llms.txt (https://llmstxt.org/) — a plain-text index for AI agents/LLMs,
// the same job robots.txt does for crawlers and sitemap.xml does for search
// engines. Served at /llms.txt as a route handler (not a static public/ file)
// so the Products and Blog sections stay in sync with Sanity instead of
// drifting out of date.

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.foniolabs.xyz"
).replace(/\/+$/, "");

type PostDoc = { title: string; slug: string; excerpt?: string };
type ProductDoc = { name: string; slug: string; tagline?: string };

// Longest-standing posts first isn't useful here — newest is what an agent
// answering "what has this company shipped/written recently" wants.
const MAX_POSTS = 25;

const line = (label: string, path: string, description?: string) =>
  `- [${label}](${SITE_URL}${path})${description ? `: ${description}` : ""}`;

export async function GET() {
  const [posts, products] = await Promise.all([
    sanityFetch<PostDoc[]>({ query: postsListQuery, tags: ["type:post"] }),
    sanityFetch<ProductDoc[]>({
      query: productsListQuery,
      tags: ["type:product"],
    }),
  ]);

  const productLines = (products ?? [])
    .map((p) => line(p.name, `/products/${p.slug}`, p.tagline))
    .join("\n");

  const postLines = (posts ?? [])
    .slice(0, MAX_POSTS)
    .map((p) => line(p.title, `/blog/${p.slug}`, p.excerpt))
    .join("\n");

  const body = `# Fonio Labs

> A Nigerian software company and applied research studio building custom software, payments and AI tools for Nigerian organisations.

Fonio Labs Limited (RC 8957498) researches, designs and builds software for companies, institutions and schools, and runs its own research in AI and blockchain. Clients can hire it for custom software built from the ground up, payments, maritime systems, education technology, websites and platforms, and software and hardware procurement. Every build includes staff training, documentation, handover and three months of defect correction. Own products include SkoolBox (offline AI for schools) and BlueBase (maritime operations). Client work includes Soroman Nigeria Limited, SchoolLedgr and a school results system. Offices in Jos and Abuja; three co-founders.

## Site

${line("Home", "/", "Company homepage")}
${line("Portfolio", "/portfolio", "Client platforms, institutional websites and own products")}
${line("XML sitemap", "/sitemap.xml", "Machine-readable list of all public URLs")}
${line("Robots policy", "/robots.txt", "Crawler allow/disallow rules")}

## Products

${productLines || line("Products", "/products", "Full product lineup")}

## Company

${line("About", "/about", "Why we exist, mission, vision and values")}
${line("Team", "/team", "The people building Fonio Labs")}
${line("Contact", "/contact", "Get in touch")}

## Blog

${postLines || line("Blog", "/blog", "News, product updates, and engineering notes")}

## Optional

${line("All blog posts", "/blog")}
${line("All products", "/products")}
${line("Case study: Sanity migration", "/case-studies/sanity-migration")}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600",
    },
  });
}
