"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

import { PageHero } from "@/app/components/ui/sections/PageHero";
import { PageCTA, CTAPrimaryButton, CTASecondaryButton } from "@/app/components/ui/sections/PageCTA";

const NAVY = "#001842";

// Decorative brand panel used beside the Story / Vision copy.
function BrandPanel({ gradient }: { gradient: string }) {
  return (
    <div className="rounded-3xl p-12 relative overflow-hidden aspect-[4/3] flex items-center justify-center" style={{ background: gradient }}>
      <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full blur-3xl" style={{ background: "rgba(0,218,242,0.25)" }} />
      <Image src="/images/logo.svg" alt="" width={140} height={140} className="w-32 h-32 object-contain opacity-90 relative z-10" />
    </div>
  );
}

// Hardcoded fallback rendering for /about. Used when the corresponding
// Sanity `page` doc has no sections yet.
export function AboutPageContent() {
  return (
    <div className="min-h-screen">
      <PageHero
        eyebrow="About"
        title={
          <>
            Software built for <span className="text-gradient">local needs</span>
          </>
        }
        subtitle="Fonio Labs is a Nigerian software company and applied research studio. We build custom systems, payments and AI tools for Nigerian organisations, and research AI and blockchain."
      />

      {/* Quick facts */}
      <section className="bg-white px-6 md:px-12 lg:px-20 pb-4">
        <div className="max-w-5xl mx-auto grid grid-cols-3 gap-4">
          {[
            { value: "2025", label: "Founded" },
            { value: "3", label: "Co-founders" },
            { value: "Jos · Abuja", label: "Our offices" },
          ].map((f, i) => (
            <div key={f.label} className={`text-center ${i > 0 ? "pl-4" : ""}`} style={i > 0 ? { borderLeft: `1px solid ${NAVY}12` } : undefined}>
              <div className="text-3xl md:text-4xl font-bold text-gradient">{f.value}</div>
              <div className="text-sm mt-1" style={{ color: "#6b7280" }}>{f.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 md:py-28 px-6 md:px-12 lg:px-20 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ color: NAVY }}>Why we exist</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Many of the tools Nigerian organisations depend on were designed for other
                markets. They assume different payment systems, different infrastructure and
                different ways of working. Businesses end up on spreadsheets and manual checks,
                or on foreign software that only half fits.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Fonio Labs was started to close that gap. We research, design and build
                software for the organisations and industries we know first-hand, and run our
                own research in AI and blockchain so that what we build for clients is informed
                by real engineering depth.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <BrandPanel gradient="linear-gradient(135deg, #0a6cff 0%, #001842 100%)" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-24 md:py-28 px-6 md:px-12 lg:px-20" style={{ background: "#f6f8fc" }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              className="order-2 md:order-1"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <BrandPanel gradient="linear-gradient(135deg, #001842 0%, #00daf2 100%)" />
            </motion.div>

            <motion.div
              className="order-1 md:order-2"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ color: NAVY }}>Mission and vision</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                <strong style={{ color: NAVY }}>Mission.</strong> To research and build
                dependable software, from custom business systems to AI and blockchain tools,
                that fits how Nigerian organisations actually work.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                <strong style={{ color: NAVY }}>Vision.</strong> To be a leading Nigerian
                technology company at the frontier of locally relevant tools, trusted by
                businesses, institutions and schools.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 md:py-28 px-6 md:px-12 lg:px-20 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ color: NAVY }}>Our values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              How we work, from the first conversation to long after go-live
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            { [
              { title: "Professionalism", description: "Clear scope, honest timelines, written agreements and respect for our clients' time, data and people." },
              { title: "Customer service", description: "We stay close to the people who use what we build. We train staff, document systems and stay reachable after launch." },
              { title: "Standard and excellence", description: "Our work is tested, reviewed and secure, and finished properly before it is handed over." },
              { title: "Efficiency", description: "Systems that run effectively and without breaks, so clients spend less time on manual work and more on their business." },
            ].map((value, index) => (
              <motion.div
                key={value.title}
                className="bg-white rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                style={{ border: `1px solid ${NAVY}12`, boxShadow: "0 8px 24px rgba(0,24,66,0.05)" }}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
              >
                <h3 className="text-2xl font-bold mb-4" style={{ color: NAVY }}>{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <PageCTA
        title="Have a project in mind?"
        subtitle="Tell us what is slowing your organisation down. We will respond with a clear scope, timeline and price before any work begins."
      >
        <Link href="/contact"><CTAPrimaryButton>Start a project</CTAPrimaryButton></Link>
        <Link href="/portfolio"><CTASecondaryButton>See our portfolio</CTASecondaryButton></Link>
      </PageCTA>
    </div>
  );
}
