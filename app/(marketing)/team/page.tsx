import type { Metadata } from "next";

import { sanityFetch } from "@/lib/sanity/fetch";
import { urlFor } from "@/lib/sanity/image";
import { teamMembersQuery } from "@/lib/sanity/queries";

import { TeamPageContent, type TeamMemberView } from "./TeamPageContent";

const TITLE = "Team";
const DESCRIPTION =
  "Meet the people building Fonio Labs — a remote-first team based in Nigeria, working across Web3, AI, and education technology.";
const OG_IMAGE = `/api/og?title=${encodeURIComponent(TITLE)}&subtitle=${encodeURIComponent(DESCRIPTION)}&eyebrow=${encodeURIComponent("foniolabs.xyz")}`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/team" },
  openGraph: {
    title: `${TITLE} · Fonio Labs`,
    description: DESCRIPTION,
    type: "website",
    images: [{ url: OG_IMAGE, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} · Fonio Labs`,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

type TeamMemberDoc = {
  _id: string;
  name: string;
  role: string;
  bio?: string;
  // After the GROQ `asset->` dereference (see imageProjection in queries.ts),
  // the asset has `_id` + `url`, not `_ref`. The old `._ref` check left every
  // member photo as `null` and rendered the letter-avatar fallback.
  photo?: { asset?: { _id?: string; url?: string } };
  social?: {
    github?: string;
    linkedin?: string;
    x?: string;
    youtube?: string;
    website?: string;
  };
  order?: number;
};

// The founding team. Photos are bundled with the site so all three founders
// always render, whatever the Sanity dataset holds. Sanity team members whose
// name is not listed here are appended after the founders.
const FOUNDERS: TeamMemberView[] = [
  {
    name: "Emmanuel Doji",
    role: "Founder & CEO",
    bio: "Software engineer with more than five years in production web, desktop and fintech products. Leads engineering for SkoolBox and BlueBase, and earlier built a biometric registration system for seafarers and dockworkers at the Nigerian Maritime Administration and Safety Agency.",
    imageUrl: "/images/team/emmanuel-doji.jpg",
    social: {
      github: "https://github.com/web3normad",
      linkedin: "https://ng.linkedin.com/in/emmanuel-doji",
      x: "https://x.com/emmanueldoji",
    },
  },
  {
    name: "Victor C. Nsa",
    role: "Co-founder & CTO",
    bio: "Technology operations leader with more than eight years running IT operations, infrastructure and security for enterprise and government organisations. Leads hosting, access management, recovery readiness and post-launch support.",
    imageUrl: "/images/team/victor-nsa.jpg",
    social: {},
  },
  {
    name: "Tonze Bahago Doji",
    role: "Co-founder & Chief of Partnerships and Public Sector Engagement",
    bio: "Partnerships and public-sector engagement lead with experience in legal, government and media organisations. Owns client and partner relationships, institutional onboarding, and agency and procurement processes.",
    imageUrl: "/images/team/tonze-bahago-doji.jpg",
    social: {},
  },
];

// Sanity may spell a founder differently (e.g. "Victor Cobham", "Victor Nsa"),
// so match on first name to avoid listing the same person twice.
const firstName = (n: string) => n.trim().split(/\s+/)[0]?.toLowerCase() ?? "";
const isFounder = (name: string) =>
  FOUNDERS.some((f) => firstName(f.name) === firstName(name));

const toView = (m: TeamMemberDoc): TeamMemberView => ({
  name: m.name,
  role: m.role,
  bio: m.bio,
  imageUrl: m.photo?.asset?._id
    ? urlFor(m.photo as never).width(800).url()
    : null,
  social: m.social ?? {},
});

export default async function TeamPage() {
  const docs = await sanityFetch<TeamMemberDoc[]>({
    query: teamMembersQuery,
    tags: ["type:teamMember"],
  });
  const others = (docs ?? []).filter((d) => !isFounder(d.name)).map(toView);
  const team = [...FOUNDERS, ...others];
  return <TeamPageContent team={team} />;
}
