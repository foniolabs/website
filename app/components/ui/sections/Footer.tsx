"use client";
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FaLinkedin, FaMedium, FaGithub } from "react-icons/fa6";

const Footer = () => {
  const socials = [
    { href: "https://linkedin.com/company/foniolabs", label: "LinkedIn", Icon: FaLinkedin },
    { href: "https://github.com/foniolabs", label: "GitHub", Icon: FaGithub },
    { href: "https://medium.com", label: "Medium", Icon: FaMedium },
  ];

  return (
    <footer className="relative text-[#001842] pt-20 px-6 md:px-12 lg:px-20 overflow-hidden" style={{ background: "#ecebe6" }}>
      {/* top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(to right, transparent, rgba(0,218,242,0.5), rgba(10,108,255,0.5), transparent)" }} />
      {/* soft brand glow */}
      <div className="absolute -top-24 right-10 w-80 h-80 rounded-full blur-3xl pointer-events-none" style={{ background: "rgba(10,108,255,0.12)" }} />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* CTA */}
        <div className="text-center pb-16 mb-16 border-b border-[#001842]/10">
          <h3 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to build something?
          </h3>
          <Link href="/contact">
            <button
              className="px-8 py-3.5 rounded-lg font-semibold text-base text-white transition-transform duration-200 hover:-translate-y-0.5"
              style={{ background: "#0a6cff" }}
            >
              Start a project
            </button>
          </Link>
        </div>

        {/* Top Section */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/images/logo.svg"
                alt="Fonio Labs Logo"
                width={32}
                height={32}
                className="w-8 h-8 object-contain"
              />
              <h3 className="text-2xl font-bold">Fonio Labs</h3>
            </div>
            <p className="text-[#001842]/65 mb-6 leading-relaxed">
              Nigerian software company and applied research studio. Custom software, payments and AI for Nigerian organisations.
            </p>
            <div className="flex gap-3">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-lg flex items-center justify-center transition-colors duration-300"
                  style={{ background: "rgba(0,24,66,0.07)" }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "#0a6cff"; e.currentTarget.style.color = "#fff"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(0,24,66,0.07)"; e.currentTarget.style.color = ""; }}
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Products Column */}
          <div>
            <h4 className="font-bold text-lg mb-4">Products</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://skoolbox.xyz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#001842]/65 hover:text-[#0a6cff] transition-colors"
                >
                  SkoolBox
                </a>
              </li>
              <li>
                <Link href="/portfolio" className="text-[#001842]/65 hover:text-[#0a6cff] transition-colors">
                  BlueBase
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-[#001842]/65 hover:text-[#0a6cff] transition-colors">
                  SchoolLedgr
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="font-bold text-lg mb-4">Company</h4>
            <ul className="space-y-3">
              {[
                { href: "/about", label: "About" },
                { href: "/team", label: "Team" },
                { href: "/blog", label: "Blog" },
                { href: "/careers", label: "Careers" },
              ].map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-[#001842]/65 hover:text-[#0a6cff] transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Column */}
          <div>
            <h4 className="font-bold text-lg mb-4">Resources</h4>
            <ul className="space-y-3">
              {[
                { href: "/products", label: "Products" },
                { href: "/portfolio", label: "Portfolio" },
                { href: "/blog", label: "Blog" },
                { href: "/contact", label: "Contact" },
                { href: "/privacy", label: "Privacy Policy" },
              ].map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-[#001842]/65 hover:text-[#0a6cff] transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-[#001842]/10">

          <p className="text-sm text-[#001842]/55 text-center">
            &copy; {new Date().getFullYear()} Fonio Labs. All rights reserved.
          </p>

          <p className="text-sm text-[#001842]/55 font-mono">
            Built with passion
          </p>
        </div>
      </div>

      {/* Oversized wordmark bleeding off the bottom edge */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1000 135"
        className="block w-full mt-12 pointer-events-none select-none"
      >
        <text
          x="500"
          y="150"
          textAnchor="middle"
          textLength="990"
          lengthAdjust="spacingAndGlyphs"
          fill="rgba(17,17,17,0.055)"
          style={{ fontFamily: "var(--font-space-grotesk), sans-serif", fontWeight: 300, fontSize: 188 }}
        >
          FONIO LABS
        </text>
      </svg>
    </footer>
  );
};

export default Footer;
