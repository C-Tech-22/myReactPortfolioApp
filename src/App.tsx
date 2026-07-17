import About from "./componet/About";
import Contact from "./componet/Contact";
import Footer from "./componet/Footer";
import Hero from "./componet/Hero";
import Navbar from "./componet/Navbar";
import Portfolio from "./componet/Portfolio";
import Pricing from "./componet/Pricing";
import Services from "./componet/Services";
import Testimonial from "./componet/Testimonials";

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <Pricing />
      <Testimonial />
      <Contact />
      <Footer />
    </>
  );
}
