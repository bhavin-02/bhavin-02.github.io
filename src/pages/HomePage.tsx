import { motion, useScroll, useTransform } from "motion/react";
import { useNavigate } from "react-router-dom";
import { About } from "../components/About";
import { PageTransition } from "../components/common/primitives";
import { Contact } from "../components/Contact";
import { Experience } from "../components/Experience";
import { Footer } from "../components/Footer";
import { Hero } from "../components/Hero";
import { ModernNavigation } from "../components/ModernNavigation";
import { Projects } from "../components/Projects";
import { Skills } from "../components/Skills";

export function HomePage() {
  const navigate = useNavigate();
  const { scrollYProgress } = useScroll();
  const barOpacity = useTransform(scrollYProgress, [0, 0.012], [0, 1]);

  const handleProjectClick = (projectId: string) => {
    navigate(`/project/${projectId}`);
  };

  return (
    <PageTransition>
      <div className="paper-grain relative min-h-screen bg-paper">
        <motion.div
          style={{ scaleX: scrollYProgress, opacity: barOpacity }}
          className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-accent"
        />

        <ModernNavigation />

        <main>
          <Hero />
          <About />
          <Experience />
          <Projects onProjectClick={handleProjectClick} />
          <Skills />
          <Contact />
        </main>

        <Footer />
      </div>
    </PageTransition>
  );
}
