"use client";
import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import dynamic from "next/dynamic";
import { Github, Linkedin, Instagram, ChevronDown, Play, Pause, Mail, Sparkles } from "lucide-react";
import { DecryptText } from "@/components/DecryptText";
import InteractiveAvatar from "@/components/InteractiveAvatar";
import CyberHUD from "@/components/CyberHUD";
import Magnetic from "@/components/Magnetic";
import { useSoundContext } from "@/context/SoundContext";

const HeroCanvas = dynamic(() => import("@/components/HeroCanvas"), { ssr: false });

export default function Hero() {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const { playHover, playClick, isPlaying, setIsPlaying } = useSoundContext();

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setMousePos({
                x: (e.clientX / window.innerWidth - 0.5) * 2,
                y: (e.clientY / window.innerHeight - 0.5) * 2,
            });
        };
        window.addEventListener("mousemove", handleMouseMove);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
        };
    }, []);

    const togglePlay = () => {
        setIsPlaying(!isPlaying);
        playClick();
    };

    return (
        <section
            id="hero"
            className="grid-bg"
            style={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
                overflow: "hidden",
            }}
        >
            {/* 3D Canvas */}
            <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
                <HeroCanvas />
            </div>

            {/* NEON STAGE & FOG */}
            <div style={{
                position: "absolute",
                bottom: 0,
                width: "100%",
                height: "30vh",
                background: "linear-gradient(to top, #00C9A7 0%, transparent 100%)",
                opacity: 0.05,
                zIndex: 1,
                pointerEvents: "none"
            }} />

            <div style={{
                position: "absolute",
                bottom: "-100px",
                left: "50%",
                transform: "translateX(-50%)",
                width: "120%",
                height: "200px",
                background: "radial-gradient(ellipse at center, rgba(0,201,167,0.15), transparent 70%)",
                filter: "blur(50px)",
                zIndex: 2,
                pointerEvents: "none"
            }} />

            {/* Dark edge vignette */}
            <div style={{
                position: "absolute",
                inset: 0,
                zIndex: 1,
                background: "radial-gradient(ellipse at center, transparent 40%, #050505 100%)",
                pointerEvents: "none",
            }} />

            {/* MAIN CONTENT */}
            <CyberHUD />
            <div style={{
                position: "relative",
                zIndex: 10,
                maxWidth: "1280px",
                margin: "0 auto",
                padding: "100px 24px 60px",
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: "60px",
                width: "100%",
            }} className="hero-inner">
                {/* Left: Text Content */}
                <div style={{ flex: 1 }}>
                    {/* Available badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "8px",
                            background: "rgba(0,201,167,0.08)",
                            border: "1px solid rgba(0,201,167,0.25)",
                            borderRadius: "100px",
                            padding: "8px 18px",
                            marginBottom: "28px",
                        }}
                    >
                        <div style={{
                            width: "8px",
                            height: "8px",
                            borderRadius: "50%",
                            background: "#00C9A7",
                            boxShadow: "0 0 10px #00C9A7",
                            animation: "pulse 2s ease-in-out infinite",
                        }} />
                        <span style={{
                            fontFamily: "Orbitron, sans-serif",
                            fontSize: "0.65rem",
                            letterSpacing: "0.3em",
                            textTransform: "uppercase",
                            color: "#00C9A7",
                            display: "flex",
                            alignItems: "center",
                            gap: "8px"
                        }}>
                            <Sparkles size={10} />
                            <DecryptText text="AVAILABLE FOR WORK" />
                        </span>
                    </motion.div>

                    {/* Name */}
                    <div style={{ marginBottom: "20px" }}>
                        <motion.h1
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                            className={`glitch ${isPlaying ? "glow-green" : ""}`}
                            style={{
                                fontFamily: "Bebas Neue, cursive",
                                fontSize: "clamp(4.5rem, 12vw, 9rem)",
                                lineHeight: 0.8,
                                letterSpacing: "-0.01em",
                                color: "#ffffff",
                                margin: 0,
                                textTransform: "uppercase"
                            }}
                        >
                            SAHIL
                        </motion.h1>
                        <motion.h1
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            style={{
                                fontFamily: "Bebas Neue, cursive",
                                fontSize: "clamp(4.5rem, 12vw, 9rem)",
                                lineHeight: 0.8,
                                letterSpacing: "-0.01em",
                                margin: 0,
                                textTransform: "uppercase",
                                background: "linear-gradient(to right, #00C9A7, #6C5CE7, #FF007A)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                backgroundClip: "text",
                            }}
                        >
                            PANDEY
                        </motion.h1>
                    </div>

                    {/* Type Animation */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                        style={{
                            fontFamily: "Orbitron, sans-serif",
                            fontSize: "clamp(0.8rem, 2vw, 1.1rem)",
                            minHeight: "36px",
                            marginBottom: "20px",
                        }}
                    >
                        <TypeAnimation
                            sequence={[
                                "FULL STACK DEVELOPER", 2000,
                                "AI BUILDER", 2000,
                                "UI/UX DESIGNER", 2000,
                                "RAPPER 🎤", 2000,
                                "CREATING DIGITAL EXPERIENCES", 2000,
                            ]}
                            wrapper="span"
                            speed={50}
                            repeat={Infinity}
                            style={{ color: "#00C9A7" }}
                            className="glow-green"
                        />
                    </motion.div>

                    {/* Description */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8 }}
                        style={{
                            color: "rgba(255,255,255,0.45)",
                            maxWidth: "480px",
                            marginBottom: "32px",
                            lineHeight: 1.7,
                            fontSize: "0.9rem",
                        }}
                    >
                        BTech CSE @ ITM Skills University. Building futuristic digital products where{" "}
                        <span style={{ color: "#00C9A7" }}>code meets culture</span>.{" "}
                        Hackathon runner-up. Music maker.
                    </motion.p>

                    {/* Equalizer */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.9 }}
                        style={{
                            display: "flex",
                            alignItems: "flex-end",
                            gap: "4px",
                            height: "32px",
                            marginBottom: "36px",
                        }}
                    >
                        {[...Array(10)].map((_, i) => (
                            <div
                                key={i}
                                className="eq-bar"
                                style={{
                                    height: "100%",
                                    animationDelay: `${i * 0.08}s`,
                                    background: i % 3 === 0 ? "#FF007A" : i % 3 === 1 ? "#6C5CE7" : "#00C9A7",
                                    boxShadow: `0 0 6px ${i % 3 === 0 ? "#FF007A" : i % 3 === 1 ? "#6C5CE7" : "#00C9A7"}`,
                                }}
                            />
                        ))}
                    </motion.div>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1 }}
                        style={{
                            display: "flex",
                            flexWrap: "wrap",
                            gap: "14px",
                            marginBottom: "36px",
                            alignItems: "center",
                        }}
                    >
                        <Magnetic>
                            <a href="#projects" className="btn-primary" onMouseEnter={playHover} onClick={playClick}>
                                <span>View Projects</span>
                                <ChevronDown size={14} />
                            </a>
                        </Magnetic>

                        <Magnetic>
                            <button className="btn-outline" onMouseEnter={playHover} onClick={() => { playClick(); setIsPlaying(!isPlaying); }}>
                                {isPlaying ? <Pause size={14} /> : <Play size={14} />}
                                <span>{isPlaying ? "Pause Music" : "Play Music"}</span>
                            </button>
                        </Magnetic>
                    </motion.div>

                    {/* Social icons */}
                    <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                        {[
                            { icon: Github, href: "https://github.com/Sahilp2407" },
                            { icon: Linkedin, href: "https://www.linkedin.com/in/sahil-pandey-7508b6317" },
                            { icon: Instagram, href: "https://www.instagram.com/isthat__sahil/" },
                        ].map(({ icon: Icon, href }, i) => (
                            <Magnetic key={href}>
                                <motion.a
                                    initial={{ opacity: 0, scale: 0 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 1.2 + i * 0.1, type: "spring", stiffness: 200 }}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="social-link"
                                    style={{
                                        cursor: "none",
                                        width: "40px",
                                        height: "40px",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        borderRadius: "50%",
                                        border: "1px solid rgba(255,255,255,0.1)",
                                        background: "rgba(255,255,255,0.03)",
                                        color: "rgba(255,255,255,0.6)",
                                        transition: "all 0.3s ease"
                                    }}
                                >
                                    <Icon size={18} />
                                </motion.a>
                            </Magnetic>
                        ))}
                    </div>
                </div>

                {/* Right: The New Hip-Hop Avatar */}
                <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
                    <InteractiveAvatar isPlaying={isPlaying} mousePosition={{ x: mousePos.x * 500, y: mousePos.y * 500 }} />
                </div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                style={{
                    position: "absolute",
                    bottom: "32px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "8px",
                }}
            >
                <span style={{ fontFamily: "Orbitron, sans-serif", fontSize: "0.6rem", letterSpacing: "0.3em", color: "rgba(255,255,255,0.25)" }}>
                    SCROLL
                </span>
                <ChevronDown size={16} className="animate-bounce" />
            </motion.div>

            <style jsx global>{`
                @media (max-width: 960px) {
                    .hero-inner { flex-direction: column !important; text-align: center; }
                    .hero-inner > div { flex: 1 1 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
                }
            `}</style>
        </section>
    );
}
