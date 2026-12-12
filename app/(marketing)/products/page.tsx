import type { Metadata } from "next";

import { ProductsPageContent, type ProductView } from "./ProductsPageContent";

const TITLE = "Products";
const DESCRIPTION =
  "Products and platforms from Fonio Labs: SkoolBox offline AI for schools, BlueBase for maritime companies, and SchoolLedgr and results for school finance.";
const OG_IMAGE = `/api/og?title=${encodeURIComponent(TITLE)}&subtitle=${encodeURIComponent(DESCRIPTION)}&eyebrow=${encodeURIComponent("foniolabs.xyz")}`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/products" },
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

type ProductDoc = {
  _id: string;
  name: string;
  slug: string;
  tagline?: string;
  heroImage?: { asset?: { url?: string } };
  order?: number;
};

// Stable name → accent color so the visual continuity holds when marketing
// adds a new product. Unknown products fall back to indigo.
// The products page is curated in code so it always matches the company
// profile and portfolio. SkoolBox links to its Sanity detail page.
const PRODUCTS: ProductView[] = [
  {
    slug: "skoolbox",
    name: "SkoolBox",
    logo: "/projects/skoolbox_logo.svg",
    tag: "Education",
    color: "#fb923c",
    description:
      "Offline-first AI teaching and learning app for schools with unreliable internet: AI lesson planner, quiz builder with automatic grading, curriculum tracking and an AI tutor that works with no connection.",
    features: ["Offline AI tutor", "Lesson planner", "Auto-graded quizzes", "Progress dashboards"],
    status: "Available",
  },
  {
    slug: null,
    name: "BlueBase",
    logo: "/projects/bluebase_logo.svg",
    tag: "Maritime",
    color: "#0a6cff",
    description:
      "White-label operations software for maritime companies: vessels, crew and compliance in one place, with each company's own branding, role-based access, two-factor authentication and audit logs.",
    features: ["White-label", "Role-based access", "Two-factor sign-in", "Audit logs"],
    status: "In development",
  },
  {
    slug: null,
    name: "SchoolLedgr",
    logo: "/projects/schoolledgr_logo.svg",
    tag: "School finance",
    color: "#10b981",
    description:
      "School fees, payments and expenses with bank-alert reconciliation. In use at Firm Foundation & Dominion Academy and designed to run under another school's name and crest.",
    features: ["Fees by class and term", "Bank reconciliation", "Expense approvals", "Audit trail"],
    status: "In use",
  },
  {
    slug: null,
    name: "School results system",
    tag: "Education",
    color: "#8b5cf6",
    description:
      "Termly scores, grading and printable report cards for the whole school, with a live view of what is still to be entered. Branded with each school's own name and crest.",
    features: ["Score entry", "Report cards", "Grading scale", "White-label"],
    status: "In use",
  },
];

export default function ProductsPage() {
  return <ProductsPageContent products={PRODUCTS} />;
}
