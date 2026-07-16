import React from "react";
import { useNavigate } from "react-router-dom";
import BlogPostLayout from "../../components/BlogPostLayout.jsx";
import { useSEO } from "../../../shared/hooks/useSEO.js";

const meta = {
  slug: "enterprise-guide-to-measuring-ai-visibility",
  title: "The Enterprise Guide to Measuring AI Visibility",
  subtitle: "How enterprise organizations can build systematic, repeatable programs for tracking, measuring, and improving their representation across AI-powered search systems.",
  description: "How enterprise teams can systematically track, measure, and report on their brand's visibility across AI-powered platforms including ChatGPT, Gemini, Claude, and Perplexity.",
  date: "2026-07-17",
  readTime: "14 min read",
  author: "Vorantir Editorial Team",
  category: "Enterprise",
  keywords: "AI visibility platform, AI brand monitoring, GEO software, LLM analytics, AI recommendation tracking",
};

const toc = [
  { id: "why-measurement-matters", label: "Why AI Visibility Measurement Matters", level: 2 },
  { id: "core-metrics", label: "Core AI Visibility Metrics", level: 2 },
  { id: "measurement-framework", label: "The AI Visibility Measurement Framework", level: 2 },
  { id: "manual-auditing", label: "Manual Auditing: How to Start Today", level: 2 },
  { id: "automated-monitoring", label: "Automated Monitoring at Scale", level: 2 },
  { id: "reporting", label: "Building an AI Visibility Report", level: 2 },
  { id: "org-structure", label: "Who Owns AI Visibility in Your Organization?", level: 2 },
  { id: "tools", label: "Tools & Technology Stack", level: 2 },
  { id: "key-takeaways", label: "Key Takeaways", level: 2 },
  { id: "faq", label: "Frequently Asked Questions", level: 2 },
];

const relatedPosts = [
  {
    slug: "what-is-generative-engine-optimization",
    title: "The Complete Guide to Generative Engine Optimization (GEO) in 2026",
    excerpt: "Everything you need to know about GEO and optimizing for AI-powered search.",
    readTime: "12 min read",
    category: "GEO Fundamentals",
  },
  {
    slug: "ai-visibility-vs-seo",
    title: "AI Visibility vs SEO: Why Traditional Rankings Are No Longer Enough",
    excerpt: "Why AI visibility is now a critical complement to traditional SEO strategy.",
    readTime: "11 min read",
    category: "Strategy",
  },
  {
    slug: "how-ai-recommends-brands",
    title: "How ChatGPT, Gemini, Claude and Perplexity Decide Which Brands to Recommend",
    excerpt: "A technical breakdown of the factors that influence AI brand recommendations.",
    readTime: "10 min read",
    category: "AI Intelligence",
  },
];

export default function EnterpriseAIVisibilityPage() {
  const navigate = useNavigate();

  useSEO({
    title: "The Enterprise Guide to Measuring AI Visibility — Vorantir",
    description: meta.description,
    canonical: `https://vorantir.com/blog/${meta.slug}`,
    keywords: meta.keywords,
  });

  return (
    <BlogPostLayout meta={meta} toc={toc} relatedPosts={relatedPosts}>
      <div className="blog-content space-y-8 text-[#11110f]">

        {/* Key Takeaways */}
        <div className="rounded-2xl bg-white/45 border border-black/10 p-6 sm:p-8 mb-10">
          <div className="text-[11px] uppercase tracking-[0.2em] text-black/55 mb-4 font-semibold">Key Takeaways</div>
          <ul className="space-y-3.5">
            {[
              "AI visibility measurement requires a new category of KPIs that are distinct from traditional SEO metrics.",
              "The six core AI visibility metrics are: brand mention rate, accuracy score, citation share of voice, sentiment alignment, source diversity index, and query coverage.",
              "Enterprises should run weekly manual audits and continuous automated monitoring using dedicated AI visibility platforms.",
              "AI visibility reporting should be integrated into existing marketing performance dashboards alongside SEO, paid search, and brand tracking.",
              "Ownership of AI visibility typically sits across SEO, brand, and PR teams — with executive sponsorship from marketing leadership.",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3.5 text-[14px] sm:text-[15px] text-black/75 leading-[1.65]">
                <span className="text-black/35 shrink-0 mt-0.5 font-mono text-[11px]">0{i + 1}</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <section>
          <h2 id="why-measurement-matters" className="font-serif text-[26px] sm:text-[34px] tracking-[-0.03em] mb-4 leading-[1.2]">
            Why AI Visibility Measurement Matters
          </h2>
          <p className="text-[16px] sm:text-[17px] leading-[1.8] text-black/70 mb-4">
            Every major enterprise has a search ranking dashboard. Most have a social listening tool. Almost none have an AI visibility measurement program.
          </p>
          <p className="text-[16px] sm:text-[17px] leading-[1.8] text-black/70 mb-4">
            This gap is increasingly consequential. As AI-powered search becomes a primary research channel for enterprise buyers, the brands that can measure and optimize their AI presence will compound their advantage over those that cannot.
          </p>
          <p className="text-[16px] sm:text-[17px] leading-[1.8] text-black/70 mb-4">
            More critically: you cannot improve what you cannot measure. Organizations that lack AI visibility data are flying blind in one of the fastest-growing discovery channels in enterprise B2B.
          </p>
          <div className="grid sm:grid-cols-3 gap-4 my-6">
            {[
              { stat: "92%", label: "Of enterprise discovery queries route through AI-synthesized answer engines" },
              { stat: "0%", label: "Of traditional SEO tools measure AI visibility accurately" },
              { stat: "2.8x", label: "Reduction in narrative drift for brands with active AI monitoring programs" },
            ].map((item) => (
              <div key={item.stat} className="rounded-2xl bg-[#faf8f4] border border-black/5 p-5">
                <div className="font-serif text-[36px] tracking-[-0.04em] mb-2">{item.stat}</div>
                <p className="text-[13px] text-black/55 leading-[1.55]">{item.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 id="core-metrics" className="font-serif text-[26px] sm:text-[34px] tracking-[-0.03em] mb-4 leading-[1.2]">
            Core AI Visibility Metrics
          </h2>
          <p className="text-[16px] sm:text-[17px] leading-[1.8] text-black/70 mb-6">
            AI visibility introduces a new category of metrics that enterprises must track alongside traditional marketing KPIs:
          </p>
          <div className="space-y-4">
            {[
              {
                metric: "Brand Mention Rate (BMR)",
                definition: "The percentage of relevant AI queries that include your brand in the response.",
                howToMeasure: "Run a standardized set of category, use case, and comparison queries across each LLM. Track how often your brand appears in the response.",
                target: "≥40% for primary category queries; ≥20% for secondary categories",
                icon: "01"
              },
              {
                metric: "Accuracy Score",
                definition: "How accurately the AI describes your brand, products, and value proposition when it does mention you.",
                howToMeasure: "Review AI descriptions against your official positioning. Score on a 0–100 scale across dimensions: product description, target market, key differentiators, pricing tier, company stage.",
                target: "≥85% accuracy across all core attributes",
                icon: "02"
              },
              {
                metric: "Citation Share of Voice (CSOV)",
                definition: "Your brand's share of total brand mentions in a given category, relative to all competitors mentioned by the same LLMs.",
                howToMeasure: "Run queries across your target categories, record all brands mentioned, calculate your share of total mentions.",
                target: "Positive trend quarter-over-quarter; benchmark against your traditional market share",
                icon: "03"
              },
              {
                metric: "Sentiment Alignment Score",
                definition: "Whether the LLM's tone toward your brand is positive, neutral, or negative, compared to the tone applied to competitors in the same responses.",
                howToMeasure: "Analyze language used to describe your brand vs. competitors. Score sentiment on a standardized scale.",
                target: "Neutral to positive; at minimum, parity with leading competitor sentiment",
                icon: "04"
              },
              {
                metric: "Source Diversity Index (SDI)",
                definition: "The number and variety of authoritative sources contributing to your AI representation.",
                howToMeasure: "Audit AI citation sources in RAG-based platforms. Count unique high-authority domains referencing your brand.",
                target: "≥15 unique tier-1 source domains across your key categories",
                icon: "05"
              },
              {
                metric: "Query Coverage Breadth",
                definition: "The range of query types and intents for which your brand appears in AI responses.",
                howToMeasure: "Map 50–100 target queries across: category queries, use case queries, comparison queries, problem-solution queries, and named brand queries.",
                target: "Positive correlation between query intent value and mention rate",
                icon: "06"
              },
            ].map((item) => (
              <div key={item.metric} className="rounded-2xl border border-black/8 p-6 sm:p-7">
                <div className="flex items-start gap-4 mb-4">
                  <div className="font-mono text-[12px] text-black/25 shrink-0">{item.icon}</div>
                  <div>
                    <h3 className="font-medium text-[16px] mb-1.5">{item.metric}</h3>
                    <p className="text-[14px] text-black/65 leading-[1.65] mb-3"><em>{item.definition}</em></p>
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4 ml-6">
                  <div className="rounded-xl bg-[#faf8f4] p-4">
                    <div className="text-[11px] uppercase tracking-[0.12em] text-black/35 mb-1.5">How to Measure</div>
                    <p className="text-[12px] text-black/60 leading-[1.6]">{item.howToMeasure}</p>
                  </div>
                  <div className="rounded-xl bg-[#faf8f4] p-4">
                    <div className="text-[11px] uppercase tracking-[0.12em] text-black/35 mb-1.5">Target Benchmark</div>
                    <p className="text-[12px] text-black/60 leading-[1.6]">{item.target}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 id="measurement-framework" className="font-serif text-[26px] sm:text-[34px] tracking-[-0.03em] mb-4 leading-[1.2]">
            The AI Visibility Measurement Framework
          </h2>
          <p className="text-[16px] sm:text-[17px] leading-[1.8] text-black/70 mb-6">
            A robust enterprise AI visibility measurement program requires four components:
          </p>
          <div className="space-y-4">
            {[
              {
                phase: "1. Query Library",
                desc: "A curated set of 50–200 standardized prompts covering all relevant query types across your categories. These should include: brand name queries, category discovery queries, use case queries, comparison queries, and problem/solution queries.",
                note: "Refresh quarterly as AI search behavior evolves."
              },
              {
                phase: "2. Response Database",
                desc: "A structured system for storing AI responses to your query library over time. Each entry should capture: platform, query, response text, brands mentioned, your brand's position, accuracy rating, and sentiment.",
                note: "This historical data enables trend analysis and GEO impact measurement."
              },
              {
                phase: "3. Competitive Benchmarking",
                desc: "Run the same query library for your top 5 competitors. Track their Brand Mention Rate, Citation Share of Voice, and Accuracy Scores to identify where they outperform you and why.",
                note: "Competitive GEO intelligence reveals strategic opportunities unavailable through traditional competitive research."
              },
              {
                phase: "4. Platform Breakdown",
                desc: "Separate your metrics by platform (ChatGPT, Gemini, Claude, Perplexity). Because each LLM has different training data and retrieval architectures, your AI visibility can vary dramatically between platforms.",
                note: "Platform-specific reporting enables targeted GEO interventions."
              },
            ].map((item) => (
              <div key={item.phase} className="rounded-xl border border-black/8 p-5 sm:p-6">
                <h3 className="font-medium text-[15px] mb-2">{item.phase}</h3>
                <p className="text-[14px] text-black/65 leading-[1.65] mb-3">{item.desc}</p>
                <div className="text-[12px] text-black/40 italic">→ {item.note}</div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 id="manual-auditing" className="font-serif text-[26px] sm:text-[34px] tracking-[-0.03em] mb-4 leading-[1.2]">
            Manual Auditing: How to Start Today
          </h2>
          <p className="text-[16px] sm:text-[17px] leading-[1.8] text-black/70 mb-6">
            Before investing in automated monitoring tools, enterprises should conduct a baseline manual audit to establish current AI visibility benchmarks. Here is the exact process:
          </p>
          <div className="rounded-2xl bg-[#faf8f4] border border-black/8 p-6 sm:p-8">
            <h3 className="font-medium text-[15px] mb-4">Manual Audit Process (Estimated time: 3–4 hours)</h3>
            <ol className="space-y-4">
              {[
                { step: "Build your query list", detail: "Create 25 queries across 5 types: 5 brand queries ('Tell me about [company]'), 5 category queries ('Best [category] companies'), 5 use case queries ('What tool should I use for [use case]?'), 5 comparison queries ('[Company] vs competitors'), 5 problem queries ('How do I solve [problem your product addresses]?')" },
                { step: "Run queries across 4 platforms", detail: "Open ChatGPT, Gemini, Claude, and Perplexity. Run all 25 queries on each platform. Copy the full response into a spreadsheet." },
                { step: "Score each response", detail: "For each response, record: Was your brand mentioned? (Y/N), Position in list (1st, 2nd, 3rd, etc.), Accuracy of description (1–5), Sentiment (Positive/Neutral/Negative), Competitors mentioned alongside you." },
                { step: "Calculate baseline metrics", detail: "Compute Brand Mention Rate (mentions / total queries), Citation Share of Voice (your mentions / all brand mentions), and average Accuracy Score. These are your baselines." },
                { step: "Schedule repeat audits", detail: "Repeat this process monthly. Track changes in metrics over time to measure GEO program impact." },
              ].map((item, i) => (
                <li key={i} className="flex gap-4">
                  <div className="w-7 h-7 rounded-full bg-black text-white flex items-center justify-center text-[12px] font-bold shrink-0 mt-0.5">{i + 1}</div>
                  <div>
                    <div className="font-medium text-[14px] mb-1">{item.step}</div>
                    <p className="text-[13px] text-black/60 leading-[1.6]">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section>
          <h2 id="automated-monitoring" className="font-serif text-[26px] sm:text-[34px] tracking-[-0.03em] mb-4 leading-[1.2]">
            Automated Monitoring at Scale
          </h2>
          <p className="text-[16px] sm:text-[17px] leading-[1.8] text-black/70 mb-4">
            Manual auditing is a necessary starting point, but it cannot scale to the hundreds of queries, multiple platforms, and competitive benchmarks that enterprise programs require. This is where purpose-built AI visibility platforms become essential.
          </p>
          <p className="text-[16px] sm:text-[17px] leading-[1.8] text-black/70 mb-4">
            <button onClick={() => { window.scrollTo({ top: 0, behavior: "instant" }); window.location.href = "/intelligence"; }} className="underline hover:text-black transition-colors font-medium">Vorantir Intelligence</button> is designed specifically for this use case. It provides:
          </p>
          <ul className="space-y-3 mb-6">
            {[
              "Continuous monitoring of brand visibility across ChatGPT, Gemini, Claude, and Perplexity",
              "Automated Brand Mention Rate, Citation Share of Voice, and Accuracy Score tracking",
              "Competitive benchmarking against up to 20 competitor brands",
              "Source attribution analysis showing which external sources are driving your AI representation",
              "Alert notifications when AI representation changes materially (e.g., sudden drop in mention rate)",
              "Trend reports showing AI visibility changes over time, correlated with GEO actions taken",
              "Executive dashboards combining AI visibility KPIs with traditional SEO and brand metrics",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-[14px] text-black/65 leading-[1.65]">
                <div className="w-1.5 h-1.5 rounded-full bg-black/40 shrink-0 mt-2" />
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 id="reporting" className="font-serif text-[26px] sm:text-[34px] tracking-[-0.03em] mb-4 leading-[1.2]">
            Building an AI Visibility Report
          </h2>
          <p className="text-[16px] sm:text-[17px] leading-[1.8] text-black/70 mb-4">
            An effective AI visibility report for enterprise stakeholders should include:
          </p>
          <div className="overflow-x-auto rounded-2xl border border-black/8">
            <table className="w-full text-[13px]">
              <thead className="bg-black/5">
                <tr>
                  <th className="text-left px-5 py-3.5 text-black/60 font-medium uppercase tracking-[0.1em] text-[11px]">Report Section</th>
                  <th className="text-left px-5 py-3.5 text-black/60 font-medium uppercase tracking-[0.1em] text-[11px]">Content</th>
                  <th className="text-left px-5 py-3.5 text-black/60 font-medium uppercase tracking-[0.1em] text-[11px]">Frequency</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5">
                {[
                  ["Executive Summary", "Top 3 KPI changes, key wins, critical gaps, recommended actions", "Monthly"],
                  ["Brand Mention Rate Dashboard", "BMR by platform, by query type, over time", "Weekly"],
                  ["Competitive Position", "Citation share of voice vs top 5 competitors", "Monthly"],
                  ["Accuracy Audit", "Detailed review of how each platform describes your brand", "Quarterly"],
                  ["Source Attribution", "Which external sources are driving your AI representation", "Monthly"],
                  ["Opportunity Gap Analysis", "Queries where competitors appear but you don't", "Monthly"],
                  ["GEO Action Impact Report", "Correlation between GEO actions taken and metric changes", "Quarterly"],
                ].map(([section, content, freq], i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-[#faf8f4]"}>
                    <td className="px-5 py-3.5 font-medium text-black/80">{section}</td>
                    <td className="px-5 py-3.5 text-black/60">{content}</td>
                    <td className="px-5 py-3.5 text-black/55">{freq}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 id="org-structure" className="font-serif text-[26px] sm:text-[34px] tracking-[-0.03em] mb-4 leading-[1.2]">
            Who Owns AI Visibility in Your Organization?
          </h2>
          <p className="text-[16px] sm:text-[17px] leading-[1.8] text-black/70 mb-6">
            AI visibility sits at the intersection of SEO, brand, PR, and content strategy. Establishing clear ownership is essential for program effectiveness:
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { role: "SEO Team", responsibility: "Technical GEO implementation, structured data, content optimization, monitoring tool management" },
              { role: "Brand / PR Team", responsibility: "Source authority building, media relations, entity consistency across external channels" },
              { role: "Content Team", responsibility: "GEO-optimized content creation, FAQ development, long-form research publication" },
              { role: "Executive Sponsor (CMO/VP Marketing)", responsibility: "AI visibility KPI accountability, budget allocation, cross-team coordination" },
            ].map((item) => (
              <div key={item.role} className="rounded-xl bg-[#faf8f4] border border-black/5 p-5">
                <h3 className="font-medium text-[14px] mb-2">{item.role}</h3>
                <p className="text-[13px] text-black/60 leading-[1.6]">{item.responsibility}</p>
              </div>
            ))}
          </div>
          <p className="text-[16px] sm:text-[17px] leading-[1.8] text-black/70 mt-6">
            For most enterprises, the SEO team is the natural home for AI visibility monitoring, given their existing expertise in technical measurement and search behavior analysis.
          </p>
        </section>

        <section>
          <h2 id="tools" className="font-serif text-[26px] sm:text-[34px] tracking-[-0.03em] mb-4 leading-[1.2]">
            Tools & Technology Stack
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { category: "AI Visibility Monitoring", tools: ["Vorantir Intelligence (primary AI visibility platform)", "Manual LLM auditing (ChatGPT, Gemini, Claude, Perplexity)"] },
              { category: "Structured Data", tools: ["Google's Rich Results Test", "Schema.org Validator", "Screaming Frog SEO Spider"] },
              { category: "Traditional SEO (Complementary)", tools: ["Google Search Console", "Semrush or Ahrefs", "Google Analytics 4"] },
              { category: "Reporting & Analytics", tools: ["Looker Studio (dashboard)", "Excel / Google Sheets (audit tracking)", "Notion or Confluence (documentation)"] },
            ].map((item) => (
              <div key={item.category} className="rounded-xl border border-black/8 p-5">
                <h3 className="font-medium text-[14px] mb-3">{item.category}</h3>
                <ul className="space-y-1.5">
                  {item.tools.map((tool, i) => (
                    <li key={i} className="flex items-start gap-2 text-[13px] text-black/60 leading-[1.55]">
                      <span className="text-black/25 shrink-0">•</span>
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 id="key-takeaways" className="font-serif text-[26px] sm:text-[34px] tracking-[-0.03em] mb-4 leading-[1.2]">
            Key Takeaways
          </h2>
          <ul className="space-y-3">
            {[
              "AI visibility requires its own measurement framework — traditional SEO metrics do not capture how your brand appears in AI-generated responses.",
              "The six core metrics are: Brand Mention Rate, Accuracy Score, Citation Share of Voice, Sentiment Alignment, Source Diversity Index, and Query Coverage Breadth.",
              "Start with a manual baseline audit, then invest in automated monitoring as the program scales.",
              "AI visibility reporting should be integrated into existing marketing performance dashboards and reviewed monthly at minimum.",
              "Cross-functional ownership (SEO, brand, PR, content) with executive sponsorship is the most effective organizational model for AI visibility programs.",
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

        <section>
          <h2 id="faq" className="font-serif text-[26px] sm:text-[34px] tracking-[-0.03em] mb-6 leading-[1.2]">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {[
              { q: "How much does AI visibility monitoring cost?", a: "Manual auditing can be done at no cost with existing tools. Automated monitoring platforms like Vorantir Intelligence are priced based on query volume and number of monitored entities. Contact Vorantir for enterprise pricing." },
              { q: "How often should we run AI visibility audits?", a: "Weekly automated monitoring is the recommended cadence for enterprise programs. Quarterly manual deep-dive audits provide additional qualitative insight into accuracy and representation quality." },
              { q: "What is a good Brand Mention Rate to target?", a: "For primary category queries, target a BMR of ≥40%. For secondary categories, ≥20%. These are enterprise benchmarks — early-stage companies should focus on achieving any consistent mention before optimizing for rate." },
              { q: "Should we monitor AI visibility by geography?", a: "Yes, for global enterprises. AI responses can vary significantly by region, language, and the training data available for different markets. Vorantir Intelligence supports geo-segmented monitoring." },
              { q: "How do we prove ROI for AI visibility investment?", a: "Track the correlation between AI visibility improvements and pipeline metrics — specifically, whether contacts who arrive from AI-referred research convert at different rates than other channels. Vorantir can help model this attribution." },
            ].map((item, i) => (
              <div key={i} className="rounded-xl border border-black/8 p-5 sm:p-6">
                <h3 className="font-medium text-[15px] mb-2">{item.q}</h3>
                <p className="text-[14px] text-black/65 leading-[1.65]">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="border-t border-black/8 pt-8 grid sm:grid-cols-3 gap-4 text-[13px]">
          <div>
            <div className="text-[11px] uppercase tracking-[0.15em] text-black/35 mb-2">Related Reading</div>
            <button onClick={() => { window.scrollTo({ top: 0, behavior: "instant" }); window.location.href = "/blog/what-is-generative-engine-optimization"; }} className="text-black/60 hover:text-black transition-colors underline">GEO Complete Guide →</button>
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
