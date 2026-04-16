import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { Section } from './Section';

interface Project {
  id: number;
  title: string;
  summary: string;
  tags: string[];
  problem: string;
  solution: string;
  result: string;
  accent: [string, string];
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Neural Dialogue Engine',
    summary: 'Context-aware assistant that preserves long-horizon memory and narrative continuity.',
    tags: ['Python', 'Transformers', 'Vector DB', 'React'],
    problem: 'Conversation systems collapse context in long sessions.',
    solution: 'Memory-ranked retrieval plus adaptive prompt orchestration.',
    result: 'Context loss reduced by 61% and engagement time increased by 2.3x.',
    accent: ['#00d4ff', '#7c3aed'],
  },
  {
    id: 2,
    title: 'Autonomous Vision Pipeline',
    summary: 'Realtime detection stack optimized for edge compute under noisy conditions.',
    tags: ['PyTorch', 'OpenCV', 'C++', 'FastAPI'],
    problem: 'Existing detection pipelines were too heavy and unstable.',
    solution: 'Quantized model path with confidence calibration and temporal smoothing.',
    result: '43 FPS edge throughput and 37% better low-light stability.',
    accent: ['#22d3ee', '#b026ff'],
  },
  {
    id: 3,
    title: 'Cinematic Portfolio System',
    summary: 'Portfolio as a premium product experience with narrative transitions.',
    tags: ['React', 'GSAP', 'Framer Motion', 'Three.js'],
    problem: 'Generic portfolios fail to communicate craft depth and systems thinking.',
    solution: 'Narrative-first UX with controlled section choreography and motion language.',
    result: 'Improved first-impression retention and recruiter interaction time.',
    accent: ['#8fd7ff', '#b026ff'],
  },
  {
    id: 4,
    title: 'Realtime Collaboration Fabric',
    summary: 'Low-latency collaborative workspace with conflict-safe multi-user editing.',
    tags: ['Node.js', 'WebSocket', 'Redis', 'React'],
    problem: 'Concurrent edits produced sync drift and frequent conflicts.',
    solution: 'Operational transforms with buffered channel reconciliation.',
    result: 'Conflict rate reduced by 52% and latency stabilized near 48ms.',
    accent: ['#22c55e', '#00d4ff'],
  },
  {
    id: 5,
    title: 'Predictive Finance Intelligence',
    summary: 'Forecasting dashboard with explainable model output and scenario analysis.',
    tags: ['TypeScript', 'D3', 'Python', 'PostgreSQL'],
    problem: 'Dashboards were descriptive but not predictive.',
    solution: 'Realtime signals with explainable recommendation layer.',
    result: 'Proactive decisions improved by 34% with transparent confidence windows.',
    accent: ['#38bdf8', '#f472b6'],
  },
  {
    id: 6,
    title: 'Adaptive Learning Platform',
    summary: 'Behavior-driven learning flow that reorders modules dynamically.',
    tags: ['React', 'Python', 'TensorFlow', 'Firebase'],
    problem: 'Static learning paths lowered retention across mixed skill levels.',
    solution: 'Adaptive sequencing from confidence, pace, and retention signals.',
    result: 'Completion rates increased by 28% and scores by 19%.',
    accent: ['#f59e0b', '#7c3aed'],
  },
];

const getCardBackground = (accent: [string, string]) =>
  `linear-gradient(160deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 45%, rgba(255,255,255,0.02) 100%), radial-gradient(circle at 20% 20%, ${accent[0]}33 0%, transparent 58%), radial-gradient(circle at 85% 85%, ${accent[1]}2b 0%, transparent 60%)`;

export const Projects: React.FC = () => {
  const orbitRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const selectedId = selectedProject?.id ?? null;

  useEffect(() => {
    if (!orbitRef.current) {
      return;
    }

    const radius = 300;
    const rotation = { angle: 0, speed: 0.1 };

    const context = gsap.context(() => {
      const updateCards = () => {
        const cardCount = projects.length;
        if (cardCount === 0) {
          return;
        }

        const step = 360 / cardCount;

        projects.forEach((project, index) => {
          const card = cardRefs.current[index];
          if (!card) {
            return;
          }

          const angleDeg = rotation.angle + index * step;
          const angle = (angleDeg * Math.PI) / 180;

          const x = Math.sin(angle) * radius;
          const z = Math.cos(angle) * radius;
          const y = gsap.utils.mapRange(-radius, radius, 16, -18, z);
          const baseScale = gsap.utils.mapRange(-radius, radius, 0.72, 1.06, z);
          const baseOpacity = gsap.utils.mapRange(-radius, radius, 0.38, 1, z);
          const rotateY = gsap.utils.mapRange(-radius, radius, 16, -16, x);

          const isHovered = hoveredId === project.id;
          const isSelected = selectedId === project.id;

          const frontBoost = isSelected ? 140 : 0;
          const hoverBoost = isHovered ? 0.05 : 0;
          const dimmed = selectedId !== null && !isSelected;

          gsap.set(card, {
            x,
            y,
            z: z + frontBoost,
            rotateY,
            scale: baseScale + hoverBoost,
            opacity: dimmed ? baseOpacity * 0.3 : baseOpacity,
            zIndex: Math.round(gsap.utils.mapRange(-radius, radius, 2, 120, z + frontBoost)),
            boxShadow: isHovered || isSelected ? '0 0 28px rgba(0, 212, 255, 0.24)' : 'none',
          });
        });
      };

      const tickerUpdate = () => {
        rotation.angle = (rotation.angle + rotation.speed) % 360;
        updateCards();
      };

      const speedTween = gsap.to(rotation, {
        speed: hoveredId ? 0.03 : 0.1,
        duration: 0.8,
        ease: 'power2.out',
      });

      updateCards();
      gsap.ticker.add(tickerUpdate);

      return () => {
        speedTween.kill();
        gsap.ticker.remove(tickerUpdate);
      };
    }, orbitRef);

    return () => {
      context.revert();
    };
  }, [hoveredId, selectedId]);

  const selectedDetails = useMemo(() => {
    if (!selectedProject) {
      return null;
    }

    return (
      <div className="fixed inset-0 z-[95] flex items-center justify-center bg-black/78 px-4 backdrop-blur-sm">
        <div className="w-full max-w-4xl rounded-3xl border border-white/12 bg-[#0a0a0a] p-7 md:p-10">
          <div className="flex items-start justify-between gap-6">
            <div>
              <p className="text-[10px] uppercase tracking-[0.34em] text-white/35">Selected Work</p>
              <h3 className="mt-4 text-3xl font-space-grotesk text-white/92 md:text-5xl">
                {selectedProject.title}
              </h3>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">
                {selectedProject.summary}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              className="rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 text-xs uppercase tracking-[0.24em] text-white/72 transition hover:bg-white/[0.08]"
            >
              Close
            </button>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <article className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
              <p className="text-[11px] uppercase tracking-[0.3em] text-white/35">Problem</p>
              <p className="mt-3 text-sm leading-relaxed text-white/72">{selectedProject.problem}</p>
            </article>
            <article className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
              <p className="text-[11px] uppercase tracking-[0.3em] text-white/35">Solution</p>
              <p className="mt-3 text-sm leading-relaxed text-white/72">{selectedProject.solution}</p>
            </article>
            <article className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
              <p className="text-[11px] uppercase tracking-[0.3em] text-white/35">Result</p>
              <p className="mt-3 text-sm leading-relaxed text-white/72">{selectedProject.result}</p>
            </article>
          </div>

          <div className="mt-7 flex flex-wrap gap-2">
            {selectedProject.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/12 bg-white/[0.03] px-3 py-1 text-xs text-white/78"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }, [selectedProject]);

  return (
    <Section id="projects" title="" className="py-16">
      <div className="relative h-full" ref={orbitRef}>
        <div className="mb-10 text-center">
          <p className="text-[10px] uppercase tracking-[0.38em] text-white/35">Projects</p>
          <h2 className="mt-4 text-5xl font-space-grotesk leading-[0.96] text-white/92 md:text-7xl">Selected Work</h2>
        </div>

        <div className="relative mx-auto h-[58vh] w-full max-w-6xl [perspective:1400px]">
          <div className="pointer-events-none absolute left-1/2 top-1/2 z-[2] -translate-x-1/2 -translate-y-1/2">
            <div className="rounded-full border border-white/12 bg-black/45 px-5 py-3 text-xs uppercase tracking-[0.28em] text-white/62">
              Orbit System
            </div>
          </div>

          {projects.map((project, index) => (
            <button
              key={project.id}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              type="button"
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
              onFocus={() => setHoveredId(project.id)}
              onBlur={() => setHoveredId(null)}
              onClick={() => setSelectedProject(project)}
              className="absolute left-1/2 top-1/2 h-52 w-[18rem] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-white/15 bg-black/45 p-5 text-left backdrop-blur-md transition-colors hover:border-white/30"
              style={{ backgroundImage: getCardBackground(project.accent), transformStyle: 'preserve-3d' }}
            >
              <p className="text-[10px] uppercase tracking-[0.28em] text-white/40">Project {String(index + 1).padStart(2, '0')}</p>
              <h3 className="mt-4 text-xl font-space-grotesk leading-tight text-white/92">{project.title}</h3>
              <p className="mt-3 max-h-12 overflow-hidden text-sm leading-relaxed text-white/70">{project.summary}</p>
            </button>
          ))}
        </div>
      </div>

      {selectedDetails}
    </Section>
  );
};
