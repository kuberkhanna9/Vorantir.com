import { useLocation, useNavigate } from "react-router-dom";
import mossyHills from "../../mossy_hills_terrain.png";
import vorantirLogo from "../assets/vorantir-logo.svg";

export default function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  let currentPage = "home";
  if (location.pathname === "/intelligence") currentPage = "intelligence";
  else if (location.pathname === "/signal") currentPage = "signal";
  else if (location.pathname === "/media") currentPage = "media";
  else if (location.pathname === "/strategy") currentPage = "strategy";
  else if (location.pathname === "/philosophy") currentPage = "philosophy";
  else if (location.pathname === "/contact") currentPage = "contact";
  else if (location.pathname.substring(1)) currentPage = location.pathname.substring(1);

  const isDarkTheme = currentPage === "signal";

  const navigateTo = (page) => {
    window.scrollTo({ top: 0, behavior: "instant" });
    if (page === "home") {
      navigate("/");
    } else {
      navigate(`/${page}`);
    }
  };

  const socialLinks = [
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/company/vorantir",
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      ),
    },
    {
      name: "X (Twitter)",
      href: "https://x.com/vorantir",
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.745l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
      ),
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/vorantir",
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
        </svg>
      ),
    },
    {
      name: "GitHub",
      href: "https://github.com/vorantir",
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
        </svg>
      ),
    },
    {
      name: "YouTube",
      href: "https://www.youtube.com/@vorantir",
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M23.495 6.205a3.007 3.007 0 00-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 00.527 6.205a31.247 31.247 0 00-.522 5.805 31.247 31.247 0 00.522 5.783 3.007 3.007 0 002.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 002.088-2.088 31.247 31.247 0 00.5-5.783 31.247 31.247 0 00-.5-5.805zM9.609 15.601V8.408l6.264 3.602z"/>
        </svg>
      ),
    },
  ];

  return (
    <footer className={`relative overflow-hidden border-t transition-all duration-700 mt-12 sm:mt-20 ${isDarkTheme ? "bg-[#070707] text-[#f7f3ec] border-white/5" : "bg-[#f3efe8] text-[#11110f] border-black/5"
      }`}>
      {/* Dark Theme Background (Signal Page) */}
      {isDarkTheme && (
        <div className="absolute inset-0 z-0 select-none pointer-events-none overflow-hidden">
          <img
            src={mossyHills}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover object-center scale-[1.03] brightness-[0.70] contrast-[1.05] saturate-[0.95]"
            loading="lazy"
          />
          <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-[#070707] to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(7,7,7,0.15)_20%,rgba(7,7,7,0.65)_100%)]" />
          <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-[#070707]/90 to-transparent" />
        </div>
      )}

      {/* Intelligence Page Background */}
      {currentPage === "intelligence" && (
        <div className="absolute inset-0 z-0 select-none pointer-events-none overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=2200&auto=format&fit=crop"
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover object-[center_bottom] scale-[1.02] brightness-[0.95] contrast-[1.08] saturate-[0.95] opacity-[0.48]"
            loading="lazy"
          />
          <div className="absolute top-0 left-0 right-0 h-28 bg-gradient-to-b from-[#f3efe8] to-transparent" />
          <div className="absolute inset-0 bg-[#f3efe8]/20" />
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#f3efe8]/45 to-transparent" />
        </div>
      )}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-10 sm:gap-14">
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <div
              onClick={() => navigateTo("home")}
              className="mb-6 sm:mb-8 cursor-pointer"
              aria-label="Vorantir — Home"
            >
              <img
                src={vorantirLogo}
                alt="Vorantir"
                className={`h-6 w-auto transition-all duration-700 ${isDarkTheme ? "brightness-0 invert" : "brightness-0"}`}
                width="100"
                height="24"
              />
            </div>
            {/* Social Icons Row */}
            <div className="flex items-center gap-3 flex-wrap">
              {socialLinks.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Vorantir on ${s.name}`}
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 ${isDarkTheme ? "bg-white/10 text-white/60 hover:bg-white/20 hover:text-white" : "bg-black/5 text-black/45 hover:bg-black/10 hover:text-black"}`}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className={`text-xs uppercase tracking-[0.25em] mb-4 sm:mb-6 ${isDarkTheme ? "text-white/40" : "text-black/40"}`}>
              Divisions
            </div>
            <div className={`space-y-3 sm:space-y-4 text-[13px] sm:text-[15px] ${isDarkTheme ? "text-white/70" : "text-black/70"}`}>
              <div onClick={() => navigateTo("intelligence")} className="hover:opacity-80 cursor-pointer transition-opacity">Intelligence</div>
              <div onClick={() => navigateTo("signal")} className="hover:opacity-80 cursor-pointer transition-opacity">Signal</div>
              <div onClick={() => navigateTo("media")} className="hover:opacity-80 cursor-pointer transition-opacity">Media</div>
              <div onClick={() => navigateTo("strategy")} className="hover:opacity-80 cursor-pointer transition-opacity">Strategy</div>
            </div>
          </div>

          <div>
            <div className={`text-xs uppercase tracking-[0.25em] mb-4 sm:mb-6 ${isDarkTheme ? "text-white/40" : "text-black/40"}`}>
              Platform
            </div>
            <div className={`space-y-3 sm:space-y-4 text-[13px] sm:text-[15px] ${isDarkTheme ? "text-white/70" : "text-black/70"}`}>
              <div onClick={() => navigateTo("visibility_intelligence")} className="hover:opacity-80 cursor-pointer transition-opacity">Visibility Intelligence</div>
              <div onClick={() => navigateTo("source_mapping")} className="hover:opacity-80 cursor-pointer transition-opacity">Source Mapping</div>
              <div onClick={() => navigateTo("entity_monitoring")} className="hover:opacity-80 cursor-pointer transition-opacity">Entity Monitoring</div>
              <div onClick={() => navigateTo("competitive_analysis")} className="hover:opacity-80 cursor-pointer transition-opacity">Competitive Analysis</div>
            </div>
          </div>

          <div>
            <div className={`text-xs uppercase tracking-[0.25em] mb-4 sm:mb-6 ${isDarkTheme ? "text-white/40" : "text-black/40"}`}>
              Solutions
            </div>
            <div className={`space-y-3 sm:space-y-4 text-[13px] sm:text-[15px] ${isDarkTheme ? "text-white/70" : "text-black/70"}`}>
              <div onClick={() => navigateTo("enterprise_ai")} className="hover:opacity-80 cursor-pointer transition-opacity">Enterprise AI</div>
              <div onClick={() => navigateTo("brand_visibility")} className="hover:opacity-80 cursor-pointer transition-opacity">Brand Visibility</div>
              <div onClick={() => navigateTo("strategic_intelligence")} className="hover:opacity-80 cursor-pointer transition-opacity">Strategic Intelligence</div>
            </div>
          </div>

          <div>
            <div className={`text-xs uppercase tracking-[0.25em] mb-4 sm:mb-6 ${isDarkTheme ? "text-white/40" : "text-black/40"}`}>
              Company
            </div>
            <div className={`space-y-3 sm:space-y-4 text-[13px] sm:text-[15px] ${isDarkTheme ? "text-white/70" : "text-black/70"}`}>
              <div onClick={() => navigateTo("philosophy")} className="hover:opacity-80 cursor-pointer transition-opacity">Philosophy</div>
              <div onClick={() => navigateTo("company")} className="hover:opacity-80 cursor-pointer transition-opacity">About</div>
              <div onClick={() => navigateTo("careers")} className="hover:opacity-80 cursor-pointer transition-opacity">Careers</div>
              <div onClick={() => navigateTo("socials")} className="hover:opacity-80 cursor-pointer transition-opacity">Socials</div>
              <div onClick={() => navigateTo("contact")} className="hover:opacity-80 cursor-pointer transition-opacity">Contact</div>
            </div>
          </div>

          <div>
            <div className={`text-xs uppercase tracking-[0.25em] mb-4 sm:mb-6 ${isDarkTheme ? "text-white/40" : "text-black/40"}`}>
              Resources
            </div>
            <div className={`space-y-3 sm:space-y-4 text-[13px] sm:text-[15px] ${isDarkTheme ? "text-white/70" : "text-black/70"}`}>
              <div onClick={() => navigateTo("blog")} className="hover:opacity-80 cursor-pointer transition-opacity">Blog</div>
              <div onClick={() => navigateTo("resources")} className="hover:opacity-80 cursor-pointer transition-opacity">Documentation</div>
              <div onClick={() => navigateTo("trust")} className="hover:opacity-80 cursor-pointer transition-opacity">Trust Center</div>
              <div onClick={() => navigateTo("status")} className="hover:opacity-80 cursor-pointer transition-opacity">Status</div>
              <div onClick={() => navigateTo("press")} className="hover:opacity-80 cursor-pointer transition-opacity">Press</div>
            </div>
          </div>
        </div>

        <div className={`mt-16 sm:mt-24 pt-8 sm:pt-10 border-t flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-[13px] sm:text-[14px] ${isDarkTheme ? "border-white/10 text-white/60" : "border-black/10 text-black/60"
          }`}>
          <div>© Vorantir 2026 — AI Visibility Intelligence</div>
          <div className="flex items-center gap-6 sm:gap-8">
            <div onClick={() => navigateTo("privacy")} className="hover:opacity-80 cursor-pointer transition-opacity">Privacy Policy</div>
            <div onClick={() => navigateTo("trust")} className="hover:opacity-80 cursor-pointer transition-opacity">Security</div>
            <div onClick={() => navigateTo("terms")} className="hover:opacity-80 cursor-pointer transition-opacity">Terms</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
