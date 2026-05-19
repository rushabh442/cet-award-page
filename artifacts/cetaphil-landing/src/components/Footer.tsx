import { motion } from "framer-motion";
import { Instagram, Facebook, Twitter } from "lucide-react";

const productLinks = [
  "Gentle Skin Cleanser",
  "Oily Skin Cleanser",
  "Bright Healthy Radiance",
  "Moisturizing Cream",
  "Hydrating Eye Gel Cream",
];

const philosophyLinks = [
  "Gentle Care Commitment",
  "Dermatologist Partnership",
  "Skin Barrier Science",
  "Clinical Research",
  "Sustainability",
];

export default function Footer() {
  return (
    <footer className="bg-foreground text-background pt-20 pb-10" data-testid="footer">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <span className="text-2xl font-bold tracking-tight text-white block mb-4">Cetaphil</span>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              Over 50 years of gentle care, trusted by dermatologists and sensitive skin worldwide.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors duration-300" data-testid="social-instagram" aria-label="Instagram">
                <Instagram className="w-4 h-4 text-white" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors duration-300" data-testid="social-facebook" aria-label="Facebook">
                <Facebook className="w-4 h-4 text-white" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors duration-300" data-testid="social-twitter" aria-label="Twitter">
                <Twitter className="w-4 h-4 text-white" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold tracking-widest uppercase text-white/40 mb-6">Products</h4>
            <ul className="space-y-3">
              {productLinks.map((link) => (
                <li key={link}>
                  <a href="#products" className="text-white/60 text-sm hover:text-white transition-colors duration-200">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold tracking-widest uppercase text-white/40 mb-6">Philosophy</h4>
            <ul className="space-y-3">
              {philosophyLinks.map((link) => (
                <li key={link}>
                  <a href="#science" className="text-white/60 text-sm hover:text-white transition-colors duration-200">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold tracking-widest uppercase text-white/40 mb-6">Our Promise</h4>
            <blockquote className="border-l-2 border-primary pl-4">
              <p className="text-white/60 text-sm leading-relaxed italic">
                "Gentle on skin. Trusted by science. Dermatologist recommended for over half a century."
              </p>
            </blockquote>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            &copy; {new Date().getFullYear()} Galderma Laboratories. All rights reserved. Cetaphil is a registered trademark.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-white/30 text-xs hover:text-white/60 transition-colors">Privacy Policy</a>
            <a href="#" className="text-white/30 text-xs hover:text-white/60 transition-colors">Terms of Use</a>
            <a href="#" className="text-white/30 text-xs hover:text-white/60 transition-colors">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
