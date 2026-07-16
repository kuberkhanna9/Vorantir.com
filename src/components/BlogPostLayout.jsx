import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

/**
 * BlogPostLayout — Shared layout for all Vorantir blog posts.
 *
 * Props:
 * - meta: { title, subtitle, description, date, readTime, author, slug, category, keywords, ogImage }
 * - toc: [{ id, label, level }]  — table of contents items
 * - relatedPosts: [{ title, slug, excerpt, readTime, category }]
 * - children: article body content
 */
export default function BlogPostLayout({ meta, toc = [], relatedPosts = [], children }) {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState(toc[0]?.id || "");
  const [readProgress, setReadProgress] = useState(0);
  const articleRef = useRef(null);

  // ── Reading Progress ────────────────────────────────
  useEffect(() => {
    const handleScroll = () => {
      if (!articleRef.current) return;
      const el = articleRef.current;
      const top = el.getBoundingClientRect().top;
      const height = el.offsetHeight;
      const windowHeight = window.innerHeight;
      const scrolled = Math.max(0, -top);
      const total = height - windowHeight;
      setReadProgress(total > 0 ? Math.min(100, (scrolled / total) * 100) : 0);

      // Highlight active ToC item
      const headings = el.querySelectorAll("h2[id], h3[id]");
      let current = toc[0]?.id || "";
      headings.forEach((h) => {
        if (h.getBoundingClientRect().top < 120) current = h.id;
      });
      setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [toc]);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const canonical = `https://vorantir.com/blog/${meta.slug}`;
  const publishedDate = new Date(meta.date).toLocaleDateString("en-US", {
    year: "numeric", month: "long", day: "numeric"
  });

  return (
    <main className="min-h-screen bg-[#f3efe8]">
      {/* Reading progress bar */}
      <div
        className="fixed top-0 left-0 h-[2px] bg-black z-[60] transition-all duration-100"
        style={{ width: `${readProgress}%` }}
        role="progressbar"
        aria-label="Reading progress"
        aria-valuenow={Math.round(readProgress)}
      />

      {/* Hero */}
      <section className="pt-36 sm:pt-44 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-10">
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[12px] text-black/40 mb-8 uppercase tracking-[0.15em]">
            <span
              onClick={() => { window.scrollTo({ top: 0, behavior: "instant" }); navigate("/"); }}
              className="hover:text-black cursor-pointer transition-colors"
            >
              Home
            </span>
            <span>/</span>
            <span
              onClick={() => { window.scrollTo({ top: 0, behavior: "instant" }); navigate("/blog"); }}
              className="hover:text-black cursor-pointer transition-colors"
            >
              Blog
            </span>
            <span>/</span>
            <span className="text-black/60 truncate max-w-[200px]">{meta.title}</span>
          </nav>

          {/* Category Tag */}
          <div className="inline-flex items-center gap-2 rounded-full bg-black/5 px-4 py-1.5 text-[11px] uppercase tracking-[0.2em] text-black/50 mb-6">
            {meta.category || "Research"}
          </div>

          {/* Title */}
          <h1 className="font-serif text-[32px] sm:text-[48px] lg:text-[60px] leading-[1.1] tracking-[-0.04em] mb-6 max-w-3xl">
            {meta.title}
          </h1>

          {/* Subtitle */}
          {meta.subtitle && (
            <p className="text-[17px] sm:text-[20px] leading-[1.7] text-black/60 max-w-2xl mb-8">
              {meta.subtitle}
            </p>
          )}

          {/* Meta row */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-[13px] text-black/45 border-t border-black/8 pt-6">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-black/10 flex items-center justify-center text-[10px] font-semibold text-black/60">V</div>
              <span>{meta.author || "Vorantir Editorial Team"}</span>
            </div>
            <span>·</span>
            <time dateTime={meta.date}>{publishedDate}</time>
            <span>·</span>
            <span>{meta.readTime || "8 min read"}</span>
            {meta.category && (
              <>
                <span>·</span>
                <span className="text-black/50">{meta.category}</span>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Content Area */}
      <section className="px-4 sm:px-6 lg:px-10 pb-24 sm:pb-36">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 xl:gap-16">

          {/* Table of Contents — Sidebar */}
          {toc.length > 0 && (
            <aside className="hidden lg:block lg:col-span-3 relative" aria-label="Table of contents">
              <div className="sticky top-28">
                <div className="text-[11px] uppercase tracking-[0.22em] text-black/35 mb-4">
                  On this page
                </div>
                <nav>
                  <ul className="space-y-1">
                    {toc.map((item) => (
                      <li key={item.id}>
                        <button
                          onClick={() => scrollToSection(item.id)}
                          className={`text-left w-full text-[13px] leading-[1.6] py-1 transition-all duration-200 hover:text-black ${item.level === 3 ? "pl-3 text-black/40" : "text-black/55"
                            } ${activeSection === item.id ? "text-black font-medium" : ""}`}
                        >
                          {item.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </nav>

                {/* CTA in sidebar */}
                <div className="mt-8 p-5 rounded-2xl bg-black text-white">
                  <div className="text-[12px] uppercase tracking-[0.15em] text-white/50 mb-2">Platform</div>
                  <p className="text-[13px] text-white/80 mb-4 leading-[1.6]">
                    Track your brand's AI visibility across ChatGPT, Gemini & Claude.
                  </p>
                  <button
                    onClick={() => { window.scrollTo({ top: 0, behavior: "instant" }); navigate("/intelligence"); }}
                    className="text-[12px] uppercase tracking-[0.14em] font-medium text-white hover:text-white/70 transition-colors flex items-center gap-1.5"
                  >
                    See Vorantir Intelligence
                    <span>→</span>
                  </button>
                </div>
              </div>
            </aside>
          )}

          {/* Article Body */}
          <article
            ref={articleRef}
            className={`${toc.length > 0 ? "lg:col-span-9" : "lg:col-span-9 lg:col-start-2"} max-w-none`}
          >
            <div className="prose-vorantir">
              {children}
            </div>

            {/* Internal CTA */}
            <div className="mt-16 p-8 sm:p-10 rounded-[28px] bg-[#11110f] text-white">
              <div className="text-[12px] uppercase tracking-[0.18em] text-white/40 mb-3">
                Vorantir Intelligence
              </div>
              <h3 className="font-serif text-[26px] sm:text-[32px] tracking-[-0.03em] mb-4 leading-[1.2]">
                Is your brand visible to AI?
              </h3>
              <p className="text-[15px] text-white/65 mb-6 leading-[1.7] max-w-lg">
                Vorantir Intelligence tracks how ChatGPT, Gemini, Claude, and Perplexity represent your brand in real-time. Audit, monitor, and optimize your AI presence.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => { window.scrollTo({ top: 0, behavior: "instant" }); navigate("/contact"); }}
                  className="rounded-full bg-white text-black px-7 py-3 text-[13px] font-medium hover:opacity-90 transition-opacity"
                >
                  Book a Demo
                </button>
                <button
                  onClick={() => { window.scrollTo({ top: 0, behavior: "instant" }); navigate("/intelligence"); }}
                  className="rounded-full border border-white/20 text-white/70 px-7 py-3 text-[13px] hover:border-white/40 hover:text-white transition-all"
                >
                  Explore Intelligence
                </button>
              </div>
            </div>
          </article>
        </div>

        {/* Related Articles */}
        {relatedPosts.length > 0 && (
          <div className="max-w-7xl mx-auto mt-20 sm:mt-28">
            <div className="text-[12px] uppercase tracking-[0.22em] text-black/35 mb-8 border-t border-black/8 pt-8">
              Related Articles
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedPosts.map((post) => (
                <article
                  key={post.slug}
                  onClick={() => { window.scrollTo({ top: 0, behavior: "instant" }); navigate(`/blog/${post.slug}`); }}
                  className="group rounded-[20px] bg-white border border-black/5 p-6 hover:shadow-[0_15px_40px_rgba(0,0,0,0.08)] transition-all duration-500 cursor-pointer hover:-translate-y-0.5"
                >
                  <div className="text-[11px] uppercase tracking-[0.18em] text-black/35 mb-3">{post.category || "Research"}</div>
                  <h3 className="font-serif text-[18px] sm:text-[20px] leading-[1.3] tracking-[-0.02em] mb-3 group-hover:text-black/70 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-[13px] text-black/55 leading-[1.6] mb-4 line-clamp-2">{post.excerpt}</p>
                  <div className="text-[12px] text-black/35">{post.readTime}</div>
                </article>
              ))}
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
