import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import About from "./components/About";
import Process from "./components/Process";
import WhyUs from "./components/WhyUs";
import Testimonials from "./components/Testimonials";
import Gallery from "./components/Gallery";
import FAQ from "./components/FAQ";
import PromoBanner from "./components/PromoBanner";
import Brands from "./components/Brands";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <PromoBanner />
      <Services />
      <About />
      <Process />
      <WhyUs />
      <Testimonials />
      <Gallery />
      <FAQ />
      <Brands />
      <Contact />
      <Footer />
    </main>
  );
}