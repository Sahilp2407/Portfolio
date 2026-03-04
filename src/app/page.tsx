"use client";
import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ReactLenis } from "lenis/react";

// Components
import LoadingScreen from "@/components/LoadingScreen";
import CustomCursor from "@/components/CustomCursor";
import ScrollProgress from "@/components/ScrollProgress";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CursorSpotlight from "@/components/CursorSpotlight";
import ConversionPopup from "@/components/ConversionPopup";

// Sections
import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Skills from "@/sections/Skills";
import Projects from "@/sections/Projects";
import Music from "@/sections/Music";
import GitHubSection from "@/sections/GitHub";
import Timeline from "@/sections/Timeline";
import Contact from "@/sections/Contact";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <ReactLenis root options={{ lerp: 0.1, duration: 1.5, smoothWheel: true }}>
      <AnimatePresence mode="wait">
        {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <CustomCursor />
          <CursorSpotlight />
          <ScrollProgress />
          <Navbar />
          <ConversionPopup />

          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Music />
            <GitHubSection />
            <Timeline />
            <Contact />
          </main>

          <Footer />
        </motion.div>
      )}
    </ReactLenis>
  );
}
