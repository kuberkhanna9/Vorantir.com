import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSEO } from "../../shared/hooks/useSEO.js";

const ALL_POSTS = [
  {
    slug: "what-is-generative-engine-optimization",
    title: "The Complete Guide to Generative Engine Optimization (GEO) in 2026",
    excerpt: "A comprehensive guide to GEO: what it is, how it differs from SEO, and how to optimize your brand for AI-powered search engines like ChatGPT, Gemini, and Perplexity.",
    category: "GEO Fundamentals",
    date: "2026-07-17",
    readTime: "12 min read",
    featured: true,
    tags: ["GEO", "AI Search", "SEO"],
  },
  {
    slug: "how-ai-recommends-brands",
    title: "How ChatGPT, Gemini, Claude and Perplexity Decide Which Brands to Recommend",
    excerpt: "An in-depth analysis of how large language models select and recommend brands — and what enterprises can do to improve their AI recommendation rate.",
    category: "AI Intelligence",
    date: "2026-07-17",
    readTime: "10 min read",
    featured: false,
    tags: ["LLMs", "Brand Visibility", "AI Recommendations"],
  },
  {
    slug: "ai-visibility-vs-seo",
    title: "AI Visibility vs SEO: Why Traditional Search Rankings Are No Longer Enough",
    excerpt: "Why AI visibility has become a critical complement to traditional SEO, and how enterprises can optimize for both human search and AI-synthesized responses.",
    category: "Strategy",
    date: "2026-07-17",
    readTime: "11 min read",
    featured: false,
    tags: ["AI Visibility", "SEO", "Strategy"],
  },
  {
    slug: "why-chatgpt-doesnt-recommend-your-business",
    title: "Why Your Business Doesn't Appear in ChatGPT (And How to Fix It)",
    excerpt: "The most common reasons businesses fail to appear in ChatGPT and other LLM responses — and a practical action plan to fix it.",
    category: "Practical Guide",
    date: "2026-07-17",
    readTime: "9 min read",
    featured: false,
    tags: ["ChatGPT", "LLM Optimization", "Discoverability"],
  },
  {
    slug: "enterprise-guide-to-measuring-ai-visibility",
    title: "The Enterprise Guide to Measuring AI Visibility",
    excerpt: "How enterprise teams can systematically track, measure, and report on their brand's visibility across AI-powered platforms including ChatGPT, Gemini, and Claude.",
    category: "Enterprise",
    date: "2026-07-17",
    readTime: "14 min read",
    featured: false,
    tags: ["Enterprise", "Analytics", "GEO Software"],
  },
];

const CATEGORIES = ["All", "GEO Fundamentals", "AI Intelligence", "Strategy", "Practical Guide", "Enterprise"];

export default function BlogIndexPage() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState("All");

  useSEO({
    title: "Vorantir Blog — AI Visibility, GEO & The Future of Brand Discovery",
    description: "Research-backed articles on Generative Engine Optimization (GEO), AI visibility, LLM brand monitoring, and the future of AI-powered search. Written by the Vorantir research team.",
    canonical: "https://vorantir.com/blog",
    keywords: "GEO blog, AI visibility articles, generative engine optimization research, LLM optimization, AI search insights, Vorantir blog",
    schema: {
      "@context": "https://schema.org",
      "@type": "Blog",
      "name": "Vorantir Blog",
      "url": "https://vorantir.com/blog",
      "description": "Research-backed articles on Generative Engine Optimization, AI visibility, and the future of brand discovery in the age of AI.",
      "publisher": { "@id": "https://vorantir.com/#organization" }
    }
  });

  const featuredPost = ALL_POSTS.find((p) => p.featured);
  const filteredPosts = ALL_POSTS.filter(
    (p) => !p.featured && (activeCategory === "All" || p.category === activeCategory)
  );

  const goToPost = (slug) => {
    window.scrollTo({ top: 0, behavior: "instant" });
    navigate(`/blog/${slug}`);
  };

  const formatDate = (d) =>
    new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

  return (
    <main className="min-h-screen bg-[#f3efe8]">
      {/* Hero */}
      <section className="pt-36 sm:pt-48 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full bg-black/5 px-4 py-2 text-[12px] uppercase tracking-[0.2em] text-black/50 mb-8">
          <div className="w-1.5 h-1.5 rounded-full bg-black/40" />
          Vorantir Research
        </div>

        <h1 className="font-serif text-[40px] sm:text-[60px] lg:text-[80px] leading-[1.05] tracking-[-0.04em] max-w-3xl mb-6">
          Intelligence<br />
          <span className="italic text-black/45">& Insights.</span>
        </h1>

        <p className="text-[16px] sm:text-[19px] leading-[1.75] text-black/60 max-w-2xl">
          Research-backed articles on Generative Engine Optimization, AI visibility, and the future of brand discovery in the age of artificial intelligence.
        </p>
      </section>

      {/* Featured Article */}
      {featuredPost && (
        <section className="px-4 sm:px-6 lg:px-10 pb-12 sm:pb-16">
          <div className="max-w-7xl mx-auto">
            <div className="text-[11px] uppercase tracking-[0.22em] text-black/35 mb-6 border-t border-black/8 pt-6">
              Featured Article
            </div>
            <article
              onClick={() => goToPost(featuredPost.slug)}
              className="group grid lg:grid-cols-2 gap-8 rounded-[28px] bg-white border border-black/5 p-8 sm:p-10 lg:p-12 shadow-[0_10px_40px_rgba(0,0,0,0.04)] hover:shadow-[0_25px_60px_rgba(0,0,0,0.09)] transition-all duration-500 cursor-pointer hover:-translate-y-0.5"
            >
              <div className="flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-black/5 px-3 py-1 text-[11px] uppercase tracking-[0.15em] text-black/50 mb-5">
                    {featuredPost.category}
                  </div>
                  <h2 className="font-serif text-[28px] sm:text-[36px] lg:text-[42px] leading-[1.15] tracking-[-0.03em] mb-4 group-hover:opacity-80 transition-opacity">
                    {featuredPost.title}
                  </h2>
                  <p className="text-[15px] sm:text-[16px] leading-[1.7] text-black/60 mb-6">
                    {featuredPost.excerpt}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-[13px] text-black/40">
                  <time dateTime={featuredPost.date}>{formatDate(featuredPost.date)}</time>
                  <span>·</span>
                  <span>{featuredPost.readTime}</span>
                  <span
                    className="ml-auto flex items-center gap-1.5 text-black font-medium group-hover:gap-2.5 transition-all"
                  >
                    Read Article <span className="text-[16px]">→</span>
                  </span>
                </div>
              </div>

              {/* Visual placeholder */}
              <div className="bg-[#f7f3ec] rounded-2xl flex items-center justify-center min-h-[220px] lg:min-h-auto overflow-hidden">
                <div className="text-center p-8">
                  <div className="font-serif text-[52px] sm:text-[72px] leading-none tracking-[-0.06em] text-black/10 mb-2">GEO</div>
                  <div className="text-[13px] text-black/25 uppercase tracking-[0.2em]">2026 Guide</div>
                </div>
              </div>
            </article>
          </div>
        </section>
      )}

      {/* Category Filter */}
      <section className="px-4 sm:px-6 lg:px-10 pb-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex gap-2.5 flex-wrap border-b border-black/5 pb-6">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-5 py-2 text-[11px] uppercase tracking-[0.18em] font-medium transition-all duration-300 ${activeCategory === cat
                  ? "bg-[#11110f] text-white shadow-[0_4px_12px_rgba(0,0,0,0.12)]"
                  : "bg-transparent text-[#11110f]/50 hover:text-[#11110f] hover:bg-black/5"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="px-4 sm:px-6 lg:px-10 pb-24 sm:pb-36">
        <div className="max-w-7xl mx-auto">
          {filteredPosts.length === 0 ? (
            <div className="py-20 text-center text-black/40 text-[15px] font-light">
              No articles found in this category.
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
              {filteredPosts.map((post) => (
                <article
                  key={post.slug}
                  onClick={() => goToPost(post.slug)}
                  className="group flex flex-col justify-between cursor-pointer border-b border-black/8 pb-8 transition-all duration-300 hover:opacity-85"
                >
                  <div className="flex flex-col">
                    {/* Category Tag */}
                    <div className="text-[10px] uppercase tracking-[0.2em] text-[#11110f]/40 font-semibold mb-4">
                      {post.category}
                    </div>
                    {/* Title */}
                    <h2 className="font-serif text-[22px] sm:text-[25px] leading-[1.25] tracking-[-0.03em] mb-4 text-[#11110f] group-hover:text-[#11110f]/80 transition-colors">
                      {post.title}
                    </h2>
                    {/* Description */}
                    <p className="text-[14px] text-black/60 leading-[1.7] mb-6 line-clamp-3 font-light">
                      {post.excerpt}
                    </p>
                  </div>
                  {/* Footer metadata */}
                  <div className="flex items-center justify-between text-[11px] tracking-wider text-black/40 uppercase mt-auto pt-2">
                    <div className="flex items-center gap-2">
                      <time dateTime={post.date}>{formatDate(post.date)}</time>
                      <span>·</span>
                      <span>{post.readTime}</span>
                    </div>
                    <span className="text-black/50 group-hover:translate-x-1.5 transition-transform duration-300">→</span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Newsletter / CTA */}
      <section className="bg-[#11110f] text-[#f7f3ec] py-20 sm:py-28 px-4 sm:px-6 lg:px-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-[12px] uppercase tracking-[0.22em] text-white/35 mb-6">
            Stay Informed
          </div>
          <h2 className="font-serif text-[32px] sm:text-[52px] leading-[1.1] tracking-[-0.04em] mb-6">
            AI visibility is changing.<br />
            <span className="italic text-white/50">Stay ahead of it.</span>
          </h2>
          <p className="text-[16px] sm:text-[18px] text-white/60 leading-[1.75] max-w-xl mx-auto mb-10">
            Join enterprise teams using Vorantir Intelligence to track, measure, and improve their representation across ChatGPT, Gemini, Claude, and Perplexity.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => { window.scrollTo({ top: 0, behavior: "instant" }); navigate("/intelligence"); }}
              className="rounded-full bg-white text-black px-8 py-4 text-[14px] font-medium hover:opacity-90 transition-opacity"
            >
              Explore Intelligence Platform
            </button>
            <button
              onClick={() => { window.scrollTo({ top: 0, behavior: "instant" }); navigate("/contact"); }}
              className="rounded-full border border-white/20 text-white/70 px-8 py-4 text-[14px] hover:border-white/40 hover:text-white transition-all"
            >
              Book a Demo
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
