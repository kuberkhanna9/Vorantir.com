# ASSET_REGISTRY.md — VISUAL ASSET REGISTRY
*Vorantir Intelligence — D&D Reference Architecture*

---

## Active Hero Asset Library (D&D Re-engineered Architecture)

| Asset Path | Layer Role | Dimensions | Behavior / Motion |
| :--- | :--- | :--- | :--- |
| `/images/logo.svg` | Desktop & Mobile Header Insignia | Vector SVG | Navigation anchor; dark `#091416` on `#F7F6F6` pill |
| `/images/logo_white.svg` | Footer Insignia | Vector SVG | Inverted `#FFFFFF` on dark `#121212` canvas |
| `/images/hero/left_bg_cloud.webp` | Background Layer (Left) | 1618×914 | GSAP entrance + continuous sine drift (`x: -15`, 3s loop) + ScrollTrigger `y: 150` |
| `/images/hero/right_bg_cloud.webp` | Background Layer (Right) | 1618×914 | GSAP entrance + continuous sine drift (`x: 15`, 3s loop) + ScrollTrigger `y: 150` |
| `/images/hero/left_cloud.webp` | Foreground Cloud (Left) | 1447×1096 | GSAP entrance (`x: -40`) + ScrollTrigger `y: 100` |
| `/images/hero/right_cloud.webp` | Foreground Cloud (Right) | 1447×1096 | GSAP entrance (`x: 40`) + ScrollTrigger `y: 100` |
| `/images/hero/left_char.webp` | Classical Sculpture (Left) | 610×1130 | GSAP spring entrance (`scale: 0.7 -> 1`, `back.out(1.4)`) + ScrollTrigger `y: 50` |
| `/images/hero/right_char.webp` | Classical Sculpture (Right) | 742×1030 | GSAP spring entrance (`scale: 0.7 -> 1`, `back.out(1.4)`) + ScrollTrigger `y: 50` |
| `/images/hero/left_pillar.webp` | Outer Classical Pillar (Left) | 466×1244 | GSAP entrance (`x: -60`) + Opposing ScrollTrigger `y: -50` |
| `/images/hero/right_pillar.webp` | Outer Classical Pillar (Right) | 243×616 | GSAP entrance (`x: 60`) + Opposing ScrollTrigger `y: -50` |
| `/images/hero/arrow.webp` | Scroll Down Indicator | 44×132 | GSAP entrance + vertical bobbing loop (`y: 10`, 1.5s sine) |

---

## Approved Interior Allegorical Asset Library (Classical Narrative Universe)

| Asset Path | Context Role | Dimensions | Description / Usage |
| :--- | :--- | :--- | :--- |
| `/images/interior/grand_portico_interior.jpg` | Section 02 (`#reckoning`) Forensic Anchor | 1920×1080 | Classical Grand Portico master composition (Doric/Corinthian colonnade, clouds, allegorical figures of Geometry and Astronomy). Registered as interior architectural framing for the Industry Reckoning evidence anchor. |
| `/images/interior/allegorical_treatise.webp` | Section 04 (`#platform`) Architectural Framing | 1920×1080 | Classical copperplate architectural treatise illustration depicting balanced colonnades and celestial sphere allegories. Anchors the 6 capabilities of the Vorantir Intelligence Platform. |
| `/images/work/works_bg.webp` | Section 05 (`#loop`) Atmospheric Canvas | 1920×1080 | Deep charcoal halftone fresco background providing nocturnal depth to the four-stage Intelligence Loop timeline. |
| `/images/footer/footer_bg.webp` | Section 10 (`#footer`) Architectural Landscape | 1920×1080 | Nocturnal Roman villa garden engraving providing atmospheric closure and visual continuity. |
