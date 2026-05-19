import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

function Counter({ from, to, duration, suffix = "" }: { from: number, to: number, duration: number, suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [value, setValue] = useState(from);

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const animate = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / (duration * 1000), 1);
      
      // ease out expo
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setValue(Math.floor(from + (to - from) * easeOut));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, from, to, duration]);

  return <span ref={ref}>{value}{suffix}</span>;
}

export default function Stats() {
  return (
    <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden" data-testid="stats-section">
      <div className="absolute inset-0 opacity-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="container relative z-10 mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center">
          
          <div className="flex flex-col items-center">
            <h4 className="text-5xl md:text-6xl font-bold mb-2 tracking-tighter drop-shadow-md">
              <Counter from={0} to={50} duration={2} suffix="+" />
            </h4>
            <p className="text-primary-foreground/80 font-medium">Years of Trust</p>
          </div>

          <div className="flex flex-col items-center">
            <h4 className="text-5xl md:text-6xl font-bold mb-2 tracking-tighter drop-shadow-md">
              <Counter from={0} to={30} duration={2} suffix="+" />
            </h4>
            <p className="text-primary-foreground/80 font-medium">Countries</p>
          </div>

          <div className="flex flex-col items-center">
            <h4 className="text-5xl md:text-6xl font-bold mb-2 tracking-tighter drop-shadow-md">
              #<Counter from={10} to={1} duration={2} />
            </h4>
            <p className="text-primary-foreground/80 font-medium">Recommended</p>
          </div>

          <div className="flex flex-col items-center">
            <h4 className="text-5xl md:text-6xl font-bold mb-2 tracking-tighter drop-shadow-md">
              <Counter from={100} to={0} duration={2} />
            </h4>
            <p className="text-primary-foreground/80 font-medium">Harsh Chemicals</p>
          </div>

        </div>
      </div>
    </section>
  );
}
