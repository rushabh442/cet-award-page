import { motion } from "framer-motion";
import { Link } from "wouter";

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 md:py-6 bg-white/70 backdrop-blur-md border-b border-white/20"
      data-testid="navbar"
    >
      <Link href="/">
        <span className="text-primary font-bold text-2xl tracking-tight cursor-pointer" data-testid="navbar-logo">Cetaphil</span>
      </Link>
      
      <div className="hidden md:flex items-center space-x-8">
        <a href="#products" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors" data-testid="nav-products">Products</a>
        <a href="#benefits" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors" data-testid="nav-benefits">Benefits</a>
        <a href="#science" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors" data-testid="nav-science">Science</a>
      </div>

      <div className="md:hidden">
        {/* Mobile menu could go here, omitting for simplicity of landing page if not requested */}
      </div>
    </motion.nav>
  );
}
