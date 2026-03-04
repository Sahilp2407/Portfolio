"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Volume2, VolumeX } from "lucide-react";
import { useSoundContext } from "@/context/SoundContext";

const navItems = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Music", href: "#music" },
    { label: "GitHub", href: "#github" },
    { label: "Timeline", href: "#timeline" },
    { label: "Contact", href: "#contact" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const { isMuted, toggleMute, playHover, playClick } = useSoundContext();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <motion.nav
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    right: 0,
                    zIndex: 1000,
                    padding: scrolled ? "12px 0" : "20px 0",
                    background: scrolled ? "rgba(5,5,5,0.85)" : "transparent",
                    backdropFilter: scrolled ? "blur(20px)" : "none",
                    borderBottom: scrolled ? "1px solid rgba(255,255,255,0.05)" : "none",
                    transition: "all 0.4s ease",
                }}
            >
                <div style={{
                    maxWidth: "1280px",
                    margin: "0 auto",
                    padding: "0 24px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                }}>
                    {/* Logo */}
                    <a href="#" style={{ textDecoration: "none" }} onClick={playClick}>
                        <span style={{
                            fontFamily: "Bebas Neue, cursive",
                            fontSize: "1.5rem",
                            letterSpacing: "0.1em",
                            background: "linear-gradient(135deg, #00C9A7, #6C5CE7, #FF007A)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            backgroundClip: "text",
                        }}>
                            SAHIL.DEV
                        </span>
                    </a>

                    {/* Desktop Nav */}
                    <div style={{ display: "flex", alignItems: "center", gap: "32px" }} className="desktop-nav">
                        {navItems.map((item) => (
                            <a
                                key={item.label}
                                href={item.href}
                                onMouseEnter={playHover}
                                onClick={playClick}
                                style={{
                                    fontFamily: "Orbitron, sans-serif",
                                    fontSize: "0.65rem",
                                    letterSpacing: "0.2em",
                                    textTransform: "uppercase",
                                    color: "rgba(255,255,255,0.5)",
                                    textDecoration: "none",
                                    transition: "color 0.2s",
                                    cursor: "none",
                                }}
                                onMouseOver={(e) => { (e.target as HTMLElement).style.color = "#00C9A7"; }}
                                onMouseOut={(e) => { (e.target as HTMLElement).style.color = "rgba(255,255,255,0.5)"; }}
                            >
                                {item.label}
                            </a>
                        ))}

                        {/* Sound Toggle */}
                        <button
                            onClick={() => { toggleMute(); playClick(); }}
                            onMouseEnter={playHover}
                            style={{
                                background: "rgba(255,255,255,0.05)",
                                border: "1px solid rgba(255,255,255,0.1)",
                                borderRadius: "10px",
                                width: "40px",
                                height: "40px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                color: isMuted ? "rgba(255,255,255,0.3)" : "#00C9A7",
                                cursor: "none",
                                transition: "all 0.3s ease",
                            }}
                        >
                            {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                        </button>

                        <a href="/hire-me" className="btn-primary"
                            onMouseEnter={playHover}
                            onClick={playClick}
                            style={{ padding: "10px 20px", fontSize: "0.65rem" }}>
                            Hire Me
                        </a>
                    </div>

                    {/* Mobile hamburger */}
                    <button
                        onClick={() => { setMenuOpen(!menuOpen); playClick(); }}
                        className="mobile-menu-btn"
                        style={{
                            background: "none",
                            border: "none",
                            color: "white",
                            cursor: "none",
                            padding: "8px",
                        }}
                    >
                        {menuOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>
            </motion.nav>

            {/* Mobile fullscreen menu */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: "100%" }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: "100%" }}
                        transition={{ type: "tween", duration: 0.3 }}
                        style={{
                            position: "fixed",
                            inset: 0,
                            zIndex: 999,
                            background: "rgba(5,5,5,0.97)",
                            backdropFilter: "blur(30px)",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: "28px",
                        }}
                    >
                        {navItems.map((item) => (
                            <a
                                key={item.label}
                                href={item.href}
                                onMouseEnter={playHover}
                                onClick={() => { setMenuOpen(false); playClick(); }}
                                style={{
                                    fontFamily: "Bebas Neue, cursive",
                                    fontSize: "2.5rem",
                                    letterSpacing: "0.1em",
                                    background: "linear-gradient(135deg, #00C9A7, #6C5CE7, #FF007A)",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    backgroundClip: "text",
                                    textDecoration: "none",
                                    cursor: "none",
                                }}
                            >
                                {item.label}
                            </a>
                        ))}

                        {/* Sound Toggle Mobile */}
                        <button
                            onClick={() => { toggleMute(); playClick(); }}
                            style={{
                                background: "rgba(255,255,255,0.05)",
                                border: "1px solid rgba(255,255,255,0.1)",
                                borderRadius: "100px",
                                padding: "16px 32px",
                                display: "flex",
                                alignItems: "center",
                                gap: "12px",
                                color: isMuted ? "rgba(255,255,255,0.3)" : "#00C9A7",
                                cursor: "none",
                                fontFamily: "Orbitron, sans-serif",
                                fontSize: "0.8rem",
                            }}
                        >
                            {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                            {isMuted ? "SOUND OFF" : "SOUND ON"}
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>

            <style jsx global>{`
        .desktop-nav { display: flex !important; }
        .mobile-menu-btn { display: none !important; }
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
        </>
    );
}
