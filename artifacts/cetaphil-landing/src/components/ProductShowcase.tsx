import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const products = [
  {
    id: "gentle",
    name: "Gentle Skin Cleanser",
    color: "#009CDE",
    bgColor: "rgba(0, 156, 222, 0.1)",
    image: "/images/gentle-cleanser.png",
    desc: "Clinically proven to provide continuous hydration to protect against dryness. Formulated with Micellar Technology that gently yet effectively removes dirt, makeup and impurities."
  },
  {
    id: "oily",
    name: "Oily Skin Cleanser",
    color: "#4CAF50",
    bgColor: "rgba(76, 175, 80, 0.1)",
    image: "/images/oily-cleanser.png",
    desc: "Clinically proven to deep clean by removing dirt, excess oils and makeup without leaving skin dry or tight. Specially formulated with a dermatologist backed blend of Niacinamide."
  },
  {
    id: "radiance",
    name: "Bright Healthy Radiance",
    color: "#8B5CF6",
    bgColor: "rgba(139, 92, 246, 0.1)",
    image: "/images/radiance-cleanser.png",
    desc: "A gentle cleanser that washes away dullness for a vibrant, radiant skin. Featuring GentleBright Technology with sea daffodil and niacinamide to even out skin tone."
  }
];

export default function ProductShowcase() {
  const [activeProduct, setActiveProduct] = useState(products[0]);

  return (
    <section id="products" className="py-24 relative overflow-hidden bg-white" data-testid="product-showcase">
      <motion.div 
        className="absolute inset-0 pointer-events-none transition-colors duration-1000 ease-in-out"
        style={{ backgroundColor: activeProduct.bgColor }}
      />
      
      <div className="container relative mx-auto px-6 z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Precision Formulations</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Tailored cleansing solutions for every skin type, backed by dermatological science.</p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {products.map((product) => (
            <button
              key={product.id}
              onClick={() => setActiveProduct(product)}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                activeProduct.id === product.id 
                  ? "bg-foreground text-background shadow-lg" 
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
              data-testid={`tab-${product.id}`}
            >
              {product.name}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          <div className="relative h-[400px] md:h-[600px] flex items-center justify-center">
            <motion.div
              className="absolute w-[80%] h-[80%] rounded-full blur-[100px] opacity-40 transition-colors duration-1000"
              style={{ backgroundColor: activeProduct.color }}
            />
            <AnimatePresence mode="wait">
              <motion.img
                key={activeProduct.id}
                src={activeProduct.image}
                alt={activeProduct.name}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 max-h-full object-contain drop-shadow-2xl"
              />
            </AnimatePresence>
          </div>

          <div>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProduct.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <h3 className="text-3xl md:text-4xl font-bold mb-6" style={{ color: activeProduct.color }}>
                  {activeProduct.name}
                </h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {activeProduct.desc}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
