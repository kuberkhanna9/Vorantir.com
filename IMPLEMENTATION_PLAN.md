# IMPLEMENTATION_PLAN.md — 7-STAGE EXECUTION ROADMAP
*Vorantir Intelligence*

---

## The 7-Stage Methodology
Execution strictly follows: **Art direction first → Composition second → Implementation third → Animation fourth → Content last.**

```
Stage 1: Foundation & Architecture (Docs, Vite + TS, Design Tokens) [ACTIVE]
   ↓
Stage 2: Master Artwork & Assets (Hero / Grand Portico Production) [ACTIVE]
   ↓
Stage 3: Hero Static Composition (Stage assembly, no text/UI) [ACTIVE]
   ↓
Stage 4: Hero Review & Refinement (Viewport calibration & user signoff)
   ↓
Stage 5: Subsequent Section Backgrounds (Sequential: Colonnade, Hall of Proofs, Rotunda, Vault)
   ↓
Stage 6: Visual Continuity & Transitions (Painterly scene connection & motion evaluation)
   ↓
Stage 7: Typography, Navigation & Interactive Content
```

---

## Stage Milestones & Acceptance Criteria

### Stage 1: Foundation & Architecture
- [x] Create 5 permanent governance documents (`VISUAL_NARRATIVE.md`, `ARTISTIC_SPEC.md`, `ASSET_REGISTRY.md`, `DESIGN_DECISIONS.md`, `IMPLEMENTATION_PLAN.md`).
- [x] Initialise clean Vite + TypeScript project.
- [x] Establish design token system in CSS.
- [x] Zero runtime dependencies.
- [x] Verify project builds and runs cleanly.

### Stage 2: Master Artwork Production (Hero)
- [x] Produce Master Artwork for *Scene 1: The Grand Portico* adhering strictly to 10:30 lighting, Istrian marble, cloud sea, and central negative space.
- [x] Create high-fidelity delivery asset in `/src/assets/artwork/delivery/`.
- [x] Log in `ASSET_REGISTRY.md`.

### Stage 3: Hero Static Composition
- [x] Implement full-viewport responsive stage container in `index.html` and `src/styles/`.
- [x] Ensure zero marketing copy, headlines, navigation, or buttons.
- [x] Calibrate responsive scaling (`100svh`, background containment, aspect preservation).

### Stage 4: Hero Review & Refinement
- [ ] Inspect live in browser across desktop, laptop, tablet, and mobile viewports.
- [ ] Refine optical balance, margins, and framing.
- [ ] Secure explicit user approval before proceeding to Stage 5.

### Stages 5 to 7: Subsequent Scenes & Final UI
- [ ] Stage 5: Colonnade → Hall of Proofs → Rotunda → Vault (one by one).
- [ ] Stage 6: Atmospheric scene transitions.
- [ ] Stage 7: Classical typography, navigation, and functional UI.
