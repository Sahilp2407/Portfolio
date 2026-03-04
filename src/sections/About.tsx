"use client";
import { useRef, useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import CountUp from "react-countup";
import { useInView as useRawInView } from "react-intersection-observer";
import { Github, Code, Music, Palette, Cpu, Terminal, Zap, User } from "lucide-react";
import { DecryptText } from "@/components/DecryptText";
import MiniAvatar from "@/components/MiniAvatar";
import GSAPReveal from "@/components/GSAPReveal";
import Magnetic from "@/components/Magnetic";

const stats = [
    { value: 55, suffix: "+", label: "Repositories" },
    { value: 5, suffix: "+", label: "Hackathons" },
    { value: 20, suffix: "+", label: "Projects" },
    { value: 300, suffix: "+", label: "Followers" },
];

const interests = [
    { icon: <Code size={20} />, label: "Code", color: "#00C9A7" },
    { icon: <Music size={20} />, label: "Beats", color: "#FF007A" },
    { icon: <Palette size={20} />, label: "UI/UX", color: "#6C5CE7" },
    { icon: <Cpu size={20} />, label: "AI", color: "#00B4D8" },
    { icon: <Terminal size={20} />, label: "Shell", color: "#F59E0B" },
    { icon: <Zap size={20} />, label: "Performance", color: "#ffffff" },
];

function InterestOrbit() {
    return (
        <div style={{
            position: "relative",
            width: "100%",
            height: "260px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            perspective: "1000px"
        }}>
            {/* Center Core */}
            <motion.div
                animate={{
                    rotate: 360,
                    boxShadow: ["0 0 20px rgba(0,201,167,0.2)", "0 0 50px rgba(0,201,167,0.4)", "0 0 20px rgba(0,201,167,0.2)"]
                }}
                transition={{ rotate: { duration: 10, repeat: Infinity, ease: "linear" }, boxShadow: { duration: 2, repeat: Infinity } }}
                style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    border: "2px solid #00C9A7",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "rgba(0,0,0,0.5)",
                    zIndex: 10
                }}
            >
                <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#00C9A7" }} />
            </motion.div>

            {/* Orbiting Icons */}
            {interests.map((interest, i) => {
                const angle = (i / interests.length) * Math.PI * 2;
                return (
                    <motion.div
                        key={i}
                        animate={{
                            rotateZ: 360,
                        }}
                        transition={{
                            duration: 15 + i * 2,
                            repeat: Infinity,
                            ease: "linear",
                        }}
                        style={{
                            position: "absolute",
                            width: "200px",
                            height: "200px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            pointerEvents: "none"
                        }}
                    >
                        <motion.div
                            whileHover={{ scale: 1.2, filter: "brightness(1.5)" }}
                            style={{
                                position: "absolute",
                                left: "50%",
                                top: "0",
                                width: "45px",
                                height: "45px",
                                borderRadius: "12px",
                                background: "rgba(255,255,255,0.03)",
                                border: `1px solid ${interest.color}40`,
                                color: interest.color,
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                justifyContent: "center",
                                backdropFilter: "blur(10px)",
                                pointerEvents: "auto",
                                transform: "translateX(-50%)",
                                cursor: "none",
                                boxShadow: `0 0 20px ${interest.color}10`
                            }}
                        >
                            {interest.icon}
                            <span style={{ fontSize: "0.5rem", fontWeight: 800, fontFamily: "Orbitron", marginTop: "2px" }}>{interest.label}</span>
                        </motion.div>
                    </motion.div>
                );
            })}

            {/* Orbit Rings */}
            <div style={{ position: "absolute", width: "160px", height: "160px", border: "1px dashed rgba(255,255,255,0.05)", borderRadius: "50%" }} />
            <div style={{ position: "absolute", width: "220px", height: "220px", border: "1px dashed rgba(255,255,255,0.02)", borderRadius: "50%" }} />
        </div>
    );
}

function StatCounter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
    const { ref, inView } = useRawInView({ triggerOnce: true, threshold: 0.5 });
    return (
        <div ref={ref} style={{ textAlign: "center" }}>
            <div style={{
                fontFamily: "Orbitron, sans-serif",
                fontSize: "2rem",
                fontWeight: 700,
                background: "linear-gradient(135deg, #00C9A7, #6C5CE7)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                lineHeight: 1,
            }}>
                {inView ? <CountUp end={value} duration={2.5} /> : "0"}{suffix}
            </div>
            <div style={{
                color: "rgba(255,255,255,0.4)",
                fontSize: "0.65rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                marginTop: "6px",
                fontFamily: "Orbitron, sans-serif",
            }}>
                {label}
            </div>
        </div>
    );
}

export default function About() {
    const ref = useRef(null);
    const containerRef = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section id="about" ref={ref} style={{ padding: "160px 0", position: "relative", overflow: "hidden", background: "#050505" }}>
            {/* BG Decor */}
            <div style={{ position: "absolute", top: 0, right: 0, width: "100%", height: "100%", backgroundImage: "radial-gradient(circle at 80% 20%, rgba(108,92,231,0.05) 0%, transparent 40%)", pointerEvents: "none" }} />

            <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
                <div style={{ textAlign: "center", marginBottom: "80px" }}>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={inView ? { opacity: 1 } : {}}
                        transition={{ delay: 0.1 }}
                        style={{ fontFamily: "Orbitron, sans-serif", fontSize: "0.65rem", letterSpacing: "0.45em", textTransform: "uppercase", color: "#00C9A7", marginBottom: "16px" }}
                    >
                        // IDENTITY_PROTOCOL_LOADED
                    </motion.p>

                    <GSAPReveal>
                        <h2 style={{ fontFamily: "Bebas Neue, cursive", fontSize: "clamp(4rem, 10vw, 8rem)", letterSpacing: "0.02em", color: "#ffffff", lineHeight: 0.9 }}>
                            <DecryptText text="WHO IS" trigger={inView} speed={50} /> <span style={{ background: "linear-gradient(135deg, #00C9A7, #6C5CE7, #FF007A)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>SAHIL?</span>
                        </h2>
                    </GSAPReveal>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: "60px", alignItems: "start" }} className="about-grid">
                    {/* LEFT: Identity card */}
                    <motion.div
                        initial={{ opacity: 0, x: -60 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        style={{
                            background: "rgba(255,255,255,0.02)",
                            border: "1px solid rgba(255,255,255,0.05)",
                            borderRadius: "32px",
                            padding: "48px",
                            backdropFilter: "blur(20px)",
                            position: "relative",
                            overflow: "hidden",
                        }}
                    >
                        <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "4px", background: "linear-gradient(90deg, #00C9A7, #6C5CE7, #FF007A)" }} />

                        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "20px", marginBottom: "40px" }}>
                            <div style={{ display: "flex", alignItems: "center", gap: "20px", position: "relative" }}>
                                <Magnetic>
                                    <div style={{ position: "relative" }}>
                                        <div style={{
                                            width: "100px",
                                            height: "100px",
                                            borderRadius: "24px",
                                            background: "rgba(255,255,255,0.03)",
                                            border: "1px solid rgba(255,255,255,0.1)",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            boxShadow: "0 20px 40px rgba(0,0,0,0.5)",
                                            color: "#00C9A7"
                                        }}>
                                            <User size={40} />
                                        </div>
                                        <div style={{ position: "absolute", bottom: "-5px", right: "-5px", width: "24px", height: "24px", borderRadius: "50%", background: "#00C9A7", border: "4px solid #050505", boxShadow: "0 0 15px #00C9A7" }} />
                                    </div>
                                </Magnetic>
                                <div>
                                    <h3 style={{ fontFamily: "Bebas Neue", fontSize: "2.4rem", color: "#fff", margin: 0, letterSpacing: "0.03em" }}>SAHIL PANDEY</h3>
                                    <p style={{ fontFamily: "Orbitron", fontSize: "0.7rem", color: "#00C9A7", margin: 0, letterSpacing: "0.2em" }}>SYSTEM RANK: ELITE</p>
                                </div>
                                <MiniAvatar type="sitting" style={{ position: "absolute", top: "-50px", right: "-30px", width: "60px", height: "60px" }} />
                            </div>
                        </div>

                        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "32px" }}>
                            {["BLOCKCHAIN", "NEXT.JS", "CYBERSECURITY", "CREATIVE TECH"].map(tag => (
                                <span key={tag} style={{
                                    padding: "6px 14px",
                                    borderRadius: "8px",
                                    background: "rgba(255,255,255,0.05)",
                                    fontSize: "0.6rem",
                                    fontFamily: "Orbitron",
                                    color: "rgba(255,255,255,0.4)",
                                    border: "1px solid rgba(255,255,255,0.1)"
                                }}>{tag}</span>
                            ))}
                        </div>

                        <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "1rem", lineHeight: 1.8, marginBottom: "40px" }}>
                            I build digital products that bridge the gap between <span style={{ color: "#00C9A7" }}>Complex Code</span> and <span style={{ color: "#FF007A" }}>Creative Culture</span>.
                            Currently pursuing BTech CSE at <span style={{ color: "#6C5CE7" }}>ITM Skills University</span>,
                            focusing on creating high-performance web experiences and AI-driven solutions.
                        </p>

                        <div style={{ display: "grid", gap: "16px" }}>
                            {[
                                { label: "FOCUS", val: "Full Stack + Metaverse UI" },
                                { label: "RANK", val: "Hackathon Runner-up" },
                                { label: "MUSIC", val: "Lo-Fi / Phonk Beats" }
                            ].map(item => (
                                <div key={item.label} style={{ display: "flex", justifyContent: "space-between", paddingBottom: "12px", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                                    <span style={{ fontFamily: "Orbitron", fontSize: "0.6rem", color: "rgba(255,255,255,0.3)" }}>{item.label}</span>
                                    <span style={{ fontSize: "0.85rem", color: "#fff", fontWeight: 500 }}>{item.val}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* RIGHT: Orbit + Stats */}
                    <motion.div
                        initial={{ opacity: 0, x: 60 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        style={{ display: "flex", flexDirection: "column", gap: "40px" }}
                    >
                        <div style={{ background: "rgba(255,255,255,0.02)", borderRadius: "32px", padding: "40px", border: "1px solid rgba(255,255,255,0.05)" }}>
                            <p style={{ fontFamily: "Orbitron", fontSize: "0.6rem", color: "#00C9A7", marginBottom: "20px", textAlign: "center" }}>// INTEREST_SYNAPSE.EXE</p>
                            <InterestOrbit />
                        </div>

                        <div ref={containerRef} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                            {stats.map((stat, i) => (
                                <motion.div
                                    key={stat.label}
                                    className="stat-card"
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={inView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ delay: 0.6 + i * 0.1 }}
                                    style={{
                                        background: "rgba(255,255,255,0.02)",
                                        borderRadius: "20px",
                                        padding: "30px",
                                        border: "1px solid rgba(255,255,255,0.05)",
                                        textAlign: "center"
                                    }}
                                >
                                    <StatCounter {...stat} />
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>

            <style jsx global>{`
                @media (max-width: 1024px) {
                    .about-grid { grid-template-columns: 1fr !important; }
                }
            `}</style>
        </section>
    );
}
