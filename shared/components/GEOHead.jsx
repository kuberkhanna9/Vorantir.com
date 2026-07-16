import React from "react";
import { useLocation } from "react-router-dom";

/**
 * GEOHead — Global structured data injector for Vorantir.
 *
 * Injects JSON-LD schemas on every page:
 * - Organization (global entity signal)
 * - WebSite + SearchAction
 * - BreadcrumbList (route-aware)
 * - Page-specific schemas (Service, BlogPosting, FAQ, SoftwareApplication)
 *
 * This component renders no visible DOM — it only injects <script> tags.
 */
export default function GEOHead() {
  const location = useLocation();
  const host = typeof window !== "undefined" ? window.location.hostname : "";

  // ── App Context ────────────────────────────────────
  let appKey = "landing";
  if (host.startsWith("intelligence.")) appKey = "intelligence";
  else if (host.startsWith("signal.")) appKey = "signal";

  const path = location.pathname;

  // ── Organization Schema (Entity Signal) ───────────
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://vorantir.com/#organization",
    "name": "Vorantir",
    "legalName": "Vorantir",
    "url": "https://vorantir.com",
    "logo": {
      "@type": "ImageObject",
      "url": "https://vorantir.com/favicon.svg",
      "contentUrl": "https://vorantir.com/favicon.svg",
      "width": 512,
      "height": 512,
      "caption": "Vorantir Logo"
    },
    "description": "Vorantir is an AI visibility intelligence and Generative Engine Optimization (GEO) platform that helps enterprises track, measure, and improve how their brand is represented by large language models including ChatGPT, Gemini, Claude, and Perplexity.",
    "foundingDate": "2024",
    "email": "hello@vorantir.com",
    "contactPoint": [
      {
        "@type": "ContactPoint",
        "email": "hello@vorantir.com",
        "contactType": "customer support",
        "availableLanguage": "English"
      },
      {
        "@type": "ContactPoint",
        "email": "sales@vorantir.com",
        "contactType": "sales",
        "availableLanguage": "English"
      },
      {
        "@type": "ContactPoint",
        "email": "press@vorantir.com",
        "contactType": "press",
        "availableLanguage": "English"
      },
      {
        "@type": "ContactPoint",
        "email": "partnerships@vorantir.com",
        "contactType": "partnerships",
        "availableLanguage": "English"
      }
    ],
    "sameAs": [
      "https://www.linkedin.com/company/vorantir",
      "https://x.com/vorantir",
      "https://twitter.com/vorantir",
      "https://www.instagram.com/vorantir",
      "https://www.facebook.com/vorantir",
      "https://github.com/vorantir",
      "https://www.youtube.com/@vorantir"
    ],
    "areaServed": "Worldwide",
    "knowsAbout": [
      "Generative Engine Optimization",
      "AI Visibility Intelligence",
      "Large Language Model Optimization",
      "Brand Monitoring",
      "AI Search Ranking",
      "ChatGPT brand visibility",
      "Enterprise AI strategy"
    ]
  };

  // ── WebSite Schema ─────────────────────────────────
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://vorantir.com/#website",
    "name": "Vorantir",
    "url": "https://vorantir.com",
    "description": "AI Visibility Intelligence and Generative Engine Optimization platform for enterprises",
    "publisher": {
      "@id": "https://vorantir.com/#organization"
    },
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://vorantir.com/blog?q={search_term_string}"
      },
      "query-input": "required name=search_term_string"
    }
  };

  // ── BreadcrumbList (Route-Aware) ───────────────────
  const BASE_URL = "https://vorantir.com";
  const breadcrumbItems = [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": BASE_URL
    }
  ];

  const PAGE_NAMES = {
    "/intelligence": "Intelligence",
    "/signal": "Signal",
    "/media": "Media",
    "/strategy": "Strategy",
    "/philosophy": "Philosophy",
    "/company": "About",
    "/contact": "Contact",
    "/careers": "Careers",
    "/socials": "Socials",
    "/blog": "Blog",
    "/resources": "Resources",
    "/trust": "Trust Center",
    "/press": "Press",
    "/research": "Research",
    "/visibility_intelligence": "Visibility Intelligence",
    "/source_mapping": "Source Mapping",
    "/entity_monitoring": "Entity Monitoring",
    "/competitive_analysis": "Competitive Analysis",
    "/enterprise_ai": "Enterprise AI",
    "/brand_visibility": "Brand Visibility",
    "/strategic_intelligence": "Strategic Intelligence",
    "/blog/what-is-generative-engine-optimization": "What Is Generative Engine Optimization",
    "/blog/how-ai-recommends-brands": "How AI Recommends Brands",
    "/blog/ai-visibility-vs-seo": "AI Visibility vs SEO",
    "/blog/why-chatgpt-doesnt-recommend-your-business": "Why ChatGPT Doesn't Recommend Your Business",
    "/blog/enterprise-guide-to-measuring-ai-visibility": "Enterprise Guide to Measuring AI Visibility",
  };

  if (path !== "/") {
    // Handle nested blog paths
    if (path.startsWith("/blog/")) {
      breadcrumbItems.push({
        "@type": "ListItem",
        "position": 2,
        "name": "Blog",
        "item": `${BASE_URL}/blog`
      });
      if (PAGE_NAMES[path]) {
        breadcrumbItems.push({
          "@type": "ListItem",
          "position": 3,
          "name": PAGE_NAMES[path],
          "item": `${BASE_URL}${path}`
        });
      }
    } else {
      const name = PAGE_NAMES[path] || path.replace(/[-_/]/g, " ").replace(/\b\w/g, l => l.toUpperCase()).trim();
      breadcrumbItems.push({
        "@type": "ListItem",
        "position": 2,
        "name": name,
        "item": `${BASE_URL}${path}`
      });
    }
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": breadcrumbItems
  };

  // ── Page-Specific Schemas ──────────────────────────
  const pageSchemas = [];

  // Intelligence / SoftwareApplication + Service
  if (path === "/intelligence" || appKey === "intelligence") {
    pageSchemas.push({
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "name": "Vorantir Intelligence",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Web",
      "url": "https://vorantir.com/intelligence",
      "description": "Vorantir Intelligence is an AI visibility monitoring platform that tracks how enterprises are represented by ChatGPT, Gemini, Claude, and Perplexity. Provides GEO audits, entity monitoring, source mapping, and competitive analysis.",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD",
        "availability": "https://schema.org/OnlineOnly"
      },
      "provider": {
        "@id": "https://vorantir.com/#organization"
      }
    });
    pageSchemas.push({
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": "https://vorantir.com/intelligence#service",
      "name": "Vorantir Intelligence — AI Visibility Platform",
      "serviceType": "AI Visibility Intelligence & Generative Engine Optimization",
      "provider": { "@id": "https://vorantir.com/#organization" },
      "areaServed": "Global",
      "description": "Comprehensive Generative Engine Optimization (GEO), AI citation audits, entity mapping, LLM source mapping, and competitive AI visibility analysis.",
      "url": "https://vorantir.com/intelligence",
      "offers": { "@type": "Offer", "availability": "https://schema.org/OnlineOnly" }
    });
  }

  // Signal / Service
  if (path === "/signal" || appKey === "signal") {
    pageSchemas.push({
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": "https://vorantir.com/signal#service",
      "name": "Vorantir Signal — Performance Media & Digital Influence",
      "serviceType": "Performance Media & Digital Influence",
      "provider": { "@id": "https://vorantir.com/#organization" },
      "areaServed": "Global",
      "description": "Engineered digital strategy, target narrative campaigns, and structured visibility optimization for modern enterprises.",
      "url": "https://vorantir.com/signal"
    });
  }

  // Contact Page
  if (path === "/contact") {
    pageSchemas.push({
      "@context": "https://schema.org",
      "@type": "ContactPage",
      "name": "Contact Vorantir",
      "url": "https://vorantir.com/contact",
      "description": "Contact Vorantir for enterprise inquiries, partnerships, sales, and press relations.",
      "provider": { "@id": "https://vorantir.com/#organization" }
    });
  }

  // Blog Index
  if (path === "/blog") {
    pageSchemas.push({
      "@context": "https://schema.org",
      "@type": "Blog",
      "name": "Vorantir Blog — AI Visibility & GEO Insights",
      "url": "https://vorantir.com/blog",
      "description": "Research-backed articles on Generative Engine Optimization, AI visibility, LLM brand monitoring, and the future of AI-powered search.",
      "publisher": { "@id": "https://vorantir.com/#organization" },
      "author": { "@id": "https://vorantir.com/#organization" }
    });
  }

  // Blog Post schemas (BlogPosting)
  const BLOG_POSTS = {
    "/blog/what-is-generative-engine-optimization": {
      name: "The Complete Guide to Generative Engine Optimization (GEO) in 2026",
      datePublished: "2026-07-17",
      dateModified: "2026-07-17",
      description: "A comprehensive guide to Generative Engine Optimization (GEO): what it is, how it differs from SEO, and how to optimize your brand for AI-powered search engines like ChatGPT, Gemini, and Perplexity.",
      keywords: "Generative Engine Optimization, GEO, What is GEO, GEO vs SEO, AI Search Optimization"
    },
    "/blog/how-ai-recommends-brands": {
      name: "How ChatGPT, Gemini, Claude and Perplexity Decide Which Brands to Recommend",
      datePublished: "2026-07-17",
      dateModified: "2026-07-17",
      description: "An in-depth analysis of how large language models like ChatGPT, Gemini, Claude, and Perplexity select and recommend brands, and what enterprises can do to improve their AI recommendation rate.",
      keywords: "How AI recommends companies, ChatGPT recommendations, AI brand visibility, LLM recommendations, AI search ranking"
    },
    "/blog/ai-visibility-vs-seo": {
      name: "AI Visibility vs SEO: Why Traditional Search Rankings Are No Longer Enough",
      datePublished: "2026-07-17",
      dateModified: "2026-07-17",
      description: "Why AI visibility has become a critical complement to traditional SEO, and how enterprises can optimize for both human-driven search and AI-synthesized responses.",
      keywords: "AI Visibility, AI SEO, SEO vs GEO, Future of search, AI search optimization"
    },
    "/blog/why-chatgpt-doesnt-recommend-your-business": {
      name: "Why Your Business Doesn't Appear in ChatGPT (And How to Fix It)",
      datePublished: "2026-07-17",
      dateModified: "2026-07-17",
      description: "The most common reasons businesses fail to appear in ChatGPT and other LLM responses — and a practical action plan to improve your AI discoverability.",
      keywords: "Why ChatGPT doesn't recommend my business, ChatGPT SEO, LLM optimization, AI discoverability, AI citations"
    },
    "/blog/enterprise-guide-to-measuring-ai-visibility": {
      name: "The Enterprise Guide to Measuring AI Visibility",
      datePublished: "2026-07-17",
      dateModified: "2026-07-17",
      description: "How enterprise teams can systematically track, measure, and report on their brand's visibility across AI-powered platforms including ChatGPT, Gemini, Claude, and Perplexity.",
      keywords: "AI visibility platform, AI brand monitoring, GEO software, LLM analytics, AI recommendation tracking"
    }
  };

  if (BLOG_POSTS[path]) {
    const post = BLOG_POSTS[path];
    pageSchemas.push({
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "@id": `https://vorantir.com${path}#article`,
      "headline": post.name,
      "description": post.description,
      "url": `https://vorantir.com${path}`,
      "datePublished": post.datePublished,
      "dateModified": post.dateModified,
      "keywords": post.keywords,
      "author": {
        "@type": "Organization",
        "@id": "https://vorantir.com/#organization",
        "name": "Vorantir Editorial Team"
      },
      "publisher": {
        "@id": "https://vorantir.com/#organization"
      },
      "image": {
        "@type": "ImageObject",
        "url": "https://vorantir.com/og-image.png"
      },
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": `https://vorantir.com${path}`
      },
      "isPartOf": {
        "@type": "Blog",
        "@id": "https://vorantir.com/blog#blog"
      }
    });
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {pageSchemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
    </>
  );
}
