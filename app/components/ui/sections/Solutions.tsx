"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const NAVY = "#001842";

const products = [
  {
    name: "SkoolBox",
    tag: "Education",
    tagColor: "text-orange-600",
    tagBg: "bg-orange-50 border-orange-100",
    logo: "/projects/skoolbox_logo.svg",
    url: "https://skoolbox.xyz",
    description:
      "Offline-first AI teaching and learning app for schools with unreliable internet: lesson planner, quiz builder with automatic grading and an AI tutor that works with no connection.",
    highlights: ["Our product", "Offline AI"],
    status: "Available",
    statusColor: "bg-emerald-500",
  },
  {
    name: "BlueBase",
    tag: "Maritime",
    tagColor: "text-blue-600",
    tagBg: "bg-blue-50 border-blue-100",
    logo: "/projects/bluebase_logo.svg",
    url: "/portfolio",
    description:
      "White-label operations software for maritime companies: vessels, crew and compliance in one place, with each company's own branding and role-based access.",
    highlights: ["Our product", "White-label"],
    status: "In development",
    statusColor: "bg-amber-500",
  },
  {
    name: "SchoolLedgr and results",
    tag: "School finance",
    tagColor: "text-emerald-700",
    tagBg: "bg-emerald-50 border-emerald-100",
    logo: "/projects/schoolledgr_logo.svg",
    url: "/portfolio",
    description:
      "School fees, payments and bank reconciliation, plus scores and report cards. In use at Firm Foundation & Dominion Academy and built to be branded for other schools.",
    highlights: ["In use", "White-label"],
    status: "In use",
    statusColor: "bg-emerald-500",
  },
];

const Solutions = () => {
  return (
    <section className="relative py-28 md:py-32 px-6 md:px-12 lg:px-20 overflow-hidden" style={{ background: "#f6f8fc" }}>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(50% 40% at 85% 5%, rgba(10,108,255,0.06) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <motion.div
            className="flex items-center justify-center gap-3 mb-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="h-px w-8" style={{ background: "#0a6cff" }} />
            <span className="text-xs font-semibold tracking-[0.2em] uppercase" style={{ color: "#0a6cff" }}>
              Our Work
            </span>
            <span className="h-px w-8" style={{ background: "#0a6cff" }} />
          </motion.div>

          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
            style={{ color: NAVY }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Software in use,{" "}
            <span className="text-gradient">not on a roadmap</span>
          </motion.h2>

          <motion.p
            className="text-lg md:text-xl max-w-2xl mx-auto"
            style={{ color: "#4b5563" }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Platforms we have delivered for clients and products we build ourselves, across oil and gas, maritime, education and the public sector.
          </motion.p>
        </div>

        {/* Products */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, index) => (
            <motion.div
              key={product.name}
              className="bg-white rounded-2xl p-8 md:p-10 relative overflow-hidden group flex flex-col w-full transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
              style={{ border: `1px solid ${NAVY}12`, boxShadow: "0 8px 24px rgba(0,24,66,0.05)" }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <div className="relative z-10 flex flex-col flex-1">
                {/* Header row */}
                <div className="flex items-start justify-between mb-6">
                  <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-semibold font-mono ${product.tagColor} ${product.tagBg}`}>
                    {product.tag}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className={`w-2 h-2 rounded-full ${product.statusColor}`} />
                    <span className="text-xs text-gray-500">{product.status}</span>
                  </div>
                </div>

                {/* Product logo */}
                <div
                  className="w-16 h-16 mb-5 rounded-xl flex items-center justify-center p-2.5 bg-white"
                  style={{ border: `1px solid ${NAVY}12` }}
                >
                  {product.logo ? (
                    <Image
                      src={product.logo}
                      alt={`${product.name} logo`}
                      width={48}
                      height={48}
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <span className="text-2xl font-bold" style={{ color: NAVY }}>{product.name.charAt(0)}</span>
                  )}
                </div>

                <h3 className="text-2xl font-bold mb-3" style={{ color: NAVY }}>{product.name}</h3>
                <p className="mb-6 leading-relaxed text-sm flex-1" style={{ color: "#4b5563" }}>
                  {product.description}
                </p>

                {/* Highlights */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {product.highlights.map((h) => (
                    <span
                      key={h}
                      className="text-xs px-2.5 py-1 rounded-md font-mono"
                      style={{ background: `${NAVY}0a`, color: "#4b5563", border: `1px solid ${NAVY}12` }}
                    >
                      {h}
                    </span>
                  ))}
                </div>

                <a
                  href={product.url}
                  {...(product.url.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="text-sm font-semibold inline-flex items-center gap-2 hover:gap-3.5 transition-all duration-300 w-fit"
                  style={{ color: "#0a6cff" }}
                >
                  {product.url.startsWith("http") ? `Visit ${product.name}` : "See it in the portfolio"}
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-14">
          <Link
            href="/portfolio"
            className="inline-block px-8 py-3.5 rounded-lg font-semibold text-base text-white transition-transform duration-200 hover:-translate-y-0.5"
            style={{ background: "#0a6cff" }}
          >
            View the full portfolio
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Solutions;
