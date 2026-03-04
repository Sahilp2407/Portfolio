"use client";
import { useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { DecryptText } from "@/components/DecryptText";
import TechMarquee from "@/components/TechMarquee";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

const skillCategories = [
    {
        title: "Frontend",
        color: "#00C9A7",
        icon: "🖥️",
        skills: [
            { name: "React", level: 92 },
            { name: "Next.js", level: 88 },
            { name: "HTML/CSS", level: 95 },
            { name: "JavaScript", level: 90 },
            { name: "TypeScript", level: 82 },
        ],
    },
    {
        title: "Backend",
        color: "#6C5CE7",
        icon: "⚙️",
        skills: [
            { name: "Node.js", level: 85 },
            { name: "MongoDB", level: 80 },
            { name: "SQL", level: 75 },
            { name: "REST APIs", level: 88 },
            { name: "Express.js", level: 83 },
        ],
    },
    {
        title: "Languages",
        color: "#FF007A",
        icon: "💻",
        skills: [
            { name: "Java", level: 80 },
            { name: "Python", level: 78 },
            { name: "C++", level: 72 },
            { name: "JavaScript", level: 92 },
        ],
    },
    {
        title: "Tools & Design",
        color: "#00B4D8",
        icon: "🛠️",
        skills: [
            { name: "Figma", level: 85 },
            { name: "GitHub", level: 90 },
            { name: "VS Code", level: 95 },
            { name: "Postman", level: 82 },
        ],
    },
];

function SkillBar({ name, level, color, delay }: { name: string; level: number; color: string; delay: number }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-50px" });

    return (
        <div ref={ref} style={{ marginBottom: "12px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                <span style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.8rem" }}>{name}</span>
                <span style={{ color, fontFamily: "Orbitron, sans-serif", fontSize: "0.65rem" }}>{level}%</span>
            </div>
            <div style={{ height: "4px", borderRadius: "4px", background: "rgba(255,255,255,0.06)", overflow: "hidden" }}>
                <motion.div
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${level}%` } : { width: 0 }}
                    transition={{ duration: 1.2, delay, ease: "easeOut" }}
                    style={{
                        height: "100%",
                        borderRadius: "4px",
                        background: `linear-gradient(90deg, ${color}, ${color}88)`,
                        boxShadow: `0 0 8px ${color}80`,
                    }}
                />
            </div>
        </div>
    );
}

export default function Skills() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-100px" });

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.3
            }
        }
    };

    const cardVariants = {
        hidden: { y: 40, opacity: 0, scale: 0.95 },
        visible: {
            y: 0,
            opacity: 1,
            scale: 1,
            transition: { duration: 0.8, ease: [0.23, 1, 0.32, 1] as [number, number, number, number] }
        }
    };

    return (
        <section id="skills" ref={ref} style={{ padding: "120px 0", position: "relative", overflow: "hidden", background: "#050505" }}>
            {/* BG HUD Elements */}
            <div style={{
                position: "absolute",
                top: "10%",
                left: "2%",
                width: "400px",
                height: "400px",
                border: "1px dashed rgba(0,201,167,0.05)",
                borderRadius: "50%",
                pointerEvents: "none",
                animation: "spin 30s linear infinite"
            }} />

            <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.1 }}
                    style={{ fontFamily: "Orbitron, sans-serif", fontSize: "0.65rem", letterSpacing: "0.45em", textTransform: "uppercase", color: "#00C9A7", textAlign: "center", marginBottom: "16px" }}
                >
                    // TECHNICAL_CAPABILITIES_SCAN
                </motion.p>

                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.2 }}
                    style={{ fontFamily: "Bebas Neue, cursive", fontSize: "clamp(3rem, 8vw, 7rem)", letterSpacing: "0.02em", textAlign: "center", color: "#ffffff", marginBottom: "40px", lineHeight: 0.9 }}
                >
                    <DecryptText text="TECHNICAL" trigger={inView} speed={40} /> <span style={{ background: "linear-gradient(135deg, #00C9A7, #6C5CE7, #FF007A)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>STACK</span>
                </motion.h2>

                <div style={{ marginBottom: "100px" }}>
                    <TechMarquee />
                </div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate={inView ? "visible" : "hidden"}
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
                        gap: "24px",
                        marginBottom: "60px"
                    }}
                    className="skills-grid"
                >
                    {skillCategories.map((cat, catIdx) => (
                        <motion.div
                            key={cat.title}
                            variants={cardVariants}
                            style={{
                                background: "rgba(15, 15, 15, 0.6)",
                                border: `1px solid rgba(255, 255, 255, 0.08)`,
                                borderRadius: "24px",
                                padding: "40px",
                                backdropFilter: "blur(20px)",
                                WebkitBackdropFilter: "blur(20px)",
                                position: "relative",
                                overflow: "hidden",
                                transition: "border-color 0.3s ease, box-shadow 0.3s ease",
                                cursor: "none",
                            }}
                            onMouseEnter={(e) => {
                                (e.currentTarget as HTMLElement).style.borderColor = `${cat.color}60`;
                                (e.currentTarget as HTMLElement).style.boxShadow = `0 20px 60px -10px ${cat.color}20`;
                            }}
                            onMouseLeave={(e) => {
                                (e.currentTarget as HTMLElement).style.borderColor = "rgba(255, 255, 255, 0.08)";
                                (e.currentTarget as HTMLElement).style.boxShadow = "none";
                            }}
                        >
                            {/* Card Decorative Corner */}
                            <div style={{ position: "absolute", top: 0, left: 0, width: "30px", height: "30px", borderTop: `2px solid ${cat.color}`, borderLeft: `2px solid ${cat.color}`, opacity: 0.5 }} />

                            {/* Card header */}
                            <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "32px" }}>
                                <div style={{
                                    width: "50px",
                                    height: "50px",
                                    borderRadius: "12px",
                                    background: `${cat.color}15`,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    fontSize: "1.5rem",
                                    border: `1px solid ${cat.color}30`
                                }}>
                                    {cat.icon}
                                </div>
                                <div>
                                    <h3 style={{ fontFamily: "Orbitron, sans-serif", fontSize: "0.9rem", fontWeight: 800, color: "#fff", letterSpacing: "0.05em", margin: 0 }}>{cat.title}</h3>
                                    <p style={{ fontFamily: "Orbitron, sans-serif", fontSize: "0.6rem", color: cat.color, margin: 0, opacity: 0.8 }}>SYSTEM_PROC_OK</p>
                                </div>
                                <div style={{ marginLeft: "auto", padding: "4px 12px", borderRadius: "100px", border: `1px solid rgba(255,255,255,0.1)`, color: "rgba(255,255,255,0.3)", fontFamily: "Orbitron, sans-serif", fontSize: "0.55rem" }}>
                                    {cat.skills.length} MODULES
                                </div>
                            </div>

                            {/* Skill bars */}
                            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                                {cat.skills.map((s, si) => (
                                    <SkillBar key={s.name} name={s.name} level={s.level} color={cat.color} delay={si * 0.1} />
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>

            <style jsx global>{`
                @media (max-width: 600px) {
                    .skills-grid { grid-template-columns: 1fr !important; }
                }
                @keyframes spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
            `}</style>
        </section>
    );
}

