import { useEffect } from "react";
import { motion, useScroll, useSpring, useReducedMotion } from "framer-motion";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    if (sessionStorage.getItem("scroll_to_projects") === "true") {
      sessionStorage.removeItem("scroll_to_projects");
      // Short delay to ensure sections are rendered and layouts are stable before scrolling
      setTimeout(() => {
        const element = document.getElementById("projects");
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 120);
    }
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      {!reduce && (
        <motion.div
          aria-hidden="true"
          className="fixed top-0 left-0 right-0 h-[2px] bg-primary z-[100] origin-left"
          style={{ scaleX }}
        />
      )}
      <Nav />
      <main className="flex-grow">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Services />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
