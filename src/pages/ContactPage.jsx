import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import PageWrapper from "../components/shared/PageWrapper.jsx";
import { useSEO } from "../../shared/hooks/useSEO.js";

const CONTACT_CARDS = [
  {
    id: "general",
    title: "General Inquiries",
    email: "hello@vorantir.com",
    desc: "Questions about Vorantir, our services, or anything else.",
    icon: "✦",
  },
  {
    id: "sales",
    title: "Sales & Enterprise",
    email: "sales@vorantir.com",
    desc: "Enterprise pricing, custom plans, and volume licensing.",
    icon: "◈",
  },
  {
    id: "partnerships",
    title: "Partnerships",
    email: "partnerships@vorantir.com",
    desc: "Strategic partnerships, co-marketing, and integrations.",
    icon: "◇",
  },
  {
    id: "press",
    title: "Press & Media",
    email: "press@vorantir.com",
    desc: "Media relations, press inquiries, and interview requests.",
    icon: "◉",
  },
];

const SOCIAL_LINKS = [
  { name: "LinkedIn", href: "https://www.linkedin.com/company/vorantir", handle: "@vorantir" },
  { name: "X (Twitter)", href: "https://x.com/vorantir", handle: "@vorantir" },
  { name: "GitHub", href: "https://github.com/vorantir", handle: "@vorantir" },
];

export default function ContactPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", org: "", email: "", type: "enterprise", msg: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [honeypot, setHoneypot] = useState("");

  useSEO({
    title: "Contact Vorantir — Book a Demo or Start a Conversation",
    description: "Get in touch with the Vorantir team for enterprise inquiries, partnerships, sales, and press relations. Book a demo of the Vorantir Intelligence AI visibility platform.",
    canonical: "https://vorantir.com/contact",
    keywords: "contact Vorantir, book a demo, AI visibility demo, enterprise inquiry, Vorantir sales",
    schema: {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      "name": "Contact Vorantir",
      "url": "https://vorantir.com/contact",
      "description": "Contact Vorantir for enterprise inquiries, partnerships, sales, and press relations.",
      "provider": { "@id": "https://vorantir.com/#organization" }
    }
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (honeypot) {
      setLoading(true);
      setTimeout(() => { setLoading(false); setSubmitted(true); }, 1000);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      setError("Please enter a valid corporate email address.");
      return;
    }

    if (form.name && form.email) {
      setLoading(true);
      setTimeout(() => { setLoading(false); setSubmitted(true); }, 1200);
    }
  };

  return (
    <PageWrapper
      tag="Contact — Connect"
      title={<>Start a<br /><span className="italic text-black/50">conversation.</span></>}
      subtitle="We partner with industry leaders, premium brands, and advanced software platforms. Let us know how we can collaborate."
    >
      {/* Book a Demo CTA */}
      <div className="mb-12 sm:mb-16 p-6 sm:p-8 rounded-[24px] bg-[#11110f] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <div className="text-[11px] uppercase tracking-[0.2em] text-white/40 mb-2">Vorantir Intelligence</div>
          <h2 className="font-serif text-[22px] sm:text-[28px] tracking-[-0.03em] leading-[1.2] mb-1">
            See your brand through AI's eyes.
          </h2>
          <p className="text-[14px] text-white/60 max-w-sm">
            30-minute live demo of the AI visibility platform. No commitment required.
          </p>
        </div>
        <button
          onClick={() => document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" })}
          className="shrink-0 rounded-full bg-white text-black px-8 py-3.5 text-[13px] font-medium hover:opacity-90 transition-opacity shadow-[0_15px_40px_rgba(255,255,255,0.15)]"
        >
          Book a Demo
        </button>
      </div>

      <div className="grid lg:grid-cols-12 gap-16 border-t border-black/5 pt-16">
        {/* Contact Form */}
        <div className="lg:col-span-7" id="contact-form">
          {submitted ? (
            <div className="rounded-[28px] bg-[#faf8f4] border border-black/5 p-10 shadow-[0_15px_40px_rgba(0,0,0,0.03)]">
              <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center text-lg mb-6">✓</div>
              <h3 className="font-serif text-[28px] tracking-[-0.03em] mb-4">Inquiry Received</h3>
              <p className="text-[15px] leading-7 text-black/55 mb-6">
                Thank you for your message. A member of our team will review your inquiry and respond within two business days.
              </p>
              <button
                onClick={() => { setForm({ name: "", org: "", email: "", type: "enterprise", msg: "" }); setSubmitted(false); }}
                className="rounded-full border border-black/10 px-6 py-2.5 text-[12px] hover:bg-black hover:text-white transition-colors duration-300"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6" aria-label="Contact form">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="contact-name" className="block text-[11px] uppercase tracking-[0.2em] text-black/45 mb-2">Your Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-2xl border border-black/10 bg-white/40 px-5 py-3.5 text-[14px] text-black focus:outline-none focus:border-black transition-colors"
                    placeholder="e.g. Jean Marceau"
                  />
                </div>
                <div>
                  <label htmlFor="contact-org" className="block text-[11px] uppercase tracking-[0.2em] text-black/45 mb-2">Organization</label>
                  <input
                    id="contact-org"
                    type="text"
                    value={form.org}
                    onChange={(e) => setForm({ ...form, org: e.target.value })}
                    className="w-full rounded-2xl border border-black/10 bg-white/40 px-5 py-3.5 text-[14px] text-black focus:outline-none focus:border-black transition-colors"
                    placeholder="e.g. Marceau Holdings"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-[11px] uppercase tracking-[0.2em] text-black/45 mb-2">Corporate Email</label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-2xl border border-black/10 bg-white/40 px-5 py-3.5 text-[14px] text-black focus:outline-none focus:border-black transition-colors"
                  placeholder="e.g. j.marceau@marceau.com"
                />
              </div>

              <div>
                <label htmlFor="contact-type" className="block text-[11px] uppercase tracking-[0.2em] text-black/45 mb-2">Inquiry Focus</label>
                <select
                  id="contact-type"
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  className="w-full rounded-2xl border border-black/10 bg-white/40 px-5 py-3.5 text-[14px] text-black focus:outline-none focus:border-black transition-colors"
                >
                  <option value="demo">Book a Demo</option>
                  <option value="enterprise">Enterprise Inquiry</option>
                  <option value="partnership">Partnership</option>
                  <option value="advisory">Strategic Advisory</option>
                  <option value="media">Media Inquiry</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-[11px] uppercase tracking-[0.2em] text-black/45 mb-2">Message</label>
                <textarea
                  id="contact-message"
                  rows="4"
                  value={form.msg}
                  onChange={(e) => setForm({ ...form, msg: e.target.value })}
                  className="w-full rounded-2xl border border-black/10 bg-white/40 px-5 py-3.5 text-[14px] text-black focus:outline-none focus:border-black transition-colors"
                  placeholder="Please describe your organization and how we can help..."
                />
              </div>

              {/* Honeypot */}
              <div style={{ display: "none" }} aria-hidden="true">
                <label htmlFor="b_username">Username</label>
                <input id="b_username" type="text" name="b_username" tabIndex="-1" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} autoComplete="off" />
              </div>

              {error && <div className="text-[#a82525] text-[13px] tracking-wide mt-2">{error}</div>}

              <button
                type="submit"
                disabled={loading}
                className="rounded-full bg-black text-white px-8 py-3.5 text-[13px] shadow-[0_15px_40px_rgba(0,0,0,0.14)] hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          )}
        </div>

        {/* Contact Info Sidebar */}
        <div className="lg:col-span-5 space-y-8">
          {/* Contact Cards */}
          <div>
            <h2 className="font-serif text-[22px] tracking-[-0.02em] mb-5">Direct Channels</h2>
            <div className="space-y-3">
              {CONTACT_CARDS.map((card) => (
                <div key={card.id} className="rounded-2xl border border-black/8 p-5 flex items-start gap-4 hover:bg-[#faf8f4] transition-colors">
                  <div className="text-[18px] text-black/30 shrink-0 mt-0.5">{card.icon}</div>
                  <div>
                    <div className="font-medium text-[14px] mb-0.5">{card.title}</div>
                    <a href={`mailto:${card.email}`} className="font-mono text-[13px] text-black hover:underline block mb-1">{card.email}</a>
                    <p className="text-[12px] text-black/45">{card.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Response Times */}
          <div className="rounded-2xl bg-[#faf8f4] border border-black/5 p-6">
            <h3 className="font-serif text-[18px] tracking-[-0.02em] mb-4">Response Times</h3>
            <div className="space-y-3 text-[13px] text-black/60">
              <div className="flex justify-between">
                <span>General inquiries</span>
                <span className="font-medium text-black">1–2 business days</span>
              </div>
              <div className="flex justify-between">
                <span>Enterprise sales</span>
                <span className="font-medium text-black">Same business day</span>
              </div>
              <div className="flex justify-between">
                <span>Press & media</span>
                <span className="font-medium text-black">Within 24 hours</span>
              </div>
              <div className="flex justify-between border-t border-black/8 pt-3">
                <span>Business hours</span>
                <span className="font-medium text-black">Mon–Fri, 9am–6pm IST</span>
              </div>
            </div>
          </div>

          {/* Operating Regions */}
          <div>
            <h3 className="font-serif text-[18px] tracking-[-0.02em] mb-4">Operating Regions</h3>
            <div className="space-y-4 text-[14px] text-black/60 font-light">
              <div>
                <p className="font-medium text-black">India</p>
                <p>Product, strategy, and operational development</p>
              </div>
              <div>
                <p className="font-medium text-black">United Arab Emirates</p>
                <p>Partnerships, business development, and regional expansion</p>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="font-serif text-[18px] tracking-[-0.02em] mb-4">Follow Vorantir</h3>
            <div className="space-y-2">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-black/8 px-5 py-3 text-[13px] hover:bg-[#faf8f4] transition-colors group"
                >
                  <span className="text-black/60 group-hover:text-black transition-colors">{social.name}</span>
                  <span className="font-mono text-black/40 text-[12px] group-hover:text-black transition-colors">{social.handle} →</span>
                </a>
              ))}
              <button
                onClick={() => { window.scrollTo({ top: 0, behavior: "instant" }); navigate("/socials"); }}
                className="w-full text-left rounded-xl border border-black/8 px-5 py-3 text-[13px] text-black/40 hover:bg-[#faf8f4] hover:text-black transition-colors text-center"
              >
                View all social profiles →
              </button>
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
