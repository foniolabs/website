"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import React from "react";

import { PageHero } from "@/app/components/ui/sections/PageHero";
import {
  PageCTA,
  CTAPrimaryButton,
  CTASecondaryButton,
} from "@/app/components/ui/sections/PageCTA";

type Project = {
  name: string;
  sector: string;
  kind: "Client work" | "Our product" | "Research";
  status?: string;
  summary: string;
  points?: string[];
  image?: string;
  logo?: string;
  imageAlt?: string;
  href?: string;
  hrefLabel?: string;
};

const FEATURED: Project = {
  name: "Soroman Nigeria Limited",
  sector: "Downstream oil and gas",
  kind: "Client work",
  status: "Delivered in two months",
  summary:
    "Soroman's fuel and LPG operations relied on manual bank-alert checks and spreadsheet-based finance. We delivered a customer ordering portal, mobile ordering, staff tools and an operations dashboard. Dedicated virtual accounts identify each incoming payment and reconcile it to the right proforma invoice, and customers can see their invoices, receipts and order status.",
  points: [
    "Web and mobile ordering with online checkout",
    "Dedicated virtual accounts matched to proforma invoices",
    "Customer receipts and operational reporting",
    "Staff training, documentation and technical handover",
  ],
  image: "/images/portfolio/soroman.jpg",
  imageAlt: "Soroman ordering portal home page",
  href: "https://ordersoroman.com/",
  hrefLabel: "ordersoroman.com",
};

const PRODUCTS: Project[] = [
  {
    name: "SkoolBox",
    logo: "/projects/skoolbox_logo.svg",
    sector: "Education",
    kind: "Our product",
    status: "Available",
    summary:
      "An offline-first AI teaching and learning app for schools with unreliable internet. Teachers get an AI lesson planner, quiz builder with automatic grading and progress dashboards. Students get Martha, an AI tutor that works with no connection.",
    image: "/images/portfolio/skoolbox-dashboard.jpg",
    imageAlt: "SkoolBox teacher dashboard",
    href: "https://skoolbox.xyz",
    hrefLabel: "skoolbox.xyz",
  },
  {
    name: "SchoolLedgr",
    logo: "/projects/schoolledgr_logo.svg",
    sector: "Education · School finance",
    kind: "Client work",
    status: "In use",
    summary:
      "School finance and reconciliation: what came in, who paid, what it was for and what went out. Fees by class and term, expense approvals, bank-alert matching and a full audit trail. Built for Firm Foundation & Dominion Academy and designed to run under another school's name.",
    image: "/images/portfolio/schoolledgr.jpg",
    imageAlt: "SchoolLedgr dashboard with figures blurred",
    href: "https://portal.fifda.sch.ng/",
    hrefLabel: "portal.fifda.sch.ng",
  },
  {
    name: "School results system",
    sector: "Education",
    kind: "Client work",
    status: "In use",
    summary:
      "Termly scores, grading and printable report cards for the whole school, with a live view of what is still to be entered. Branded with each school's own name and crest.",
    image: "/images/portfolio/school-results.jpg",
    imageAlt: "School results system dashboard",
    href: "https://school.fifda.sch.ng/",
    hrefLabel: "school.fifda.sch.ng",
  },
  {
    name: "BlueBase",
    logo: "/projects/bluebase_logo.svg",
    sector: "Maritime",
    kind: "Our product",
    status: "In development",
    summary:
      "White-label operations software for maritime companies: vessels, crew and compliance in one place, with each company's own branding, role-based access, two-factor authentication and audit logs.",
    image: "/images/portfolio/bluebase.jpg",
    imageAlt: "BlueBase workspace dashboard",
  },
];

const WEBSITES: Project[] = [
  {
    name: "National Seafarers' Welfare Board of Nigeria",
    sector: "Maritime · Public sector",
    kind: "Client work",
    summary:
      "Institutional website covering services, news, research and reports, and ways to get involved.",
    image: "/images/portfolio/nswbn.jpg",
    imageAlt: "NSWBN website home page",
    href: "https://nswbn-website.foniolabs.workers.dev/",
    hrefLabel: "View preview",
  },
  {
    name: "The Invictus Centre Nigeria",
    sector: "Public interest",
    kind: "Client work",
    summary:
      "Public-interest website with project updates, highlights and a gallery for a sports and community facility in Abuja.",
    image: "/images/portfolio/invictus.jpg",
    imageAlt: "The Invictus Centre Nigeria home page",
    href: "https://theinvictuscentrenigeria.org/",
    hrefLabel: "theinvictuscentrenigeria.org",
  },
  {
    name: "Unipass Nigeria",
    sector: "Education consultancy",
    kind: "Client work",
    summary:
      "Education consultancy website with service information, updates and a student registration journey.",
    image: "/images/portfolio/unipass.jpg",
    imageAlt: "Unipass Nigeria home page",
    href: "https://unipass.com.ng/",
    hrefLabel: "unipass.com.ng",
  },
  {
    name: "Acropolis Park booking platform",
    sector: "Hospitality · Events",
    kind: "Client work",
    summary:
      "Online venue booking in five steps, from location and date to extras and review, with checkout and payment integration and separate customer and staff sign-in.",
    image: "/images/portfolio/acropolis.jpg",
    imageAlt: "Acropolis Park booking portal",
    href: "https://booking.acropolispark.com/",
    hrefLabel: "booking.acropolispark.com",
  },
  {
    name: "Kilographik Global Services",
    sector: "Engineering and industrial services",
    kind: "Client work",
    summary:
      "A corporate website where clients can explore engineering, maintenance and procurement services, review past projects and contact the team about a new job.",
    image: "/images/portfolio/kilographik.jpg",
    imageAlt: "Kilographik Global Services homepage with engineers reviewing plans on site",
    href: "https://kilographikservices.com/",
    hrefLabel: "kilographikservices.com",
  },
];

const KIND_COLOR: Record<Project["kind"], string> = {
  "Client work": "#0a6cff",
  "Our product": "#047857",
  Research: "#b45309",
};

function Tag({ project }: { project: Project }) {
  const c = KIND_COLOR[project.kind];
  return (
    <div className="flex flex-wrap items-center gap-2 mb-3">
      <span
        className="px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase"
        style={{ background: `${c}14`, color: c, border: `1px solid ${c}30` }}
      >
        {project.kind}
      </span>
      <span className="text-sm font-medium text-gray-500">{project.sector}</span>
      {project.status && (
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-gray-100 text-gray-700">
          {project.status}
        </span>
      )}
    </div>
  );
}

function Shot({ project, priority = false }: { project: Project; priority?: boolean }) {
  if (!project.image) {
    return (
      <div
        className="aspect-[16/10] w-full flex items-center justify-center text-white text-4xl font-bold"
        style={{ background: "linear-gradient(135deg, #0a6cff 0%, #001842 100%)" }}
        aria-hidden="true"
      >
        {project.name.charAt(0)}
      </div>
    );
  }
  return (
    <Image
      src={project.image}
      alt={project.imageAlt ?? project.name}
      width={1400}
      height={800}
      priority={priority}
      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 600px"
      className="w-full h-auto"
    />
  );
}

function ExternalLink({ project }: { project: Project }) {
  if (!project.href) return null;
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block mt-4 text-blue-600 font-semibold hover:underline underline-offset-4"
    >
      {project.hrefLabel ?? "Visit"} →
    </a>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article
      className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: (index % 2) * 0.1 }}
    >
      <div className="border-b border-gray-200 bg-gray-50 overflow-hidden">
        <Shot project={project} />
      </div>
      <div className="p-6 md:p-8 flex-1 flex flex-col">
        <Tag project={project} />
        <h3 className="flex items-center gap-3 text-2xl font-bold mb-3" style={{ color: "#001842" }}>
          {project.logo && (
            <Image src={project.logo} alt="" width={40} height={40} className="w-10 h-10 object-contain" />
          )}
          {project.name}
        </h3>
        <p className="text-gray-600 leading-relaxed">{project.summary}</p>
        <div className="mt-auto">
          <ExternalLink project={project} />
        </div>
      </div>
    </motion.article>
  );
}

export function PortfolioPageContent() {
  return (
    <div className="min-h-screen">
      <PageHero
        eyebrow="Portfolio"
        title={
          <>
            Work we are <span className="text-gradient">proud of</span>
          </>
        }
        subtitle="Client platforms, institutional websites and our own products, built for the way Nigerian organisations actually work."
      />

      {/* Featured case study */}
      <section className="pb-24 px-6 md:px-12 lg:px-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="grid lg:grid-cols-2 gap-12 items-center rounded-3xl p-6 md:p-12"
            style={{
              background: "linear-gradient(135deg, #0a6cff12 0%, #00daf208 100%)",
              border: "1px solid #0a6cff25",
            }}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-4 text-blue-600">
                Case study
              </p>
              <Tag project={FEATURED} />
              <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ color: "#001842" }}>
                {FEATURED.name}
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                {FEATURED.summary}
              </p>
              <ul className="space-y-3 mb-2">
                {FEATURED.points?.map((p) => (
                  <li key={p} className="flex gap-3 text-gray-700">
                    <span className="mt-2 w-2 h-2 rounded-full bg-blue-600 flex-shrink-0" />
                    {p}
                  </li>
                ))}
              </ul>
              <ExternalLink project={FEATURED} />
            </div>
            <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-xl bg-white">
              <Shot project={FEATURED} priority />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Products and school systems */}
      <section className="py-24 px-6 md:px-12 lg:px-20 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="mb-14"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: "#001842" }}>
              Platforms and products
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl">
              Systems for schools and maritime companies, from our own products to white-label platforms in daily use.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-8">
            {PRODUCTS.map((p, i) => (
              <ProjectCard key={p.name} project={p} index={i} />
            ))}
          </div>
          <p className="mt-6 text-sm text-gray-500">
            SchoolLedgr figures are blurred. SkoolBox screenshots use sample data.
          </p>
        </div>
      </section>

      {/* Websites */}
      <section className="py-24 px-6 md:px-12 lg:px-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="mb-14"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: "#001842" }}>
              Websites and booking platforms
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl">
              Institutional, education and business websites, each delivered in about a month.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-8">
            {WEBSITES.map((p, i) => (
              <ProjectCard key={p.name} project={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      <PageCTA
        title="Have a project in mind?"
        subtitle="Tell us what is slowing your organisation down. We will respond with a clear scope, timeline and price before any work begins."
      >
        <Link href="/contact"><CTAPrimaryButton>Start a project</CTAPrimaryButton></Link>
        <Link href="/team"><CTASecondaryButton>Meet the team</CTASecondaryButton></Link>
      </PageCTA>
    </div>
  );
}
