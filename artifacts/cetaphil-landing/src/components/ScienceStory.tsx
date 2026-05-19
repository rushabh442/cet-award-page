import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const concepts = [
  {
    label: "01",
    title: "Skin Barrier Protection",
    body: "Our proprietary complex reinforces the skin's natural lipid barrier — the first line of defense against environmental stressors, moisture loss, and irritation.",
    accent: "#009CDE",
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="20" stroke="#009CDE" strokeWidth="2" strokeDasharray="4 3" />
        <circle cx="24" cy="24" r="12" fill="rgba(0,156,222,0.15)" />
        <path d="M24 14 L24 34 M14 24 L34 24" stroke="#009CDE" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "02",
    title: "Hydration Technology",
    body: "Micellar molecules attract and retain moisture throughout the day. Clinically proven to sustain optimal hydration levels without heavy residue or occluding pores.",
    accent: "#4CC9F0",
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <path d="M24 8 C24 8 14 22 14 30 C14 36.627 18.477 42 24 42 C29.523 42 34 36.627 34 30 C34 22 24 8 24 8Z" stroke="#4CC9F0" strokeWidth="2" fill="rgba(76,201,240,0.12)" />
        <path d="M18 30 Q24 24 30 30" stroke="#4CC9F0" strokeWidth="2" strokeLinecap="round" fill="none" />
      </svg>
    ),
  },
  {
    label: "03",
    title: "Gentle Cleansing Science",
    body: "pH-balanced formula matched to healthy skin (5.5) ensures effective cleansing without disrupting the natural acid mantle. Zero harsh surfactants. Zero compromise.",
    accent: "#8B5CF6",
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <rect x="10" y="18" width="28" height="18" rx="4" stroke="#8B5CF6" strokeWidth="2" fill="rgba(139,92,246,0.12)" />
        <path d="M16 18 V14 Q16 10 20 10 H28 Q32 10 32 14 V18" stroke="#8B5CF6" strokeWidth="2" fill="none" />
        <circle cx="24" cy="27" r="3" fill="#8B5CF6" />
      </svg>
    ),
  },
];

function ConceptCard({ concept, index }: { concept: typeof concepts[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      className="group flex flex-col md:flex-row gap-8 items-start p-8 md:p-12 rounded-3xl bg-white/60 backdrop-blur-sm border border-white/60 shadow-sm hover:shadow-xl transition-all duration-500"
      data-testid={`science-card-${index}`}
    >
      <div className="shrink-0">
        <div
          className="w-20 h-20 rounded-2xl flex items-center justify-center"
          style={{ background: `rgba(${concept.accent === "#009CDE" ? "0,156,222" : concept.accent === "#4CC9F0" ? "76,201,240" : "139,92,246"}, 0.08)` }}
        >
          {concept.icon}
        </div>
      </div>

      <div className="flex-1">
        <span className="text-xs font-bold tracking-[0.2em] uppercase mb-3 block" style={{ color: concept.accent }}>
          {concept.label}
        </span>
        <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4 leading-tight">
          {concept.title}
        </h3>
        <p className="text-muted-foreground text-lg leading-relaxed">
          {concept.body}
        </p>

        <div className="mt-6 h-1 w-16 rounded-full transition-all duration-500 group-hover:w-32" style={{ backgroundColor: concept.accent }} />
      </div>
    </motion.div>
  );
}

export default function ScienceStory() {
  const headRef = useRef<HTMLDivElement>(null);
  const headInView = useInView(headRef, { once: true });

  return (
    <section id="science" className="py-24 relative overflow-hidden" data-testid="science-section">
      <div className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 30% 50%, rgba(0,156,222,0.05) 0%, transparent 60%), radial-gradient(ellipse at 70% 80%, rgba(139,92,246,0.05) 0%, transparent 60%)",
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-20"
        >
          <span className="text-xs font-bold tracking-[0.2em] uppercase text-primary mb-4 block">
            The Science Behind It
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-6">
            Engineered for<br />Sensitive Skin
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Three decades of dermatological research distilled into every drop.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-6">
          {concepts.map((concept, i) => (
            <ConceptCard key={concept.label} concept={concept} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
