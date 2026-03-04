"use client";
import { motion } from "framer-motion";
import { Github, Linkedin, Instagram, ArrowUp } from "lucide-react";
import { useState, useEffect } from 'react';
import MiniAvatar from "@/components/MiniAvatar";
import Magnetic from "@/components/Magnetic";

export default function Footer() {
    const [year, setYear] = useState(new Date().getFullYear());

    useEffect(() => {
        setYear(new Date().getFullYear());
    }, []);

    const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

    return (
        <footer style={{ background: "#050505", borderTop: "1px solid rgba(255,255,255,0.05)", padding: "80px 0 40px" }}>
            <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "60px" }} className="footer-top">
                    {/* Brand */}
                    <div style={{ maxWidth: "300px" }}>
                        <Magnetic>
                            <span style={{
                                fontFamily: "Bebas Neue, cursive",
                                fontSize: "2.5rem",
                                letterSpacing: "0.05em",
                                background: "linear-gradient(135deg, #00C9A7, #6C5CE7, #FF007A)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                backgroundClip: "text",
                                display: "inline-block",
                                marginBottom: "16px",
                                cursor: "pointer"
                            }}>
                                SAHIL.DEV
                            </span>
                        </Magnetic>
                        <p style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.85rem", lineHeight: 1.6 }}>
                            Digital Architect and Full Stack Developer creating cinematic web experiences.
                        </p>
                    </div>

                    {/* Links Grid */}
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "60px" }} className="footer-links">
                        <div>
                            <h5 style={{ fontFamily: "Orbitron, sans-serif", fontSize: "0.65rem", letterSpacing: "0.3em", color: "#fff", textTransform: "uppercase", marginBottom: "20px", opacity: 0.5 }}>Explore</h5>
                            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                                {["About", "Skills", "Projects", "Timeline"].map(link => (
                                    <Magnetic key={link}>
                                        <a href={`#${link.toLowerCase()}`} style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.85rem", textDecoration: "none", transition: "color 0.3s", display: "inline-block" }}>{link}</a>
                                    </Magnetic>
                                ))}
                            </div>
                        </div>
                        <div>
                            <h5 style={{ fontFamily: "Orbitron, sans-serif", fontSize: "0.65rem", letterSpacing: "0.3em", color: "#fff", textTransform: "uppercase", marginBottom: "20px", opacity: 0.5 }}>Connect</h5>
                            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                                <Magnetic><a href="https://github.com/Sahilp2407" target="_blank" rel="noopener noreferrer" style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.85rem", textDecoration: "none", transition: "color 0.3s", display: "inline-block" }}>GitHub</a></Magnetic>
                                <Magnetic><a href="https://www.linkedin.com/in/sahil-pandey-7508b6317" target="_blank" rel="noopener noreferrer" style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.85rem", textDecoration: "none", transition: "color 0.3s", display: "inline-block" }}>LinkedIn</a></Magnetic>
                                <Magnetic><a href="https://www.instagram.com/isthat__sahil/" target="_blank" rel="noopener noreferrer" style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.85rem", textDecoration: "none", transition: "color 0.3s", display: "inline-block" }}>Instagram</a></Magnetic>
                            </div>
                        </div>
                        <div>
                            <h5 style={{ fontFamily: "Orbitron, sans-serif", fontSize: "0.65rem", letterSpacing: "0.3em", color: "#fff", textTransform: "uppercase", marginBottom: "20px", opacity: 0.5 }}>Status</h5>
                            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                                <span style={{ color: "#00C9A7", fontSize: "0.75rem", fontFamily: "Orbitron", letterSpacing: "0.1em" }}>● READY_TO_BUILD</span>
                                <span style={{ color: "rgba(255,255,255,0.25)", fontSize: "0.75rem" }}>v2.4.0-stable</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: "40px", display: "flex", justifyContent: "space-between", alignItems: "center" }} className="footer-bottom">
                    <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
                        <p style={{ color: "rgba(255,255,255,0.2)", fontSize: "0.7rem", fontFamily: "Orbitron, sans-serif", letterSpacing: "0.05em" }}>
                            © {year} SAHIL PANDEY // CRAFTED WITH PRECISION
                        </p>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
                        <div style={{ display: "flex", gap: "16px" }}>
                            <Magnetic><a href="https://github.com/Sahilp2407" target="_blank" rel="noopener noreferrer" style={{ color: "rgba(255,255,255,0.2)", transition: "color 0.3s", display: "inline-block" }}><Github size={20} /></a></Magnetic>
                            <Magnetic><a href="https://www.linkedin.com/in/sahil-pandey-7508b6317" target="_blank" rel="noopener noreferrer" style={{ color: "rgba(255,255,255,0.2)", transition: "color 0.3s", display: "inline-block" }}><Linkedin size={20} /></a></Magnetic>
                            <Magnetic><a href="https://www.instagram.com/isthat__sahil/" target="_blank" rel="noopener noreferrer" style={{ color: "rgba(255,255,255,0.2)", transition: "color 0.3s", display: "inline-block" }}><Instagram size={20} /></a></Magnetic>
                        </div>

                        <Magnetic>
                            <button
                                onClick={scrollToTop}
                                style={{
                                    width: "50px",
                                    height: "50px",
                                    borderRadius: "16px",
                                    background: "rgba(255,255,255,0.03)",
                                    border: "1px solid rgba(255,255,255,0.08)",
                                    color: "#fff",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    cursor: "pointer",
                                    transition: "all 0.3s ease"
                                }}
                                onMouseEnter={e => e.currentTarget.style.borderColor = "#00C9A7"}
                                onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"}
                            >
                                <ArrowUp size={20} />
                            </button>
                        </Magnetic>
                    </div>
                </div>

            </div>

            <style jsx global>{`
        @media (max-width: 800px) {
          .footer-top { flex-direction: column !important; gap: 48px !important; }
          .footer-top > div:first-child { max-width: 100% !important; }
          .footer-links { grid-template-columns: repeat(2, 1fr) !important; width: 100%; gap: 32px !important; }
          .footer-bottom { flex-direction: column-reverse !important; gap: 24px !important; text-align: center; }
        }
      `}</style>
        </footer>
    );
}
