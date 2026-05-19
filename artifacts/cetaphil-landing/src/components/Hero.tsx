import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const { left, top, width, height } = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - left) / width - 0.5;
      const y = (e.clientY - top) / height - 0.5;
      setMousePosition({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const headline = "Gentle Care. Healthy Skin Every Day.";
  const words = headline.split(" ");

  return (
    <section 
      ref={containerRef}
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden bg-[#F7FAFC]"
      data-testid="hero-section"
    >
      {/* Background Mesh */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: `radial-gradient(circle at ${50 + mousePosition.x * 20}% ${50 + mousePosition.y * 20}%, rgba(0, 156, 222, 0.08) 0%, transparent 50%),
                     conic-gradient(from 0deg at 50% 50%, rgba(76, 201, 240, 0.05) 0deg, transparent 60deg, rgba(0, 156, 222, 0.05) 120deg, transparent 180deg)`,
      }} />

      {/* Floating Particles */}
      {Array.from({ length: 15 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-primary/20 blur-[1px]"
          initial={{ 
            x: Math.random() * window.innerWidth, 
            y: Math.random() * window.innerHeight 
          }}
          animate={{
            y: [null, Math.random() * -100 - 50],
            opacity: [0, 1, 0]
          }}
          transition={{
            duration: Math.random() * 5 + 5,
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 5
          }}
        />
      ))}

      <div className="container relative z-10 mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="text-center md:text-left mt-20 md:mt-0">
          <motion.div className="flex flex-wrap justify-center md:justify-start gap-x-3 gap-y-2 mb-6">
            {words.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground"
              >
                {word}
              </motion.span>
            ))}
          </motion.div>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="text-lg md:text-xl text-muted-foreground mb-10 max-w-lg mx-auto md:mx-0"
          >
            Clinical precision meets premium elegance. Discover the dermatologist-trusted formula for sensitive skin.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.4 }}
          >
            <a href="#products" className="inline-flex items-center justify-center px-8 py-4 text-sm font-medium transition-colors bg-primary text-white rounded-full hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2" data-testid="hero-cta">
              Explore Formulations
            </a>
          </motion.div>
        </div>

        <motion.div 
          style={{ y }}
          className="relative flex justify-center items-center h-[50vh] md:h-[80vh]"
        >
          {/* Ambient Glow */}
          <motion.div 
            className="absolute w-64 h-64 md:w-96 md:h-96 rounded-full bg-primary/30 blur-[80px]"
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.5, 0.8, 0.5]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />

          <motion.img
            src="/images/hero-bottle.png"
            alt="Cetaphil Gentle Skin Cleanser"
            className="relative z-10 max-h-[110%] w-auto object-contain drop-shadow-2xl"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ 
              opacity: 1, 
              scale: 1,
              x: mousePosition.x * -20,
              y: mousePosition.y * -20,
            }}
            transition={{ 
              opacity: { duration: 1 },
              scale: { duration: 1, ease: [0.16, 1, 0.3, 1] },
              x: { type: "spring", stiffness: 50, damping: 20 },
              y: { type: "spring", stiffness: 50, damping: 20 }
            }}
            data-testid="hero-image"
          />
          
          <motion.div
            className="absolute inset-0 z-20 pointer-events-none"
            animate={{
              y: [0, -15, 0]
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </motion.div>
      </div>
    </section>
  );
}
