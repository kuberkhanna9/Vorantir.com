import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/** Runs in the media-query context, which reverts all timelines and pins together. */
export function createScrollStory(cinematic: boolean, header: HTMLElement) {
  const question = document.querySelector<HTMLElement>('#unansweredOverlay')!;
  const stage = document.querySelector<HTMLElement>('#realityMasterStage')!;
  const framework = document.querySelector<HTMLElement>('#realityPinSection')!;
  const graph = document.querySelector<HTMLElement>('#cinematicTakeover')!;
  const board = graph.querySelector<HTMLElement>('.evidence-map-board')!;
  const answer = graph.querySelector<HTMLElement>('.surface-answer-card')!;
  const nodes = gsap.utils.toArray<HTMLElement>('.evidence-node-plate');
  const lines = gsap.utils.toArray<SVGPathElement>('.forensic-line');
  const svg = graph.querySelector<SVGSVGElement>('.evidence-svg-canvas')!;
  const available = () => window.innerHeight - header.offsetHeight - 24;
  const pinTop = () => `top ${header.offsetHeight + 12}px`;
  const cleanup: (() => void)[] = [];
  const markRange = (element: HTMLElement, trigger: ScrollTrigger) => {
    element.dataset.storyStart = String(trigger.start);
    element.dataset.storyEnd = String(trigger.end);
  };
  document.querySelectorAll<HTMLElement>('.case-panel-stage').forEach(panel => {
    gsap.from(panel.querySelectorAll('.case-meta-header, .case-headline, .case-body, .case-evidence-frame, .case-closing-wrap'), {
      opacity: 0.25, y: 24, stagger: 0.08, ease: 'none',
      scrollTrigger: { trigger: panel, start: 'top 90%', end: 'top 25%', scrub: 0.35 },
    });
  });

  // Hold the inquiry for a reading beat only when its text fits the viewport.
  const questionFits = question.scrollHeight < available() && window.innerHeight >= 600;
  if (questionFits) {
    question.classList.add('story-question');
    gsap.set(question, { '--story-height': `${available()}px` });
  }
  gsap.timeline({ scrollTrigger: {
    id: 'inquiry-story', trigger: question, start: questionFits ? pinTop : 'top 85%',
    end: questionFits ? () => `+=${Math.round(window.innerHeight * 0.85)}` : 'bottom 60%',
    pin: questionFits, pinSpacing: true, scrub: 0.35, invalidateOnRefresh: true,
    onRefresh: self => markRange(question, self),
  } })
    .from(question.querySelector('.unanswered-eyebrow-wrap'), { opacity: 0, y: 16, duration: 0.15 }, 0)
    .from(question.querySelectorAll('.unanswered-line-inner'), { yPercent: 105, opacity: 0, stagger: 0.12, duration: 0.3, ease: 'power2.out' }, 0.08)
    .from(question.querySelector('.unanswered-cue'), { opacity: 0, y: 12, duration: 0.15 }, 0.5)
    .to({}, { duration: 0.35 });

  if (cinematic) {
    stage.classList.add('story-cinematic');
    gsap.set(stage, { '--story-height': `${available()}px` });
    if (framework.scrollHeight > available() + 1 || graph.scrollHeight > available() + 1) {
      stage.classList.remove('story-cinematic');
      cinematic = false;
    }
  }
  if (cinematic) {
    const particleLayer = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    svg.append(particleLayer);
    const particles = lines.map(() => {
      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('r', '3'); circle.setAttribute('fill', '#9e814d');
      circle.classList.add('story-particle'); particleLayer.append(circle); return circle;
    });
    const lengths: number[] = [];
    function layoutGraph() {
      // Layout offsets exclude transforms being scrubbed by the reveal timeline.
      svg.setAttribute('viewBox', `0 0 ${board.clientWidth} ${board.clientHeight}`);
      const x = answer.offsetLeft + answer.offsetWidth / 2;
      const y = answer.offsetTop + answer.offsetHeight / 2;
      nodes.forEach((node, i) => {
        const nx = node.offsetLeft + node.offsetWidth / 2 - (i === 4 ? node.offsetWidth / 2 : 0);
        const ny = node.offsetTop + node.offsetHeight / 2;
        lines[i].setAttribute('d', `M ${x} ${y} Q ${nx} ${y} ${nx} ${ny}`);
        lengths[i] = lines[i].getTotalLength();
        lines[i].style.strokeDasharray = String(lengths[i]);
      });
    }
    layoutGraph();
    ScrollTrigger.addEventListener('refreshInit', layoutGraph);
    const flow = gsap.timeline({ repeat: -1, paused: true });
    particles.forEach((particle, i) => {
      const state = { progress: 0 };
      flow.to(state, { progress: 1, duration: 2.8, ease: 'none', onUpdate: () => {
        const point = lines[i].getPointAtLength((1 - state.progress) * lengths[i]);
        particle.setAttribute('cx', String(point.x)); particle.setAttribute('cy', String(point.y));
        particle.setAttribute('opacity', String(Math.sin(state.progress * Math.PI)));
      } }, i * 0.18);
    });
    gsap.set(graph, { autoAlpha: 0 });
    gsap.timeline({ scrollTrigger: {
      id: 'evidence-story', trigger: stage, start: pinTop,
      end: () => `+=${Math.round(window.innerHeight * 2)}`,
      pin: true, pinSpacing: true, scrub: 0.45, anticipatePin: 1, invalidateOnRefresh: true,
      onRefresh: self => { markRange(stage, self); layoutGraph(); },
      onUpdate: self => {
        stage.dataset.storyProgress = self.progress.toFixed(3);
        framework.inert = self.progress > 0.4; graph.inert = self.progress <= 0.4;
        flow.paused(!(self.isActive && self.progress > 0.62));
      },
      onToggle: self => { if (!self.isActive) flow.pause(); },
    } })
      .from('#realitySupport', { opacity: 0, y: 22, duration: 0.1 }, 0)
      .from('.reality-col-card', { opacity: 0.15, y: 28, stagger: 0.055, duration: 0.12 }, 0.06)
      .to({}, { duration: 0.1 }, 0.28)
      .to(framework, { autoAlpha: 0, y: -28, duration: 0.12 }, 0.38)
      .to(graph, { autoAlpha: 1, duration: 0.12 }, 0.44)
      .from('.evidence-intro', { y: 20, opacity: 0, duration: 0.12 }, 0.44)
      .from(answer, { opacity: 0, scale: 0.94, y: 18, duration: 0.14 }, 0.49)
      .fromTo(lines, { strokeDashoffset: i => lengths[i] }, { strokeDashoffset: 0, stagger: 0.025, duration: 0.16, ease: 'none' }, 0.57)
      .from(nodes, { opacity: 0, y: 20, scale: 0.96, duration: 0.13, stagger: 0.035 }, 0.6)
      .from(particleLayer, { autoAlpha: 0, duration: 0.08 }, 0.8)
      .to({}, { duration: 0.16 }, 0.84);
    cleanup.push(() => {
      ScrollTrigger.removeEventListener('refreshInit', layoutGraph);
      particleLayer.remove();
      lines.forEach(line => line.style.removeProperty('stroke-dasharray'));
      framework.inert = false; graph.inert = false;
    });
  } else {
    // Mobile keeps its taller evidence cards in flow with reversible scrub reveals.
    graph.classList.add('story-flow');
    gsap.utils.toArray<HTMLElement>('.reality-header-block, .reality-col-card, .evidence-intro, .surface-answer-card, .evidence-node-plate').forEach(element => {
      gsap.from(element, { opacity: 0.2, y: 26, ease: 'none', scrollTrigger: {
        trigger: element, start: 'top 95%', end: 'top 55%', scrub: 0.3,
      } });
    });
    gsap.utils.toArray<HTMLElement>('.highlight-fragment').forEach((fragment, i) => gsap.fromTo(fragment, { backgroundColor: 'transparent' }, {
      backgroundColor: 'rgba(158,129,77,0.2)', ease: 'none', scrollTrigger: {
        trigger: nodes[i], start: 'top 90%', end: 'top 55%', scrub: 0.3,
      },
    }));
  }
  const resize = () => {
    if (questionFits) gsap.set(question, { '--story-height': `${available()}px` });
    if (cinematic) gsap.set(stage, { '--story-height': `${available()}px` });
  };
  ScrollTrigger.addEventListener('refreshInit', resize);
  return () => {
    ScrollTrigger.removeEventListener('refreshInit', resize);
    cleanup.forEach(release => release());
    question.classList.remove('story-question'); stage.classList.remove('story-cinematic'); graph.classList.remove('story-flow');
    [question, stage].forEach(element => {
      delete element.dataset.storyStart; delete element.dataset.storyEnd; delete element.dataset.storyProgress;
    });
  };
}
