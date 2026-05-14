import Hero from "../components/Hero";
import Featured from "../components/Featured";
import Heritage from "../components/Heritage";
import CuratedChoice from "../components/CuratedChoice";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";
import Featured from "../components/Featured";
import Heritage from "../components/Heritage";
import CuratedChoice from "../components/CuratedChoice";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="bg-background text-on-surface selection:bg-primary selection:text-black">
      <Hero />
      <Featured />
      <Heritage />
      <CuratedChoice />
      <Testimonials />
      <Footer />
    </div>
  );
}
