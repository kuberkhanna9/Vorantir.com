import React from "react";
import { useNavigate } from "react-router-dom";
import { useSEO } from "../../shared/hooks/useSEO.js";

const SOCIALS = [
  {
    id: "linkedin",
    name: "LinkedIn",
    description: "Follow Vorantir on LinkedIn for product updates, industry research, GEO insights, and company announcements.",
    handle: "@vorantir",
    cta: "Follow on LinkedIn",
    href: "https://www.linkedin.com/company/vorantir",
    color: "#0A66C2",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
  {
    id: "x",
    name: "X (Twitter)",
    description: "Join Vorantir on X for real-time AI search insights, GEO updates, and conversations about the future of brand discovery.",
    handle: "@vorantir",
    cta: "Follow on X",
    href: "https://x.com/vorantir",
    color: "#000000",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.745l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
  {
    id: "instagram",
    name: "Instagram",
    description: "Follow Vorantir on Instagram for visual storytelling on AI visibility, brand intelligence, and the evolution of digital strategy.",
    handle: "@vorantir",
    cta: "Follow on Instagram",
    href: "https://www.instagram.com/vorantir",
    color: "#E1306C",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
      </svg>
    ),
  },
  {
    id: "facebook",
    name: "Facebook",
    description: "Connect with the Vorantir community on Facebook. Stay informed on AI visibility trends, product launches, and enterprise intelligence news.",
    handle: "Vorantir",
    cta: "Follow on Facebook",
    href: "https://www.facebook.com/vorantir",
    color: "#1877F2",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
      </svg>
    ),
  },
  {
    id: "github",
    name: "GitHub",
    description: "Explore Vorantir's open projects, GEO research tools, and developer resources on GitHub.",
    handle: "@vorantir",
    cta: "Explore on GitHub",
    href: "https://github.com/vorantir",
    color: "#181717",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
      </svg>
    ),
  },
  {
    id: "youtube",
    name: "YouTube",
    description: "Watch Vorantir's research videos, product walkthroughs, and in-depth explainers on Generative Engine Optimization and AI discoverability.",
    handle: "@vorantir",
    cta: "Watch on YouTube",
    href: "https://www.youtube.com/@vorantir",
    color: "#FF0000",
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M23.495 6.205a3.007 3.007 0 00-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 00.527 6.205a31.247 31.247 0 00-.522 5.805 31.247 31.247 0 00.522 5.783 3.007 3.007 0 002.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 002.088-2.088 31.247 31.247 0 00.5-5.783 31.247 31.247 0 00-.5-5.805zM9.609 15.601V8.408l6.264 3.602z"/>
      </svg>
    ),
  },
  {
    id: "email",
    name: "Email",
    description: "Reach Vorantir directly for enterprise inquiries, partnership opportunities, press, and general questions.",
    handle: "hello@vorantir.com",
    cta: "Send an email",
    href: "mailto:hello@vorantir.com",
    color: "#11110f",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
        <polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
  },
  {
    id: "website",
    name: "Website",
    description: "Visit vorantir.com to explore the full suite of AI visibility tools, read research, and start your enterprise GEO journey.",
    handle: "vorantir.com",
    cta: "Visit Website",
    href: "https://vorantir.com",
    color: "#11110f",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="12" cy="12" r="10"/>
        <line x1="2" y1="12" x2="22" y2="12"/>
        <path d="M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20"/>
      </svg>
    ),
  },
];

export default function SocialsPage() {
  const navigate = useNavigate();

  useSEO({
    title: "Vorantir Socials — Connect With Us Across Every Platform",
    description: "Follow Vorantir on LinkedIn, X, Instagram, GitHub, YouTube, and more. Stay updated on AI visibility, GEO research, and the future of brand discovery in the age of AI.",
    canonical: "https://vorantir.com/socials",
    keywords: "Vorantir social media, Vorantir LinkedIn, Vorantir Twitter, Vorantir GitHub, AI visibility community, GEO updates",
    schema: {
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      "name": "Vorantir Social Profiles",
      "url": "https://vorantir.com/socials",
      "description": "All official Vorantir social media profiles and communication channels",
      "about": { "@id": "https://vorantir.com/#organization" }
    }
  });

  return (
    <main className="min-h-screen bg-[#f3efe8]">
      {/* Hero */}
      <section className="pt-36 sm:pt-48 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full bg-black/5 px-4 py-2 text-[12px] uppercase tracking-[0.2em] text-black/50 mb-8 sm:mb-10">
          <div className="w-1.5 h-1.5 rounded-full bg-black/40" />
          Official Channels
        </div>

        <h1 className="font-serif text-[40px] sm:text-[60px] lg:text-[80px] leading-[1.05] tracking-[-0.04em] max-w-3xl mb-6 sm:mb-8">
          Find Vorantir<br />
          <span className="italic text-black/45">everywhere.</span>
        </h1>

        <p className="text-[16px] sm:text-[19px] leading-[1.75] text-black/60 max-w-2xl mb-4">
          Vorantir publishes research, product updates, and AI visibility insights across every major platform.
          Follow us to stay ahead of the curve on Generative Engine Optimization, LLM brand monitoring, and the evolving AI search landscape.
        </p>

        {/* Why Follow Vorantir */}
        <div className="mt-12 sm:mt-16 grid sm:grid-cols-3 gap-6 max-w-3xl">
          {[
            { stat: "Weekly", label: "GEO research & insights published" },
            { stat: "8+", label: "Platforms actively maintained" },
            { stat: "2026", label: "Year founded — independent research" },
          ].map((item) => (
            <div key={item.label} className="rounded-2xl bg-white/60 border border-black/5 p-5">
              <div className="font-serif text-[28px] tracking-[-0.03em] mb-1">{item.stat}</div>
              <div className="text-[13px] text-black/50 leading-[1.5]">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Social Cards Grid */}
      <section className="px-4 sm:px-6 lg:px-10 pb-24 sm:pb-36">
        <div className="max-w-7xl mx-auto">
          <div className="text-[12px] uppercase tracking-[0.22em] text-black/35 mb-8 sm:mb-10 border-t border-black/8 pt-8">
            All Platforms
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
            {SOCIALS.map((social) => (
              <a
                key={social.id}
                id={`social-${social.id}`}
                href={social.href}
                target={social.href.startsWith("mailto") ? undefined : "_blank"}
                rel={social.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                aria-label={`Vorantir on ${social.name}`}
                className="group relative rounded-[24px] bg-white border border-black/5 p-6 sm:p-7 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_60px_rgba(0,0,0,0.10)] transition-all duration-500 hover:-translate-y-1 flex flex-col gap-4 no-underline"
              >
                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                  style={{ background: `${social.color}15`, color: social.color }}
                >
                  {social.icon}
                </div>

                {/* Platform Name */}
                <div>
                  <h2 className="font-medium text-[15px] text-[#11110f] tracking-[-0.01em] mb-0.5">
                    {social.name}
                  </h2>
                  <div className="text-[12px] text-black/40 font-mono">{social.handle}</div>
                </div>

                {/* Description */}
                <p className="text-[13px] sm:text-[14px] leading-[1.65] text-black/60 flex-1">
                  {social.description}
                </p>

                {/* CTA */}
                <div
                  className="inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.14em] transition-all duration-300"
                  style={{ color: social.color === "#11110f" ? "#11110f" : social.color }}
                >
                  {social.cta}
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    <path d="M2.5 6h7M6.5 3l3 3-3 3" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>

                {/* Hover accent line */}
                <div
                  className="absolute bottom-0 left-6 right-6 h-[2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: social.color }}
                />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#11110f] text-[#f7f3ec] py-20 sm:py-28 px-4 sm:px-6 lg:px-10 mt-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-[12px] uppercase tracking-[0.22em] text-white/35 mb-6">
            Stay Connected
          </div>
          <h2 className="font-serif text-[32px] sm:text-[52px] leading-[1.1] tracking-[-0.04em] mb-6">
            Never miss an AI visibility update.
          </h2>
          <p className="text-[16px] sm:text-[18px] text-white/60 leading-[1.75] max-w-xl mx-auto mb-10">
            Follow Vorantir across platforms to receive the latest GEO research, platform intelligence updates, and enterprise AI visibility insights.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => { window.scrollTo({ top: 0, behavior: "instant" }); navigate("/contact"); }}
              className="rounded-full bg-white text-black px-8 py-4 text-[14px] font-medium hover:opacity-90 transition-opacity shadow-[0_20px_50px_rgba(255,255,255,0.1)]"
            >
              Book a Demo
            </button>
            <button
              onClick={() => { window.scrollTo({ top: 0, behavior: "instant" }); navigate("/blog"); }}
              className="rounded-full border border-white/20 text-white/70 px-8 py-4 text-[14px] hover:border-white/40 hover:text-white transition-all"
            >
              Read the Blog
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
