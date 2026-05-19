import { motion } from "framer-motion";
import { ShieldCheck, Droplets, Droplet, Feather, Leaf, Stethoscope } from "lucide-react";

const benefits = [
  {
    icon: Stethoscope,
    title: "Dermatologist Recommended",
    desc: "Trusted by skincare professionals worldwide for sensitive skin care."
  },
  {
    icon: Droplet,
    title: "Soap Free Formula",
    desc: "Gently cleanses without stripping the skin of its natural protective oils."
  },
  {
    icon: Droplets,
    title: "Hydrating Cleansing",
    desc: "Clinically proven to provide continuous hydration to protect against dryness."
  },
  {
    icon: Feather,
    title: "Sensitive Skin Friendly",
    desc: "Specially formulated to be non-irritating and soothing for delicate skin."
  },
  {
    icon: ShieldCheck,
    title: "Maintains Skin Barrier",
    desc: "Defends against 5 signs of skin sensitivity including a weakened skin barrier."
  },
  {
    icon: Leaf,
    title: "Non-Comedogenic",
    desc: "Carefully designed formula that won't clog pores or cause breakouts."
  }
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
};

export default function Benefits() {
  return (
    <section id="benefits" className="py-24 bg-zinc-50 relative" data-testid="benefits-section">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 text-foreground">Clinically Proven Benefits</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Defends against 5 signs of skin sensitivity: dryness, irritation, roughness, tightness, and a weakened skin barrier.</p>
        </div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {benefits.map((benefit, i) => (
            <motion.div
              key={i}
              variants={item}
              className="group relative bg-white/60 backdrop-blur-xl border border-white/40 p-8 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl pointer-events-none" />
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <benefit.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground">{benefit.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{benefit.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
