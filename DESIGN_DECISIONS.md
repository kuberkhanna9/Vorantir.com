# DESIGN_DECISIONS.md — CHRONOLOGICAL RECORD OF DESIGN DECISIONS
*Vorantir Intelligence*

---

### Record 001 — Creative Universe Established
* **Date:** Stage 1 Foundation
* **Decision:** Formally approved *The Academy of Living Reason (Accademia della Ragione Vivente)* as the single visual universe.
* **Rationale:** The website must feel like one continuous artistic world rather than disjointed AI vignettes. Every section represents an architectural space within this classical institution.

### Record 002 — Minimalist Technical Architecture
* **Date:** Stage 1 Foundation
* **Decision:** Vite + TypeScript build tooling with zero runtime dependencies. Native browser scrolling by default. No animation libraries (GSAP, Lenis) installed upfront.
* **Rationale:** Composition, proportions, lighting, and visual fidelity must be perfected in a static state first across all viewports before evaluating any motion.

### Record 003 — Preservation of Master Artwork
* **Date:** Stage 1 Foundation
* **Decision:** No arbitrary asset compression caps (e.g. 250 KB). Master artwork preserved uncompressed. Delivery assets calibrated per asset using high-quality WebP/AVIF to preserve subtle chiaroscuro gradients and plaster textures without digital artifacting.

### Record 004 — Staged Sequential Production
* **Date:** Stage 1 Foundation
* **Decision:** Section-by-section approval sequence. Hero static background must be completed, inspected, and approved before proceeding to subsequent sections. Text, buttons, and marketing copy deferred until visual continuity is established.


### Record 005 — Hero Multi-Layer Stippled Composition & Restrained Motion
* **Date:** Stage 2 Refinement
* **Decision:** Reassign original Grand Portico artwork to interior sections (Section 2+). Create dedicated multi-layer Hero composition inspired by editorial Renaissance engraving, fine stippling, and classical architectural framing.
* **Architecture:** Decoupled transparent PNG/WebP layers (sky base, distant drifting clouds, midground cloud shelves, left architectural column + integrated allegorical statue, right architectural column + integrated allegorical statue, foreground feathering).
* **Movement:** Micro-slow continuous CSS horizontal cloud drift with parallax depth differentiation. Subtle scroll-linked parallax for lateral architectural frames. Native scrolling preserved; zero runtime animation libraries; full `prefers-reduced-motion` compliance.


### Record 006 — Rebuilding Hero from Unified Master Artwork
* **Date:** Stage 3 Rebuild & Diagnosis
* **Diagnosis:** Fragmented transparent cutouts generated independently produced clipping artifacts, disconnected architectural fragments, and a horizontal seam across the viewport.
* **Correction:** Discarded fragmented layer collage in favor of a single, coherent, high-resolution masterwork (`hero_grand_portico_masterwork.webp`, 2752×1536). All architectural elements, Corinthian columns, allegorical statues, and cloud feathering are rendered as one anatomically and architecturally complete Italian High Renaissance painting with balanced visual weight, continuous canvas background, and pristine central negative space.
* **Animation Sequence:** All animation halted until the static composition is formally inspected and approved across desktop and mobile viewports.


### Record 007 — Masterwork Safe-Bounds & Viewport Calibration
* **Date:** Stage 3 Calibration
* **Issue:** High Renaissance masterwork was tightly bounded, causing the Corinthian capitals and plinth bases to clip under wide desktop aspect ratios (e.g. 1901×932 / 2.04:1), while outer columns lacked breathing room at the screen edges.
* **Correction:** Seamlessly expanded the masterwork canvas from 2752×1536 to 3452×1896 (aspect ratio 1.82:1). Added continuous vertical safe-bounds (+220px morning sky zenith at top, +140px aged stone plinth base at bottom) and lateral breathing room (+350px left and right margins).
* **Viewport Validation:** Calibrated with CSS `object-position: center 46%`. Verified across 1901×932, 1920×1080, 1440×900, and 1366×768. All four columns, capitals, plinths, and allegorical figures remain fully intact with safe headroom and grounded bases.


### Record 008 — Viewport Containment & Genuine Background Synthesis
* **Date:** Stage 3 Final Refinement
* **Root Cause Diagnosis:** Previous attempts to pad the image by extruding perimeter pixel strips inadvertently extruded column lines and plinth bases, pushing dark engraving to the canvas borders. In addition, unconstrained vertical scaling under wide 2:1 aspect ratios clipped the upper capitals and lower pedestals.
* **Resolution:** 
  1. Synthesized authentic Renaissance fresco background across all four boundaries: genuine pale morning zenith sky (`#BFD5DE`) above the capitals, genuine warm stone plinth floor (`#CFBEA3`) below the pedestals, and atmospheric sky/clouds flanking the outer columns.
  2. Canvas dimension calibrated to 3392×1876 (ratio 1.808:1) with feathered boundary integration, creating 232px of true sky headroom and 170px of true ground clearance in the source masterwork.
  3. Verified across actual headless Chrome screenshots at 1897×941, 1920×1080, 1440×900, and 1366×768. All four capitals, shafts, plinths, and figures remain 100% visible with comfortable breathing room.


### Record 009 — Complete Direction Reset to D&D Associates Visual Architecture
* **Date:** Full Direction Pivot
* **Decision:** Formally abandoned the custom museum/architectural framing direction in favor of reverse-engineering and recreating the exact design language, layout, typography, image treatment, decorative elements, and interaction behaviour of https://dnd.dreamystudio.tech/.
* **Technical Stack:** 
  - Framework: Vite + TypeScript.
  - Styling: Tailwind CSS design system with exact D&D typography (`Alegreya` serif headings, `Inter` sans body/microcopy), white canvas base (`#FFFFFF`), neutral muted accents (`#A8A8A8`, `#F7F6F6`), and ink black (`#121212`, `#091416`).
  - Animation: GSAP 3 with ScrollTrigger and Lenis smooth momentum scrolling.
  - Multi-Plane Hero Composition: Exact reverse-engineered 4-plane proscenium (distant background clouds with continuous horizontal drift, foreground clouds with soft atmospheric feathering, classical sculpted characters with spring scale-in, outer classical pillars with opposing parallax, centered radial legibility glow, and animated scroll indicator).
* **Brand Adaption:** Re-centered entirely around Vorantir Intelligence (strategic AI, autonomous cognitive systems, enterprise reasoning architecture).
