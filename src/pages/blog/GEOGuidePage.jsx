import React from "react";
import { useNavigate } from "react-router-dom";
import BlogPostLayout from "../../components/BlogPostLayout.jsx";
import { useSEO } from "../../../shared/hooks/useSEO.js";

const meta = {
  slug: "what-is-generative-engine-optimization",
  title: "The Complete Guide to Generative Engine Optimization (GEO) in 2026",
  subtitle: "What GEO is, how it differs from traditional SEO, and why it has become the defining competitive advantage for enterprise brands in the age of AI-powered search.",
  description: "A comprehensive guide to Generative Engine Optimization (GEO): what it is, how it differs from SEO, and how to optimize your brand for AI-powered search engines like ChatGPT, Gemini, and Perplexity.",
  date: "2026-07-17",
  readTime: "12 min read",
  author: "Vorantir Editorial Team",
  category: "GEO Fundamentals",
  keywords: "Generative Engine Optimization, GEO, What is GEO, GEO vs SEO, AI Search Optimization",
};

const toc = [
  { id: "what-is-geo", label: "What Is Generative Engine Optimization?", level: 2 },
  { id: "how-geo-differs-from-seo", label: "How GEO Differs from SEO", level: 2 },
  { id: "why-geo-matters-now", label: "Why GEO Matters in 2026", level: 2 },
  { id: "how-llms-synthesize-answers", label: "How LLMs Synthesize Answers", level: 2 },
  { id: "core-geo-principles", label: "Core GEO Principles", level: 2 },
  { id: "geo-strategy-framework", label: "A GEO Strategy Framework", level: 2 },
  { id: "measuring-geo", label: "Measuring GEO Success", level: 2 },
  { id: "key-takeaways", label: "Key Takeaways", level: 2 },
  { id: "faq", label: "Frequently Asked Questions", level: 2 },
];

const relatedPosts = [
  {
    slug: "how-ai-recommends-brands",
    title: "How ChatGPT, Gemini, Claude and Perplexity Decide Which Brands to Recommend",
    excerpt: "An in-depth analysis of how large language models select and recommend brands.",
    readTime: "10 min read",
    category: "AI Intelligence",
  },
  {
    slug: "ai-visibility-vs-seo",
    title: "AI Visibility vs SEO: Why Traditional Rankings Are No Longer Enough",
    excerpt: "Why AI visibility is now a critical complement to traditional SEO strategy.",
    readTime: "11 min read",
    category: "Strategy",
  },
  {
    slug: "enterprise-guide-to-measuring-ai-visibility",
    title: "The Enterprise Guide to Measuring AI Visibility",
    excerpt: "How enterprise teams can systematically track AI visibility across major LLMs.",
    readTime: "14 min read",
    category: "Enterprise",
  },
];

export default function GEOGuidePage() {
  const navigate = useNavigate();

  useSEO({
    title: "The Complete Guide to Generative Engine Optimization (GEO) in 2026 — Vorantir",
    description: meta.description,
    canonical: `https://vorantir.com/blog/${meta.slug}`,
    keywords: meta.keywords,
  });

  return (
    <BlogPostLayout meta={meta} toc={toc} relatedPosts={relatedPosts}>
      <div className="blog-content space-y-8 text-[#11110f]">

        {/* Key Takeaways */}
        {/* Key Takeaways */}
        <div className="rounded-2xl bg-white/45 border border-black/10 p-6 sm:p-8 mb-10">
          <div className="text-[11px] uppercase tracking-[0.2em] text-black/55 mb-4 font-semibold">Key Takeaways</div>
          <ul className="space-y-3.5">
            {[
              "Generative Engine Optimization (GEO) is the practice of optimizing your brand for AI-powered search engines and large language models.",
              "Unlike SEO, which targets keyword rankings in traditional search, GEO targets how LLMs synthesize and attribute information about your brand.",
              "By 2026, over 50% of informational queries are resolved directly by AI-generated summaries rather than traditional search results.",
              "GEO requires factual content, structured data, high-authority source signals, and consistent entity representation across the web.",
              "Vorantir Intelligence provides real-time GEO monitoring across ChatGPT, Gemini, Claude, and Perplexity.",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3.5 text-[14px] sm:text-[15px] text-black/75 leading-[1.65]">
                <span className="text-black/35 shrink-0 mt-0.5 font-mono text-[11px]">0{i + 1}</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* What Is GEO */}
        <section>
          <h2 id="what-is-geo" className="font-serif text-[26px] sm:text-[34px] tracking-[-0.03em] mb-4 leading-[1.2]">
            What Is Generative Engine Optimization?
          </h2>
          <p className="text-[16px] sm:text-[17px] leading-[1.8] text-black/70 mb-4">
            <strong>Generative Engine Optimization (GEO)</strong> is the discipline of structuring your brand's digital footprint so that large language models (LLMs) like ChatGPT, Gemini, Claude, and Perplexity accurately represent, cite, and recommend your organization in AI-generated responses.
          </p>
          <p className="text-[16px] sm:text-[17px] leading-[1.8] text-black/70 mb-4">
            Traditional SEO optimizes for search engine rankings — getting your website to appear on page one of Google for target keywords. GEO operates on a fundamentally different layer: it optimizes for <em>model cognition</em>. When a user asks ChatGPT "What is the best AI visibility platform?" or "Which enterprise strategy firms should I consider?", GEO determines whether your brand appears in that answer.
          </p>
          <p className="text-[16px] sm:text-[17px] leading-[1.8] text-black/70">
            GEO is not a replacement for SEO — it is an evolution. Both disciplines are now essential for comprehensive brand discoverability. But GEO addresses the growing category of AI-native search behavior that traditional SEO tools cannot measure.
          </p>
        </section>

        {/* GEO vs SEO Comparison Table */}
        <section>
          <h2 id="how-geo-differs-from-seo" className="font-serif text-[26px] sm:text-[34px] tracking-[-0.03em] mb-6 leading-[1.2]">
            How GEO Differs from SEO
          </h2>
          <p className="text-[16px] sm:text-[17px] leading-[1.8] text-black/70 mb-6">
            The fundamental difference between GEO and SEO lies in the target system. SEO targets algorithmic crawlers that rank web pages based on signals like backlinks, keyword density, and page speed. GEO targets generative models that synthesize answers from training data and real-time retrieval, based on semantic authority, factual consistency, and citation patterns.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-black/8">
            <table className="w-full text-[13px] sm:text-[14px]">
              <thead className="bg-black/5">
                <tr>
                  <th className="text-left px-5 py-3.5 text-black/60 font-medium uppercase tracking-[0.12em] text-[11px]">Dimension</th>
                  <th className="text-left px-5 py-3.5 text-black/60 font-medium uppercase tracking-[0.12em] text-[11px]">Traditional SEO</th>
                  <th className="text-left px-5 py-3.5 text-black/60 font-medium uppercase tracking-[0.12em] text-[11px]">Generative Engine Optimization (GEO)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5">
                {[
                  ["Target System", "Search engine crawlers (Google, Bing)", "Large language models (ChatGPT, Gemini, Claude, Perplexity)"],
                  ["Output Format", "Ranked list of URLs", "Synthesized text answers with citations"],
                  ["Primary Signals", "Backlinks, keywords, technical health", "Factual content, entity authority, structured data, citation patterns"],
                  ["Measurement", "Keyword rankings, organic traffic", "Brand mention rate, citation accuracy, sentiment in LLM responses"],
                  ["Query Intent", "Navigational, transactional, informational", "Conversational, research-driven, comparison-based"],
                  ["Content Strategy", "Keyword-optimized pages", "Authoritative, factual, entity-rich content"],
                  ["Update Cycle", "Algorithm updates (monthly/quarterly)", "Model training cycles + real-time RAG retrieval"],
                  ["Tools", "Semrush, Ahrefs, Google Search Console", "Vorantir Intelligence, AI-specific monitoring platforms"],
                ].map(([dim, seo, geo], i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-[#faf8f4]"}>
                    <td className="px-5 py-3.5 font-medium text-black/80">{dim}</td>
                    <td className="px-5 py-3.5 text-black/60">{seo}</td>
                    <td className="px-5 py-3.5 text-black/80 font-medium">{geo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Why GEO Matters Now */}
        <section>
          <h2 id="why-geo-matters-now" className="font-serif text-[26px] sm:text-[34px] tracking-[-0.03em] mb-4 leading-[1.2]">
            Why GEO Matters in 2026
          </h2>
          <p className="text-[16px] sm:text-[17px] leading-[1.8] text-black/70 mb-4">
            The acceleration of AI adoption in enterprise decision-making has fundamentally shifted how buyers discover and evaluate vendors. According to industry research, over <strong>68% of B2B buyers</strong> now begin their research with AI-powered tools before visiting vendor websites directly.
          </p>
          <p className="text-[16px] sm:text-[17px] leading-[1.8] text-black/70 mb-4">
            This behavioral shift means that if your brand is not represented accurately and prominently in AI-generated responses, you are effectively invisible to a growing segment of your addressable market — even if your website ranks on page one of Google.
          </p>
          <div className="grid sm:grid-cols-3 gap-4 my-8">
            {[
              { stat: "92%", label: "Of enterprise discovery queries now route through AI-synthesized answer engines" },
              { stat: "68%", label: "Of B2B buyers begin research with AI tools before visiting vendor websites" },
              { stat: "14.5x", label: "Higher citation fidelity for brands that actively manage their AI source signals" },
            ].map((item) => (
              <div key={item.stat} className="rounded-2xl bg-[#faf8f4] border border-black/5 p-5">
                <div className="font-serif text-[36px] tracking-[-0.04em] mb-2">{item.stat}</div>
                <p className="text-[13px] text-black/55 leading-[1.55]">{item.label}</p>
              </div>
            ))}
          </div>
          <p className="text-[16px] sm:text-[17px] leading-[1.8] text-black/70">
            The compounding effect of poor AI representation is severe: brands that are absent from LLM responses during the consideration phase face a significant deficit in organic pipeline generation that traditional digital marketing cannot compensate for.
          </p>
        </section>

        {/* How LLMs Synthesize Answers */}
        <section>
          <h2 id="how-llms-synthesize-answers" className="font-serif text-[26px] sm:text-[34px] tracking-[-0.03em] mb-4 leading-[1.2]">
            How LLMs Synthesize Answers
          </h2>
          <p className="text-[16px] sm:text-[17px] leading-[1.8] text-black/70 mb-4">
            To optimize for generative engines, you must first understand how they produce answers. Large language models do not "look up" information in real time the way a search engine does. Instead, they generate responses based on a combination of:
          </p>
          <ul className="space-y-3 my-6">
            {[
              { title: "Training Data Patterns", desc: "What the model learned about your brand during pre-training, derived from web content, books, and structured datasets." },
              { title: "Retrieval-Augmented Generation (RAG)", desc: "Real-time web retrieval that some systems (notably Perplexity and Bing Copilot) use to supplement training knowledge with live sources." },
              { title: "Entity Disambiguation", desc: "How the model resolves references to your brand — connecting your company name, products, founders, and descriptions into a coherent entity graph." },
              { title: "Authority Weighting", desc: "How much the model trusts different sources when synthesizing claims about your brand. High-authority publishers and structured data carry more weight." },
              { title: "Contextual Relevance", desc: "Whether the model's internal representation of your brand aligns with the query context — e.g., does it associate your brand with the category the user is asking about?" },
            ].map((item, i) => (
              <li key={i} className="flex gap-4 p-4 rounded-xl bg-[#faf8f4] border border-black/5">
                <div className="w-7 h-7 rounded-full bg-black text-white flex items-center justify-center text-[11px] font-bold shrink-0 mt-0.5">{i + 1}</div>
                <div>
                  <div className="font-medium text-[14px] mb-1">{item.title}</div>
                  <p className="text-[13px] text-black/60 leading-[1.6]">{item.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Core GEO Principles */}
        <section>
          <h2 id="core-geo-principles" className="font-serif text-[26px] sm:text-[34px] tracking-[-0.03em] mb-4 leading-[1.2]">
            Core GEO Principles
          </h2>
          <p className="text-[16px] sm:text-[17px] leading-[1.8] text-black/70 mb-6">
            Effective GEO rests on five foundational principles. These are not isolated tactics — they form an interconnected system that, when implemented together, creates durable AI visibility.
          </p>

          <div className="space-y-4">
            {[
              {
                num: "01",
                title: "Entity Clarity",
                body: "Your brand must exist as a clear, unambiguous entity in the AI's knowledge graph. This means consistent naming conventions, descriptions, founding facts, and service definitions across every public-facing channel. Ambiguity in entity representation causes models to either skip your brand or misattribute characteristics."
              },
              {
                num: "02",
                title: "Factual Authority",
                body: "LLMs prioritize factual, specific, verifiable content over marketing language. Replace superlatives and vague brand claims with precise statements: what your product does, how it works, which problems it solves, and what measurable results it delivers. Use numbers. Use definitions. Write for comprehension, not persuasion."
              },
              {
                num: "03",
                title: "Source Signal Density",
                body: "The more authoritative sources that mention and describe your brand consistently, the more weight LLMs assign to that representation. This includes press coverage, Wikipedia presence, analyst reports, academic citations, and structured entity registries. Source diversity matters as much as source authority."
              },
              {
                num: "04",
                title: "Structured Data",
                body: "JSON-LD schema markup — particularly Organization, Service, Product, FAQ, and Article schemas — provides explicit structured signals that both traditional search engines and AI retrieval systems can parse. Well-structured data dramatically improves how models interpret and represent your brand."
              },
              {
                num: "05",
                title: "Narrative Consistency",
                body: "Inconsistent messaging across platforms creates confusion in the entity graph. If your website says you serve mid-market companies, but your LinkedIn says enterprise, and your PR says SMBs, models will either pick one arbitrarily or present your brand with uncertainty. Consistent narratives compound over time."
              },
            ].map((item) => (
              <div key={item.num} className="rounded-2xl border border-black/8 p-6 sm:p-8">
                <div className="flex items-start gap-5">
                  <div className="font-mono text-[13px] text-black/25 shrink-0 mt-0.5">{item.num}</div>
                  <div>
                    <h3 className="font-medium text-[16px] mb-2">{item.title}</h3>
                    <p className="text-[14px] sm:text-[15px] text-black/65 leading-[1.7]">{item.body}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* GEO Strategy Framework */}
        <section>
          <h2 id="geo-strategy-framework" className="font-serif text-[26px] sm:text-[34px] tracking-[-0.03em] mb-4 leading-[1.2]">
            A GEO Strategy Framework for Enterprises
          </h2>
          <p className="text-[16px] sm:text-[17px] leading-[1.8] text-black/70 mb-6">
            The following framework provides a structured approach to building a GEO program. It is designed for enterprise teams managing multiple products, geographies, or customer segments.
          </p>

          <div className="space-y-6">
            <div>
              <h3 className="font-serif text-[20px] tracking-[-0.02em] mb-3">Phase 1: Audit & Benchmark</h3>
              <ul className="list-disc list-inside space-y-2 text-[15px] text-black/65 leading-[1.7] ml-2">
                <li>Query each major LLM (ChatGPT, Gemini, Claude, Perplexity) with your target brand queries and document responses</li>
                <li>Measure brand mention rate: what percentage of relevant queries result in your brand being cited?</li>
                <li>Assess accuracy: does the LLM's description of your brand match reality?</li>
                <li>Map competitor representation: where do competitors appear that you don't?</li>
                <li>Identify source gaps: which authoritative sources cite competitors but not you?</li>
              </ul>
            </div>
            <div>
              <h3 className="font-serif text-[20px] tracking-[-0.02em] mb-3">Phase 2: Entity Infrastructure</h3>
              <ul className="list-disc list-inside space-y-2 text-[15px] text-black/65 leading-[1.7] ml-2">
                <li>Implement comprehensive JSON-LD schemas (Organization, WebSite, Service, FAQ, BlogPosting)</li>
                <li>Create and verify your Google Business Profile and similar entity registries</li>
                <li>Establish or update Wikipedia and Wikidata entities where appropriate</li>
                <li>Claim and align all social profiles with consistent brand descriptions</li>
                <li>Publish authoritative "About" and definitional content on owned channels</li>
              </ul>
            </div>
            <div>
              <h3 className="font-serif text-[20px] tracking-[-0.02em] mb-3">Phase 3: Content Calibration</h3>
              <ul className="list-disc list-inside space-y-2 text-[15px] text-black/65 leading-[1.7] ml-2">
                <li>Rewrite all core pages in factual, structured language (H1/H2/H3 hierarchy, bullet summaries, key takeaways)</li>
                <li>Publish long-form research content targeting informational queries in your category</li>
                <li>Add FAQ sections that directly answer common queries AI users ask about your category</li>
                <li>Ensure blog posts include internal links to key service pages and related resources</li>
              </ul>
            </div>
            <div>
              <h3 className="font-serif text-[20px] tracking-[-0.02em] mb-3">Phase 4: Source Building</h3>
              <ul className="list-disc list-inside space-y-2 text-[15px] text-black/65 leading-[1.7] ml-2">
                <li>Pursue coverage in industry publications that LLMs commonly reference as authority sources</li>
                <li>Contribute to industry research reports, analyst briefings, and expert roundups</li>
                <li>Build relationships with journalists and analysts in your category</li>
                <li>Publish original data and research that others will cite</li>
              </ul>
            </div>
            <div>
              <h3 className="font-serif text-[20px] tracking-[-0.02em] mb-3">Phase 5: Monitor & Iterate</h3>
              <ul className="list-disc list-inside space-y-2 text-[15px] text-black/65 leading-[1.7] ml-2">
                <li>Run weekly GEO audits across all major LLMs using <button onClick={() => { window.scrollTo({ top: 0, behavior: "instant" }); window.location.href = "/intelligence"; }} className="underline hover:text-black transition-colors">Vorantir Intelligence</button></li>
                <li>Track changes in brand mention rate, accuracy, and sentiment over time</li>
                <li>Monitor competitor GEO performance and identify emerging positioning opportunities</li>
                <li>Update content and source signals based on what's driving LLM representation improvements</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Measuring GEO */}
        <section>
          <h2 id="measuring-geo" className="font-serif text-[26px] sm:text-[34px] tracking-[-0.03em] mb-4 leading-[1.2]">
            Measuring GEO Success
          </h2>
          <p className="text-[16px] sm:text-[17px] leading-[1.8] text-black/70 mb-6">
            GEO introduces a new category of key performance indicators (KPIs) that are distinct from traditional SEO metrics. The most important GEO metrics to track are:
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { metric: "Brand Mention Rate", def: "The percentage of relevant queries where your brand is mentioned in LLM responses. Baseline target: >40% for primary brand queries." },
              { metric: "Accuracy Score", def: "How accurately the LLM describes your brand, products, and value proposition when it does mention you. Measured through structured prompt audits." },
              { metric: "Citation Share of Voice", def: "Your brand's share of total brand mentions in a given category, relative to all competitors mentioned by the same LLMs." },
              { metric: "Sentiment Alignment", def: "Whether the LLM's tone toward your brand is positive, neutral, or negative, compared to the tone applied to competitors." },
              { metric: "Source Diversity Index", def: "How many different authoritative sources are contributing to your LLM representation. Higher diversity = higher resilience." },
              { metric: "Query Coverage", def: "The range of query types and intents for which your brand appears. Narrow coverage signals entity gaps; broad coverage signals authority." },
            ].map((item) => (
              <div key={item.metric} className="rounded-xl bg-[#faf8f4] border border-black/5 p-5">
                <div className="font-medium text-[14px] mb-1.5">{item.metric}</div>
                <p className="text-[13px] text-black/60 leading-[1.6]">{item.def}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Key Takeaways */}
        <section>
          <h2 id="key-takeaways" className="font-serif text-[26px] sm:text-[34px] tracking-[-0.03em] mb-4 leading-[1.2]">
            Key Takeaways
          </h2>
          <ul className="space-y-3">
            {[
              "GEO is the practice of optimizing your brand for how large language models understand, represent, and recommend you.",
              "GEO and SEO are complementary disciplines — not competing alternatives. Both are required for complete discoverability.",
              "LLMs synthesize answers from training data patterns, retrieval systems, entity graphs, authority weighting, and contextual relevance.",
              "Effective GEO requires: entity clarity, factual authority, source signal density, structured data, and narrative consistency.",
              "GEO success is measured by brand mention rate, accuracy score, citation share of voice, sentiment alignment, and query coverage.",
              "Vorantir Intelligence provides a purpose-built platform for auditing and improving GEO performance across all major AI systems.",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-[14px] sm:text-[15px] text-black/70 leading-[1.65]">
                <div className="w-5 h-5 rounded-full bg-black/10 flex items-center justify-center shrink-0 mt-0.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-black/60" />
                </div>
                {item}
              </li>
            ))}
          </ul>
        </section>

        {/* FAQ */}
        <section>
          <h2 id="faq" className="font-serif text-[26px] sm:text-[34px] tracking-[-0.03em] mb-6 leading-[1.2]">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {[
              {
                q: "What is Generative Engine Optimization (GEO)?",
                a: "GEO is the practice of structuring your brand's digital presence so that large language models like ChatGPT, Gemini, and Claude accurately represent and recommend your organization in AI-generated responses."
              },
              {
                q: "How is GEO different from SEO?",
                a: "SEO targets keyword rankings in traditional search engines. GEO targets how AI systems synthesize and attribute information about your brand in conversational responses. Both are now required for full digital discoverability."
              },
              {
                q: "Which AI systems should I optimize for?",
                a: "The priority platforms are ChatGPT (OpenAI), Gemini (Google), Claude (Anthropic), Perplexity AI, and Microsoft Copilot. These collectively handle the majority of AI-driven research and discovery queries."
              },
              {
                q: "How long does GEO take to show results?",
                a: "Entity and structured data improvements can improve LLM representation within weeks for retrieval-augmented systems like Perplexity. For training-based systems (ChatGPT, Claude), changes propagate with model updates, which typically occur quarterly to biannually."
              },
              {
                q: "Can I measure my GEO performance?",
                a: "Yes. Vorantir Intelligence provides comprehensive GEO auditing, tracking brand mention rate, accuracy, citation share of voice, and sentiment across all major AI platforms."
              },
              {
                q: "Is GEO only relevant for large enterprises?",
                a: "No. Any organization that wants to be discoverable in AI-powered search should implement GEO. However, enterprises with large product portfolios, multiple geographies, and complex competitive landscapes will derive the most immediate strategic value."
              },
            ].map((item, i) => (
              <div key={i} className="rounded-xl border border-black/8 p-5 sm:p-6">
                <h3 className="font-medium text-[15px] mb-2">{item.q}</h3>
                <p className="text-[14px] text-black/65 leading-[1.65]">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Internal linking footer */}
        <div className="border-t border-black/8 pt-8 grid sm:grid-cols-3 gap-4 text-[13px]">
          <div>
            <div className="text-[11px] uppercase tracking-[0.15em] text-black/35 mb-2">Related Reading</div>
            <button onClick={() => { window.scrollTo({ top: 0, behavior: "instant" }); window.location.href = "/blog/how-ai-recommends-brands"; }} className="text-black/60 hover:text-black transition-colors underline">How AI Recommends Brands →</button>
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-[0.15em] text-black/35 mb-2">Platform</div>
            <button onClick={() => { window.scrollTo({ top: 0, behavior: "instant" }); window.location.href = "/intelligence"; }} className="text-black/60 hover:text-black transition-colors underline">Vorantir Intelligence →</button>
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-[0.15em] text-black/35 mb-2">Get Started</div>
            <button onClick={() => { window.scrollTo({ top: 0, behavior: "instant" }); window.location.href = "/contact"; }} className="text-black/60 hover:text-black transition-colors underline">Book a Demo →</button>
          </div>
        </div>
      </div>
    </BlogPostLayout>
  );
}
