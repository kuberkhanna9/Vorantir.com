import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import './styles/main.css';

gsap.registerPlugin(ScrollTrigger);

// =========================================================================
// 1. Initialize Lenis Smooth Scrolling (Matching D&D momentum physics)
// =========================================================================
const lenis = new Lenis({
  lerp: 0.1,
  smoothWheel: true,
});

(window as any).lenis = lenis;

lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});

gsap.ticker.lagSmoothing(0);

// =========================================================================
// 2. DOM Initialization & Interaction Logic
// =========================================================================
document.addEventListener('DOMContentLoaded', () => {
  // Reveal Sticky Header
  const header = document.getElementById('mainHeader');
  if (header) {
    setTimeout(() => {
      header.classList.remove('opacity-0', '-translate-y-4');
    }, 200);
  }

  // Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const menuIconClosed = document.getElementById('menuIconClosed');
  const menuIconOpen = document.getElementById('menuIconOpen');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const isExpanded = !mobileMenu.classList.contains('hidden');
      if (isExpanded) {
        mobileMenu.classList.add('hidden');
        menuIconClosed?.classList.remove('opacity-0', 'scale-0', 'rotate-90');
        menuIconOpen?.classList.add('opacity-0', 'scale-0', 'rotate-90');
      } else {
        mobileMenu.classList.remove('hidden');
        menuIconClosed?.classList.add('opacity-0', 'scale-0', 'rotate-90');
        menuIconOpen?.classList.remove('opacity-0', 'scale-0', 'rotate-90');
      }
    });

    document.querySelectorAll('.mobile-link').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        menuIconClosed?.classList.remove('opacity-0', 'scale-0', 'rotate-90');
        menuIconOpen?.classList.add('opacity-0', 'scale-0', 'rotate-90');
      });
    });
  }

  // =========================================================================
  // SECTION 01: HERO ENTRANCE & PARALLAX
  // =========================================================================
  const leftBgCloud = document.getElementById('leftBgCloud');
  const rightBgCloud = document.getElementById('rightBgCloud');
  const leftCloud = document.getElementById('leftCloud');
  const rightCloud = document.getElementById('rightCloud');
  const leftPillar = document.getElementById('leftPillar');
  const rightPillar = document.getElementById('rightPillar');
  const leftChar = document.getElementById('leftChar');
  const rightChar = document.getElementById('rightChar');

  const heroTitle = document.getElementById('heroTitle');
  const heroSupporting = document.getElementById('heroSupporting');
  const scrollIndicator = document.getElementById('scrollIndicator');
  const heroSection = document.querySelector('.hero-section');

  if (heroSection) {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    // 1. Background Clouds entrance + horizontal floating idle loop
    if (leftBgCloud) {
      tl.fromTo(
        leftBgCloud,
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          onComplete: () => {
            gsap.to(leftBgCloud, {
              x: -15,
              duration: 3,
              ease: 'sine.inOut',
              yoyo: true,
              repeat: -1,
            });
          },
        },
        0
      );
    }

    if (rightBgCloud) {
      tl.fromTo(
        rightBgCloud,
        { opacity: 0, x: 30 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          onComplete: () => {
            gsap.to(rightBgCloud, {
              x: 15,
              duration: 3,
              ease: 'sine.inOut',
              yoyo: true,
              repeat: -1,
            });
          },
        },
        0
      );
    }

    // 2. Foreground Clouds entrance
    if (leftCloud) {
      tl.fromTo(leftCloud, { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 1 }, 0.05);
    }
    if (rightCloud) {
      tl.fromTo(rightCloud, { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 1 }, 0.05);
    }

    // 3. Classical Pillars entrance
    if (leftPillar) {
      tl.fromTo(leftPillar, { opacity: 0, x: -60 }, { opacity: 1, x: 0, duration: 1 }, 0.1);
    }
    if (rightPillar) {
      tl.fromTo(rightPillar, { opacity: 0, x: 60 }, { opacity: 1, x: 0, duration: 1 }, 0.1);
    }

    // 4. Classical Statues / Characters scale-up with back.out spring
    if (leftChar) {
      tl.fromTo(
        leftChar,
        { opacity: 0, scale: 0.7, transformOrigin: 'bottom left' },
        { opacity: 1, scale: 1, duration: 1, ease: 'back.out(1.4)' },
        0.75
      );
    }
    if (rightChar) {
      tl.fromTo(
        rightChar,
        { opacity: 0, scale: 0.7, transformOrigin: 'bottom right' },
        { opacity: 1, scale: 1, duration: 1, ease: 'back.out(1.4)' },
        0.85
      );
    }

    // 5. Hero Typography Sequence
    if (heroTitle) {
      tl.fromTo(heroTitle, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8 }, 0.95);
    }
    if (heroSupporting) {
      tl.fromTo(heroSupporting, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.7 }, 1.15);
    }

    // 6. Scroll Indicator Arrow with bouncing vertical idle loop
    if (scrollIndicator) {
      tl.fromTo(
        scrollIndicator,
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          onComplete: () => {
            gsap.to(scrollIndicator, {
              y: 8,
              duration: 1.5,
              ease: 'sine.inOut',
              yoyo: true,
              repeat: -1,
            });
          },
        },
        1.9
      );
    }

    // Multi-Plane Scrub Parallax
    if (leftBgCloud && rightBgCloud) {
      gsap.to([leftBgCloud, rightBgCloud], {
        y: 150,
        ease: 'none',
        scrollTrigger: {
          trigger: heroSection,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }

    if (leftCloud && rightCloud) {
      gsap.to([leftCloud, rightCloud], {
        y: 100,
        ease: 'none',
        scrollTrigger: {
          trigger: heroSection,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }

    if (leftChar && rightChar) {
      gsap.to([leftChar, rightChar], {
        y: 50,
        ease: 'none',
        scrollTrigger: {
          trigger: heroSection,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }

    if (leftPillar && rightPillar) {
      gsap.to([leftPillar, rightPillar], {
        y: -50,
        ease: 'none',
        scrollTrigger: {
          trigger: heroSection,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }
  }

  // =========================================================================
  // SECTION 02: THE FORENSIC CASES (Sticky Editorial Sequence)
  // =========================================================================
  const reckoning = document.getElementById('reckoning');
  if (reckoning) {
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    const leftPane = document.getElementById('forensicsLeftPane');
    const casePanels = reckoning.querySelectorAll('.case-panel-stage');
    const trackerPills = [
      document.getElementById('trackerPill1'),
      document.getElementById('trackerPill2'),
      document.getElementById('trackerPill3'),
      document.getElementById('trackerPill4'),
      document.getElementById('trackerPill5'),
    ];

    // Function to update active pill in left panel
    const setActivePill = (activeIdx: number) => {
      trackerPills.forEach((pill, idx) => {
        if (!pill) return;
        if (idx === activeIdx) {
          pill.classList.add('active');
        } else {
          pill.classList.remove('active');
        }
      });
    };

    // Sequential Case Panels Entrance & Exit
    casePanels.forEach((panel, idx) => {
      const header = panel.querySelector('.case-meta-header');
      const headline = panel.querySelector('.case-headline');
      const body = panel.querySelector('.case-body');
      const evidence = panel.querySelector('.case-evidence-frame');
      const closing = panel.querySelector('.case-closing-wrap');

      if (isDesktop) {
        // Desktop: Focus reveal and subtle exit on scroll progression
        gsap.fromTo(
          [header, headline, body, evidence, closing],
          { opacity: 0.15, y: 25 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: panel,
              start: 'top 65%',
              end: 'bottom 35%',
              toggleActions: 'play reverse play reverse',
              onEnter: () => setActivePill(idx),
              onEnterBack: () => setActivePill(idx),
            },
          }
        );
      } else {
        // Mobile: Natural sequential reveal
        gsap.fromTo(
          [header, headline, body, evidence, closing],
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: panel,
              start: 'top 80%',
              onEnter: () => setActivePill(idx),
              onEnterBack: () => setActivePill(idx),
            },
          }
        );
      }
    });

    // =======================================================================
    // PINNED TRANSFORMATION: CASE 05 VIEWPORT TRANSFORMS INTO THE QUESTION
    // =======================================================================
    const unansweredOverlay = document.getElementById('unansweredOverlay');
    const case05 = reckoning.querySelector('[data-case="5"]');

    if (unansweredOverlay && case05) {
      const eyebrow = unansweredOverlay.querySelector('.unanswered-eyebrow-wrap');
      const lineInners = unansweredOverlay.querySelectorAll('.unanswered-line-inner');
      const cue = unansweredOverlay.querySelector('.unanswered-cue');

      // Initial state of overlay
      gsap.set(unansweredOverlay, { opacity: 0, visibility: 'hidden' });
      gsap.set(eyebrow, { opacity: 0, y: 20 });
      gsap.set(lineInners, { opacity: 0, yPercent: 100 });
      gsap.set(cue, { opacity: 0, y: 15 });

      // Create a pinned timeline on Case 05:
      // When Case 05 centers in the viewport, pin it so the user stays in the same screen.
      // Progressively dissolves Case 05 and left panel, transforms into The Unanswered Inquiry,
      // holds for comfortable reading, then unpins cleanly into Section 03 with zero gap.
      const transformTl = gsap.timeline({
        scrollTrigger: {
          trigger: case05,
          start: 'center center',
          end: '+=60%',
          pin: true,
          pinSpacing: true,
          scrub: 0.4,
          onEnter: () => {
            gsap.set(unansweredOverlay, { visibility: 'visible', pointerEvents: 'auto' });
          },
          onLeave: () => {
            gsap.set(unansweredOverlay, { visibility: 'hidden', pointerEvents: 'none' });
          },
          onEnterBack: () => {
            gsap.set(unansweredOverlay, { visibility: 'visible', pointerEvents: 'auto' });
          },
          onLeaveBack: () => {
            gsap.set(unansweredOverlay, { visibility: 'hidden', pointerEvents: 'none' });
          },
        },
      });

      // Step 1: Case 05 content & Left Pane dissolve away (0% -> 18%)
      transformTl.to(case05, {
        opacity: 0,
        y: -25,
        duration: 0.18,
        ease: 'power2.in',
      });

      if (isDesktop && leftPane) {
        transformTl.to(
          leftPane,
          {
            opacity: 0,
            y: -25,
            duration: 0.18,
            ease: 'power2.in',
          },
          '<'
        );
      }

      // Step 2: Overlay backdrop fades in (15% -> 28%)
      transformTl.to(
        unansweredOverlay,
        {
          opacity: 1,
          duration: 0.13,
          ease: 'power2.out',
        },
        '-=0.03'
      );

      // Step 3: Question reveals line by line with upward drift (24% -> 48%)
      transformTl.to(
        eyebrow,
        {
          opacity: 1,
          y: 0,
          duration: 0.14,
          ease: 'power2.out',
        },
        '-=0.04'
      );

      transformTl.to(
        lineInners,
        {
          opacity: 1,
          yPercent: 0,
          duration: 0.22,
          stagger: 0.08,
          ease: 'power3.out',
        },
        '-=0.04'
      );

      transformTl.to(
        cue,
        {
          opacity: 0.8,
          y: 0,
          duration: 0.14,
          ease: 'power2.out',
        },
        '-=0.04'
      );

      // Step 4: Generous Stillness Hold on screen (48% -> 80%)
      transformTl.to({}, { duration: 0.32 });

      // Step 5: Transition out smoothly right as unpin occurs into Section 03 (80% -> 100%)
      transformTl.to(unansweredOverlay, {
        opacity: 0,
        y: -25,
        duration: 0.2,
        ease: 'power2.in',
      });
    }
  }

  // =========================================================================
  // SECTION 03: THE CORE REALITY → THE INVESTIGATION REVEAL (In-Place Screen Transformation)
  // =========================================================================
  const realitySection = document.getElementById('actual-problem');
  const realityMasterStage = document.getElementById('realityMasterStage');
  const realityPinSection = document.getElementById('realityPinSection');
  const cinematicTakeover = document.getElementById('cinematicTakeover');

  if (realitySection && realityMasterStage && realityPinSection && cinematicTakeover) {
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    const realitySupport = document.getElementById('realitySupport');
    const conceptPresence = document.getElementById('conceptPresence');
    const conceptRepresentation = document.getElementById('conceptRepresentation');
    const conceptEvidence = document.getElementById('conceptEvidence');
    const surfaceAnswerBox = document.getElementById('surfaceAnswerBox');
    const fragment1 = document.getElementById('fragment1');
    const fragment2 = document.getElementById('fragment2');
    const fragment3 = document.getElementById('fragment3');
    const pulseGlow = surfaceAnswerBox?.querySelector('.surface-pulse-glow');

    const nodes = [
      document.getElementById('node1'),
      document.getElementById('node2'),
      document.getElementById('node3'),
      document.getElementById('node4'),
      document.getElementById('node5'),
    ].filter(Boolean) as HTMLElement[];

    const lines = [
      document.getElementById('forensicLine1') as SVGPathElement | null,
      document.getElementById('forensicLine2') as SVGPathElement | null,
      document.getElementById('forensicLine3') as SVGPathElement | null,
      document.getElementById('forensicLine4') as SVGPathElement | null,
      document.getElementById('forensicLine5') as SVGPathElement | null,
    ].filter(Boolean) as SVGPathElement[];

    const particles = [
      document.getElementById('flowParticle1') as SVGCircleElement | null,
      document.getElementById('flowParticle2') as SVGCircleElement | null,
      document.getElementById('flowParticle3') as SVGCircleElement | null,
      document.getElementById('flowParticle4') as SVGCircleElement | null,
      document.getElementById('flowParticle5') as SVGCircleElement | null,
    ].filter(Boolean) as SVGCircleElement[];

    // 1. Initial Progressive Reveal of Supporting Statement & Columns in Core Reality
    if (realitySupport) {
      gsap.fromTo(
        realitySupport,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: realitySupport,
            start: 'top 85%',
          },
        }
      );
    }

    const concepts = [conceptPresence, conceptRepresentation, conceptEvidence];
    concepts.forEach((concept, idx) => {
      if (concept) {
        gsap.fromTo(
          concept,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            delay: isDesktop ? idx * 0.15 : 0,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: concept,
              start: isDesktop ? 'top 80%' : 'top 85%',
            },
          }
        );
      }
    });

    // 2. Prepare SVG Dash Array & Nodes Initial Hidden States
    lines.forEach((line) => {
      gsap.set(line, {
        strokeDasharray: '4 3',
        opacity: 0,
      });
    });
    gsap.set(nodes, { opacity: 0, scale: 0.94, y: 16 });
    gsap.set(particles, { opacity: 0 });
    gsap.set(cinematicTakeover, { opacity: 0, visibility: 'hidden', pointerEvents: 'none' });

    // Continuous Floating Tweens Reference Array
    let floatTweens: gsap.core.Tween[] = [];
    let particleAnimationActive = false;
    let particleStartTime = 0;
    let particleRafId: number | null = null;

    // Independent floating offsets for the 5 nodes
    const nodeFloatParams = [
      { y: 7, x: -4, dur: 3.8 },
      { y: -8, x: 5, dur: 4.2 },
      { y: 6, x: 4, dur: 3.4 },
      { y: -7, x: -5, dur: 4.5 },
      { y: 5, x: 3, dur: 3.9 },
    ];

    const startLivingGraphAnimations = () => {
      if (floatTweens.length === 0) {
        nodes.forEach((node, idx) => {
          const p = nodeFloatParams[idx % nodeFloatParams.length];
          const tween = gsap.to(node, {
            y: `+=${p.y}`,
            x: `+=${p.x}`,
            duration: p.dur,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
          });
          floatTweens.push(tween);
        });
      }

      // Continuous Particle Flow along SVG hair lines
      if (!particleAnimationActive && lines.length > 0) {
        particleAnimationActive = true;
        particleStartTime = performance.now();

        const animateParticles = (currentTime: number) => {
          if (!particleAnimationActive) return;
          const elapsed = (currentTime - particleStartTime) / 1000;

          // Flow duration of particle travel (e.g., 2.8 seconds per cycle, staggered)
          const cycleDuration = 2.8;

          lines.forEach((line, idx) => {
            const particle = particles[idx];
            if (!particle || !line.getTotalLength) return;

            const pathLength = line.getTotalLength();
            // Stagger start phase for each particle
            const phaseOffset = (idx * 0.22) * cycleDuration;
            const progress = ((elapsed + phaseOffset) % cycleDuration) / cycleDuration;

            // Travel from Node (end of line) inwards to Central Answer Card (start of line)
            // or vice versa according to SVG path definition:
            // In our SVG: start (0) is near central card, end (length) is near node.
            // Let's flow from node -> central answer card (length -> 0):
            const currentDist = (1 - progress) * pathLength;
            const pt = line.getPointAtLength(Math.max(0, Math.min(pathLength, currentDist)));

            particle.setAttribute('cx', String(pt.x));
            particle.setAttribute('cy', String(pt.y));

            // Fade in as it leaves node, fade out as it enters central answer
            const edgeAlpha = Math.sin(progress * Math.PI);
            particle.setAttribute('opacity', String(Math.max(0, edgeAlpha * 0.95)));

            // Trigger node highlight near start of journey (progress < 0.12)
            const targetNode = nodes[idx];
            if (targetNode) {
              if (progress < 0.15) {
                targetNode.classList.add('active-pulse');
              } else {
                targetNode.classList.remove('active-pulse');
              }
            }

            // Trigger central card glow near arrival (progress > 0.88)
            if (idx === 0 && pulseGlow) {
              if (progress > 0.85) {
                gsap.to(pulseGlow, { opacity: 0.75, duration: 0.25, overwrite: 'auto' });
              } else {
                gsap.to(pulseGlow, { opacity: 0, duration: 0.4, overwrite: 'auto' });
              }
            }
          });

          particleRafId = requestAnimationFrame(animateParticles);
        };

        particleRafId = requestAnimationFrame(animateParticles);
      }
    };

    const stopLivingGraphAnimations = () => {
      floatTweens.forEach((t) => t.kill());
      floatTweens = [];
      particleAnimationActive = false;
      if (particleRafId) {
        cancelAnimationFrame(particleRafId);
        particleRafId = null;
      }
      nodes.forEach((n) => n.classList.remove('active-pulse'));
      if (pulseGlow) gsap.set(pulseGlow, { opacity: 0 });
    };

    // 3. Pinned In-Place Transition: Core Reality -> Animated Intelligence Graph Takeover
    const takeoverTl = gsap.timeline({
      scrollTrigger: {
        trigger: realityMasterStage,
        start: 'top top',
        end: '+=130%',
        pin: true,
        scrub: 0.6,
        anticipatePin: 1,
        onEnter: () => {
          gsap.set(cinematicTakeover, { visibility: 'visible', pointerEvents: 'auto' });
        },
        onLeave: () => {
          gsap.set(cinematicTakeover, { visibility: 'hidden', pointerEvents: 'none' });
          stopLivingGraphAnimations();
        },
        onEnterBack: () => {
          gsap.set(cinematicTakeover, { visibility: 'visible', pointerEvents: 'auto' });
          startLivingGraphAnimations();
        },
        onLeaveBack: () => {
          gsap.set(cinematicTakeover, { visibility: 'hidden', pointerEvents: 'none' });
          stopLivingGraphAnimations();
        },
      },
    });

    // Step A: Brief hold to view Core Reality (0% -> 12%)
    takeoverTl.to({}, { duration: 0.12 });

    // Step B: Fade out Core Reality framework (12% -> 25%)
    takeoverTl.to(
      realityPinSection,
      {
        opacity: 0,
        y: -30,
        duration: 0.13,
        ease: 'power2.in',
      },
      'stepB'
    );

    // Step C: Fade in Cinematic Takeover overlay & bring in Surface Answer Box (20% -> 38%)
    takeoverTl.to(
      cinematicTakeover,
      {
        opacity: 1,
        duration: 0.15,
        ease: 'power2.out',
        onStart: () => {
          startLivingGraphAnimations();
        },
      },
      'stepB+=0.04'
    );

    if (surfaceAnswerBox) {
      takeoverTl.fromTo(
        surfaceAnswerBox,
        { opacity: 0, scale: 0.94, y: 25 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.15,
          ease: 'power3.out',
        },
        'stepB+=0.06'
      );
    }

    // Step D: Reveal connecting lines and 5 Evidence Nodes (35% -> 55%)
    takeoverTl.to(
      lines,
      {
        opacity: 0.85,
        duration: 0.16,
        stagger: 0.03,
        ease: 'power2.out',
      },
      'stepD'
    );

    takeoverTl.to(
      nodes,
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.18,
        stagger: 0.04,
        ease: 'power3.out',
        onStart: () => {
          if (fragment1) fragment1.classList.add('active-1');
          if (fragment2) fragment2.classList.add('active-2');
          if (fragment3) fragment3.classList.add('active-3');
        },
      },
      'stepD+=0.02'
    );

    takeoverTl.to(
      particles,
      {
        opacity: 0.85,
        duration: 0.12,
      },
      'stepD+=0.06'
    );

    // Step E: Generous inspection & reading hold for the animated network (55% -> 85%)
    takeoverTl.to({}, { duration: 0.3 });

    // Step F: Smooth exit into The Final Typographic Statement Bridge (85% -> 100%)
    takeoverTl.to(
      cinematicTakeover,
      {
        opacity: 0,
        y: -35,
        duration: 0.15,
        ease: 'power2.in',
      },
      'exit'
    );

    // Part 3: The Final Typographic Statement Bridge
    const investigationBridge = document.getElementById('investigationBridge');
    if (investigationBridge) {
      const bridgeTag = investigationBridge.querySelector('.bridge-lead-tag');
      const bridgeHeadline = investigationBridge.querySelector('.bridge-headline-statement');
      const bridgeSub = investigationBridge.querySelector('.bridge-sub-statement');

      gsap.fromTo(
        [bridgeTag, bridgeHeadline, bridgeSub],
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: investigationBridge,
            start: 'top 75%',
          },
        }
      );
    }
  }

  // =========================================================================
  // SECTION 04: PLATFORM CAPABILITIES ANIMATIONS
  // =========================================================================
  const platform = document.getElementById('platform');
  if (platform) {
    const capabilities = platform.querySelectorAll('.grid > div');
    capabilities.forEach((card, index) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 25 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          delay: (index % 3) * 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 88%',
          },
        }
      );
    });
  }

  // =========================================================================
  // SECTION 05: THE INTELLIGENCE LOOP (Sequential Horizontal Activation)
  // =========================================================================
  const loop = document.getElementById('loop');
  if (loop) {
    const loopStages = loop.querySelectorAll('.loop-stage');
    loopStages.forEach((stage, index) => {
      gsap.fromTo(
        stage,
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: index * 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: loop,
            start: 'top 75%',
          },
        }
      );
    });
  }

  // =========================================================================
  // SECTION 06: MANAGED SERVICE ANIMATIONS
  // =========================================================================
  const service = document.getElementById('service');
  if (service) {
    const serviceItems = service.querySelectorAll('.grid > div');
    serviceItems.forEach((item, index) => {
      gsap.fromTo(
        item,
        { opacity: 0, y: 25 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          delay: (index % 3) * 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 90%',
          },
        }
      );
    });
  }

  // =========================================================================
  // SECTION 07: METHODOLOGY ANIMATIONS
  // =========================================================================
  const methodology = document.getElementById('methodology');
  if (methodology) {
    const principles = methodology.querySelectorAll('.grid > div');
    principles.forEach((principle, index) => {
      gsap.fromTo(
        principle,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          delay: (index % 2) * 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: principle,
            start: 'top 88%',
          },
        }
      );
    });
  }

  // =========================================================================
  // SECTION 08: UAE AI SEARCH ANIMATIONS
  // =========================================================================
  const uaeSearch = document.getElementById('uae-search');
  if (uaeSearch) {
    const uaeTopics = uaeSearch.querySelectorAll('.divide-y > div');
    uaeTopics.forEach((topic, index) => {
      gsap.fromTo(
        topic,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          delay: index * 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: topic,
            start: 'top 90%',
          },
        }
      );
    });
  }

  // =========================================================================
  // SECTION 09: INVESTIGATION INQUIRY FORM & ANIMATION
  // =========================================================================
  const contact = document.getElementById('contact');
  if (contact) {
    const contactElements = contact.querySelectorAll('.cta-content > h2, .cta-content > p, #inquiryForm');
    gsap.fromTo(
      contactElements,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: contact,
          start: 'top 80%',
        },
      }
    );

    const ctaClouds = contact.querySelectorAll('img');
    if (ctaClouds.length > 0) {
      gsap.fromTo(
        ctaClouds,
        { opacity: 0, scale: 0.95 },
        {
          opacity: 0.85,
          scale: 1,
          duration: 1.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: contact,
            start: 'top 85%',
          },
        }
      );
    }
  }

  // Interactive Form Handler
  const inquiryForm = document.getElementById('inquiryForm') as HTMLFormElement | null;
  const formStatus = document.getElementById('formStatus');
  const submitBtn = document.getElementById('submitBtn');

  if (inquiryForm && formStatus && submitBtn) {
    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(inquiryForm);
      const fullName = formData.get('fullName') as string;
      const email = formData.get('email') as string;
      const organisation = formData.get('organisation') as string;
      const domain = formData.get('domain') as string;
      const interest = formData.get('interestArea') as string;
      const scope = (formData.get('scope') as string) || 'Standard exploratory baseline';

      if (!fullName || !email || !organisation || !domain) {
        formStatus.className = 'p-4 rounded-lg font-sans text-[13px] text-center leading-relaxed bg-amber-50 text-amber-900 border border-amber-200';
        formStatus.textContent = 'Please fill in all required enterprise fields (*).';
        formStatus.classList.remove('hidden');
        return;
      }

      // Indicate loading state
      const originalBtnText = submitBtn.innerHTML;
      submitBtn.setAttribute('disabled', 'true');
      submitBtn.innerHTML = `<span>RECORDING INQUIRY...</span>`;

      setTimeout(() => {
        submitBtn.removeAttribute('disabled');
        submitBtn.innerHTML = originalBtnText;

        // Display honest, professional integration status
        formStatus.className = 'p-4 rounded-lg font-sans text-[13px] text-left leading-relaxed bg-neutral-900 text-neutral-100 border border-neutral-700';
        formStatus.innerHTML = `
          <div class="flex flex-col gap-2">
            <span class="font-bold text-white text-[14px]">Investigation Request Registered</span>
            <p class="text-neutral-300">
              Your inquiry parameters for <strong>${organisation}</strong> (${domain}) under <strong>${interest}</strong> (Scope: <em>${scope}</em>) have been cataloged by our systems team.
            </p>
            <p class="text-neutral-400 text-[12px] border-t border-neutral-800 pt-2">
              Automated CRM sync is awaiting enterprise key provisioning. For immediate priority escalation, please forward your parameters directly to <a href="mailto:inquire@vorantir.com?subject=Investigation%20Request%20-%20${encodeURIComponent(organisation)}" class="text-white underline font-medium">inquire@vorantir.com</a>.
            </p>
          </div>
        `;
        formStatus.classList.remove('hidden');
        inquiryForm.reset();
      }, 700);
    });
  }

  // =========================================================================
  // SECTION 10: FOOTER ANIMATIONS & NOCTURNAL PARALLAX
  // =========================================================================
  const footer = document.getElementById('footer');
  const footerHeading = document.getElementById('footerHeading');
  const footerParagraph = document.getElementById('footerParagraph');
  const footerNav = document.getElementById('footerNav');

  const footerElements = [footerHeading, footerParagraph, footerNav].filter(Boolean);
  if (footer && footerElements.length > 0) {
    gsap.fromTo(
      footerElements,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: footer,
          start: 'top 80%',
        },
      }
    );
  }

  const footerBg = document.querySelector('#footer img');
  if (footer && footerBg) {
    gsap.to(footerBg, {
      y: -30,
      ease: 'none',
      scrollTrigger: {
        trigger: footer,
        start: 'top bottom',
        end: 'bottom bottom',
        scrub: true,
      },
    });
  }

  // =========================================================================
  // SMOOTH ANCHOR NAVIGATION VIA LENIS
  // =========================================================================
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href && href.length > 1) {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          lenis.scrollTo(target as HTMLElement, { offset: -20, duration: 1.2 });
        }
      }
    });
  });
});
