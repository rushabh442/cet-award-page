import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProductShowcase from "@/components/ProductShowcase";
import Benefits from "@/components/Benefits";
import ScienceStory from "@/components/ScienceStory";
import Stats from "@/components/Stats";
import Footer from "@/components/Footer";

export default function Landing() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <ProductShowcase />
      <Benefits />
      <ScienceStory />
      <Stats />
      <Footer />
    </div>
  );
}
