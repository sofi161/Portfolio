import { useCallback, useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { projects } from "./data/content";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import Work from "./components/Work";
import Skills from "./components/Skills";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import CaseStudy from "./components/CaseStudy";
import CursorAccent from "./components/CursorAccent";
import ResumeModal from "./components/ResumeModal";

function slugFromHash() {
  const match = window.location.hash.match(/^#work\/([a-z0-9-]+)$/);
  return match && projects.some((project) => project.slug === match[1]) ? match[1] : null;
}

export default function App() {
  const [activeSlug, setActiveSlug] = useState(slugFromHash);
  const [resumeOpen, setResumeOpen] = useState(false);

  const openCase = useCallback((slug) => {
    setActiveSlug(slug);
    window.history.pushState(null, "", `#work/${slug}`);
  }, []);

  const closeCase = useCallback(() => {
    setActiveSlug(null);
    if (window.location.hash.startsWith("#work")) {
      window.history.pushState(null, "", "#work");
    }
  }, []);

  const closeResume = useCallback(() => setResumeOpen(false), []);

  useEffect(() => {
    const sync = () => setActiveSlug(slugFromHash());
    window.addEventListener("popstate", sync);
    window.addEventListener("hashchange", sync);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener("hashchange", sync);
    };
  }, []);

  const activeProject = projects.find((project) => project.slug === activeSlug);

  return (
    <>
      <a className="skip-link" href="#home">Skip to content</a>
      <CursorAccent />
      <Nav onResume={() => setResumeOpen(true)} />
      <main>
        <Hero onResume={() => setResumeOpen(true)} />
        <Experience />
        <Work onOpen={openCase} />
        <Skills />
        <Achievements />
        <Contact onResume={() => setResumeOpen(true)} />
      </main>
      <AnimatePresence>
        {activeProject && <CaseStudy key={activeProject.slug} project={activeProject} onClose={closeCase} />}
      </AnimatePresence>
      {resumeOpen && <ResumeModal open={resumeOpen} onClose={closeResume} />}
    </>
  );
}
