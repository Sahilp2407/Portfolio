"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Github, Star, GitFork, Eye, ExternalLink, Calendar } from "lucide-react";
import GSAPReveal from "@/components/GSAPReveal";
import Magnetic from "@/components/Magnetic";
import { DecryptText } from "@/components/DecryptText";

const repos = [
    { name: "phonebook-app", desc: "Full stack contact management system with auth, search and CRUD.", stars: 12, forks: 4, lang: "Next.js", color: "#00C9A7" },
    { name: "ai-study-companion", desc: "GPT-powered quiz generator and note summarizer for students.", stars: 24, forks: 8, lang: "Python", color: "#6C5CE7" },
    { name: "cyber-dash-ui", desc: "Futuristic admin dashboard with glassmorphism and real-time data.", stars: 18, forks: 3, lang: "TypeScript", color: "#FF007A" },
    { name: "music-waveform-api", desc: "Real-time audio visualization helper for React applications.", stars: 9, forks: 2, lang: "JavaScript", color: "#00B4D8" },
];

export default function GitHubSection() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-100px" });

    // Generate simulated contribution grid
    const days = 7 * 20; // 20 weeks
    const grid = [...Array(days)].map(() => Math.floor(Math.random() * 5));

    return (
        <section id="github" ref={ref} style={{ padding: "160px 0", position: "relative", background: "#050505", overflow: "hidden" }}>
            {/* Background Data Stream Effect */}
            <div style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                background: "radial-gradient(circle at 10% 20%, rgba(0,201,167,0.03) 0%, transparent 50%), radial-gradient(circle at 90% 80%, rgba(255,0,122,0.03) 0%, transparent 50%)",
                pointerEvents: "none"
            }} />

            <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
                <div style={{ textAlign: "center", marginBottom: "100px" }}>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={inView ? { opacity: 1 } : {}}
                        style={{ fontFamily: "Orbitron, sans-serif", fontSize: "0.65rem", letterSpacing: "0.45em", textTransform: "uppercase", color: "#00C9A7", marginBottom: "16px" }}
                    >
                        // ON_THE_BLOCK_CHAIN
                    </motion.p>

                    <GSAPReveal>
                        <h2 style={{ fontFamily: "Bebas Neue, cursive", fontSize: "clamp(4rem, 10vw, 7rem)", letterSpacing: "0.02em", color: "#ffffff", lineHeight: 0.9 }}>
                            <DecryptText text="GITHUB" trigger={inView} speed={40} /> <span style={{ background: "linear-gradient(135deg, #00C9A7, #6C5CE7, #FF007A)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>ACTIVITY</span>
                        </h2>
                    </GSAPReveal>
                </div>

                {/* STATS HUD OVERVIEW */}
                <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(4, 1fr)",
                    gap: "24px",
                    marginBottom: "80px"
                }} className="github-stats-grid">
                    {[
                        { label: "Repositories", value: "55+", icon: <Github size={20} />, color: "#00C9A7" },
                        { label: "Total Stars", value: "128", icon: <Star size={20} />, color: "#FFE100" },
                        { label: "Global Presence", value: "35+", icon: <GitFork size={20} />, color: "#6C5CE7" },
                        { label: "Neural Traffic", value: "542", icon: <Eye size={20} />, color: "#FF007A" },
                    ].map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={inView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ delay: 0.2 + i * 0.1, duration: 0.6 }}
                            style={{
                                background: "rgba(255,255,255,0.02)",
                                border: "1px solid rgba(255,255,255,0.05)",
                                borderRadius: "24px",
                                padding: "32px",
                                textAlign: "left",
                                position: "relative",
                                overflow: "hidden"
                            }}
                        >
                            <div style={{ position: "absolute", top: 0, left: 0, width: "2px", height: "100%", background: stat.color, opacity: 0.5 }} />
                            <div style={{ color: stat.color, marginBottom: "20px", opacity: 0.8 }}>{stat.icon}</div>
                            <div style={{ fontFamily: "Montserrat, sans-serif", fontSize: "2.5rem", fontWeight: 800, color: "#fff", marginBottom: "8px", letterSpacing: "-0.02em" }}>{stat.value}</div>
                            <div style={{ fontFamily: "Orbitron, sans-serif", fontSize: "0.55rem", color: "rgba(255,255,255,0.3)", letterSpacing: "0.15em", textTransform: "uppercase" }}>{stat.label}</div>
                        </motion.div>
                    ))}
                </div>

                {/* CONTRIBUTION MATRIX */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    style={{
                        background: "rgba(255,255,255,0.02)",
                        border: "1px solid rgba(255,255,255,0.05)",
                        borderRadius: "32px",
                        padding: "48px",
                        marginBottom: "80px",
                        position: "relative",
                        overflow: "hidden",
                        boxShadow: "0 30px 60px -20px rgba(0,0,0,0.5)"
                    }}
                >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "32px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                            <Calendar size={16} color="#00C9A7" />
                            <span style={{ fontFamily: "Orbitron", fontSize: "0.7rem", color: "#fff", letterSpacing: "0.1em" }}>CONTRIBUTION_HEATMAP</span>
                        </div>
                        <span style={{ fontSize: "0.6rem", color: "rgba(255,255,255,0.3)", fontFamily: "Orbitron", letterSpacing: "0.05em" }}>SECTOR: GLOBAL_NET.v4</span>
                    </div>

                    <div style={{
                        display: "grid",
                        gridTemplateRows: "repeat(7, 1fr)",
                        gridAutoFlow: "column",
                        gap: "6px",
                    }} className="github-graph">
                        {grid.map((val, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0 }}
                                animate={inView ? { opacity: 1, scale: 1 } : {}}
                                transition={{ delay: 0.6 + i * 0.005, duration: 0.3 }}
                                style={{
                                    width: "14px",
                                    height: "14px",
                                    borderRadius: "3px",
                                    background: val === 0 ? "rgba(255,255,255,0.03)" :
                                        val === 1 ? "rgba(0, 201, 167, 0.15)" :
                                            val === 2 ? "rgba(0, 201, 167, 0.4)" :
                                                val === 3 ? "rgba(0, 201, 167, 0.7)" : "#00C9A7",
                                    boxShadow: val > 2 ? `0 0 15px rgba(0, 201, 167, 0.4)` : "none"
                                }}
                            />
                        ))}
                    </div>
                </motion.div>

                {/* REPO DATA CLUSTER */}
                <div style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "32px"
                }} className="github-repos-grid">
                    {repos.map((repo, i) => (
                        <Magnetic key={repo.name}>
                            <motion.a
                                href={`https://github.com/Sahilp2407/${repo.name}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                                animate={inView ? { opacity: 1, x: 0 } : {}}
                                transition={{ delay: 0.8 + i * 0.1, duration: 0.8 }}
                                style={{
                                    background: "rgba(255,255,255,0.02)",
                                    border: "1px solid rgba(255,255,255,0.04)",
                                    borderRadius: "24px",
                                    padding: "40px",
                                    textDecoration: "none",
                                    display: "block",
                                    transition: "all 0.4s cubic-bezier(0.23, 1, 0.32, 1)",
                                    position: "relative",
                                    overflow: "hidden",
                                    boxShadow: "0 20px 40px -15px rgba(0,0,0,0.3)"
                                }}
                                onMouseEnter={(e) => {
                                    const el = e.currentTarget as HTMLElement;
                                    el.style.background = "rgba(255,255,255,0.04)";
                                    el.style.borderColor = `${repo.color}40`;
                                    el.style.transform = "translateY(-5px)";
                                }}
                                onMouseLeave={(e) => {
                                    const el = e.currentTarget as HTMLElement;
                                    el.style.background = "rgba(255,255,255,0.02)";
                                    el.style.borderColor = "rgba(255,255,255,0.04)";
                                    el.style.transform = "translateY(0)";
                                }}
                            >
                                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "20px" }}>
                                    <h4 style={{ color: "#fff", fontFamily: "Montserrat, sans-serif", fontSize: "1.25rem", fontWeight: 800, letterSpacing: "-0.02em" }}>{repo.name}</h4>
                                    <ExternalLink size={18} color="rgba(255,255,255,0.2)" />
                                </div>
                                <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.95rem", lineHeight: 1.7, marginBottom: "32px", height: "3.4rem", overflow: "hidden" }}>{repo.desc}</p>
                                <div style={{ display: "flex", gap: "24px", alignItems: "center" }}>
                                    <span style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.7rem", color: "rgba(255,255,255,0.5)", fontFamily: "Orbitron" }}>
                                        <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: repo.color, boxShadow: `0 0 10px ${repo.color}` }} />
                                        {repo.lang}
                                    </span>
                                    <span style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.75rem", color: "rgba(255,255,255,0.4)" }}>
                                        <Star size={14} color="#FFE100" /> {repo.stars}
                                    </span>
                                    <span style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.75rem", color: "rgba(255,255,255,0.4)" }}>
                                        <GitFork size={14} color="#6C5CE7" /> {repo.forks}
                                    </span>
                                </div>
                            </motion.a>
                        </Magnetic>
                    ))}
                </div>
            </div>

            <style jsx global>{`
                @media (max-width: 960px) {
                    .github-stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
                    .github-repos-grid { grid-template-columns: 1fr !important; }
                }
                @media (max-width: 600px) {
                    .github-stats-grid { grid-template-columns: 1fr !important; }
                }
            `}</style>
        </section>
    );
}
