import { useEffect } from "react";

/**
 * useSEO — Universal SEO hook for Vorantir pages.
 *
 * Dynamically updates all <head> meta tags, canonical URL, Open Graph,
 * Twitter Cards, and injects a JSON-LD schema script.
 *
 * @param {Object} options
 * @param {string} options.title          - Page title (full string, e.g. "Vorantir Blog")
 * @param {string} options.description   - Meta description (150–160 chars)
 * @param {string} options.canonical     - Full canonical URL
 * @param {string} [options.keywords]    - Comma-separated keywords
 * @param {string} [options.ogImage]     - Absolute URL to OG image
 * @param {string} [options.ogType]      - OG type (default: "website")
 * @param {Object} [options.schema]      - JSON-LD schema object (or array of objects)
 * @param {string} [options.robots]      - Robots meta (default: "index, follow")
 * @param {string} [options.author]      - Content author
 */
export function useSEO({
  title,
  description,
  canonical,
  keywords,
  ogImage = "https://vorantir.com/og-image.png",
  ogType = "website",
  schema,
  robots = "index, follow, max-image-preview:large, max-snippet:-1",
  author = "Vorantir",
} = {}) {
  useEffect(() => {
    // ── Title ──────────────────────────────────────────
    if (title) document.title = title;

    // ── Helper: upsert a <meta> tag ───────────────────
    const setMeta = (selector, content) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement("meta");
        if (selector.includes("property=")) {
          el.setAttribute("property", selector.match(/property="([^"]+)"/)[1]);
        } else if (selector.includes("name=")) {
          el.setAttribute("name", selector.match(/name="([^"]+)"/)[1]);
        }
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    // ── Helper: upsert a <link> tag ───────────────────
    const setLink = (rel, href) => {
      let el = document.querySelector(`link[rel="${rel}"]`);
      if (!el) {
        el = document.createElement("link");
        el.setAttribute("rel", rel);
        document.head.appendChild(el);
      }
      el.setAttribute("href", href);
    };

    // ── Primary Meta ──────────────────────────────────
    if (description) {
      setMeta('meta[name="description"]', description);
    }
    if (keywords) {
      setMeta('meta[name="keywords"]', keywords);
    }
    if (robots) {
      setMeta('meta[name="robots"]', robots);
    }
    if (author) {
      setMeta('meta[name="author"]', author);
    }

    // ── Canonical ─────────────────────────────────────
    if (canonical) {
      setLink("canonical", canonical);
      setMeta('meta[property="og:url"]', canonical);
      setMeta('meta[name="twitter:url"]', canonical);
    }

    // ── Open Graph ───────────────────────────────────
    if (title) {
      setMeta('meta[property="og:title"]', title);
      setMeta('meta[name="twitter:title"]', title);
    }
    if (description) {
      setMeta('meta[property="og:description"]', description);
      setMeta('meta[name="twitter:description"]', description);
    }
    if (ogType) {
      setMeta('meta[property="og:type"]', ogType);
    }
    if (ogImage) {
      setMeta('meta[property="og:image"]', ogImage);
      setMeta('meta[name="twitter:image"]', ogImage);
    }

    // ── JSON-LD Schema ────────────────────────────────
    if (schema) {
      const schemas = Array.isArray(schema) ? schema : [schema];

      // Remove previously injected page-level schemas
      document.querySelectorAll('script[data-vorantir-schema]').forEach(el => el.remove());

      schemas.forEach((s) => {
        const script = document.createElement("script");
        script.type = "application/ld+json";
        script.setAttribute("data-vorantir-schema", "true");
        script.textContent = JSON.stringify(s);
        document.head.appendChild(script);
      });
    }

    // ── Cleanup: remove injected schemas on unmount ──
    return () => {
      document.querySelectorAll('script[data-vorantir-schema]').forEach(el => el.remove());
    };
  }, [title, description, canonical, keywords, ogImage, ogType, robots, author, schema]);
}
