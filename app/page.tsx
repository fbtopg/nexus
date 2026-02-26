import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero
        name="Geonu (Andan) Bae"
        title="Marketing Strategist & Builder"
        tagline="Hands-on strategic leader passionate about crafting impactful user-centric products and implementing effective digital marketing strategies, with a strong command of SEO and data analytics."
        location="Gangnam, Seoul"
        ctaPrimary={{ label: "View My Work", href: "#experience" }}
        ctaSecondary={{ label: "Get in Touch", href: "#contact" }}
      />
      <Stats />
      <Experience />
      <Skills />
      <Projects />
      <Certifications />
      <Contact />
      <Footer name="Geonu Bae" year={2026} />
    </>
  );
}
