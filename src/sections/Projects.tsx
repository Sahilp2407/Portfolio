"use client";
import { useRef, useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, ArrowRight, Code, Globe, Sparkles } from "lucide-react";
import { useSoundContext } from "@/context/SoundContext";
import MiniAvatar from "@/components/MiniAvatar";
import GSAPReveal from "@/components/GSAPReveal";
import Magnetic from "@/components/Magnetic";
import { DecryptText } from "@/components/DecryptText";

const projects = [
    {
        id: 1,
        title: "LetsUpgrade Pro",
        description: "A professional learning platform with authentication, dashboards, and marketing integrations. Built with modern frontend technologies and optimized performance.",
        tech: ["Next.js", "React", "Auth", "Dashboard"],
        color: "#00C9A7",
        image: "/images/letsupgrade.png",
        live: "https://pro.letsupgrade.in/",
        github: "https://github.com/Sahilp2407",
        type: "Web App"
    },
    {
        id: 2,
        title: "Visual Learning Platform",
        description: "Interactive visual learning platform designed for engaging educational experiences with clean UI and structured modules.",
        tech: ["React", "UI/UX", "Education"],
        color: "#6C5CE7",
        image: "/images/visual-learning.png",
        live: "https://visual-learning-sandy.vercel.app/week1",
        github: "https://github.com/Sahilp2407",
        type: "Platform"
    },
    {
        id: 3,
        title: "GamPulse",
        description: "Gaming-themed web experience with immersive UI, animations, and modern design inspired by gaming dashboards.",
        tech: ["Next.js", "Gaming UI", "GSAP"],
        color: "#FF007A",
        image: "/images/gampulse.png",
        live: "https://gam-pulse.vercel.app",
        github: "https://github.com/Sahilp2407",
        type: "Gaming"
    },
    {
        id: 4,
        title: "Firebase Web App",
        description: "Cloud-powered web application using Firebase backend, authentication, and real-time database integration.",
        tech: ["Firebase", "Cloud", "NoSQL"],
        color: "#F59E0B",
        image: "/images/letsupgrade.png",
        live: "https://new-project-2b72d.web.app/",
        github: "https://github.com/Sahilp2407",
        type: "Cloud App"
    },
    {
        id: 5,
        title: "Swiggy Clone",
        description: "Fully responsive Swiggy clone built using HTML, CSS, and JavaScript with real UI/UX replication.",
        tech: ["HTML", "CSS", "JS", "Responsive"],
        color: "#F97316",
        image: "/images/visual-learning.png",
        live: "https://sahilp2407.github.io/Swiggy-frontend-clone-/",
        github: "https://github.com/Sahilp2407",
        type: "Frontend Clone"
    }
];

function Card3D({ project, index, inView }: { project: typeof projects[0], index: number, inView: boolean }) {
    const { playHover, playClick } = useSoundContext();
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        setMousePos({ x, y });
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => { setIsHovered(true); playHover(); }}
            onMouseLeave={() => { setIsHovered(false); setMousePos({ x: 0, y: 0 }); }}
            onClick={playClick}
            style={{
                position: "relative",
                height: "600px",
                borderRadius: "32px",
                overflow: "hidden",
                cursor: "none",
                perspective: "1000px",
                transformStyle: "preserve-3d",
            }}
        >
            <motion.div
                animate={{
                    rotateX: mousePos.y * -20,
                    rotateY: mousePos.x * 20,
                    scale: isHovered ? 1.02 : 1,
                }}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
                style={{
                    width: "100%",
                    height: "100%",
                    background: "rgba(10, 10, 10, 0.8)",
                    backdropFilter: "blur(20px)",
                    border: `1px solid ${isHovered ? project.color : "rgba(255, 255, 255, 0.08)"}`,
                    borderRadius: "32px",
                    display: "flex",
                    flexDirection: "column",
                    boxShadow: isHovered
                        ? `0 40px 100px -20px ${project.color}30, inset 0 0 20px ${project.color}10`
                        : "0 20px 40px rgba(0,0,0,0.5)",
                    transition: "border-color 0.4s ease",
                }}
            >
                {/* Mockup Container */}
                <div style={{
                    position: "relative",
                    height: "320px",
                    width: "100%",
                    padding: "40px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    overflow: "hidden"
                }}>
                    <div style={{
                        position: "absolute",
                        width: "250px",
                        height: "250px",
                        borderRadius: "50%",
                        background: project.color,
                        filter: "blur(120px)",
                        opacity: isHovered ? 0.3 : 0.1,
                        transition: "opacity 0.5s ease"
                    }} />

                    <motion.img
                        src={project.image}
                        alt={project.title}
                        animate={{
                            translateZ: 60,
                            scale: isHovered ? 1.1 : 1,
                        }}
                        transition={{ duration: 0.8 }}
                        style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "contain",
                            zIndex: 2
                        }}
                    />

                    {index === 0 && (
                        <MiniAvatar
                            type="walking"
                            style={{ position: "absolute", bottom: "15%", left: "15%", width: "50px", height: "50px", zIndex: 3 }}
                        />
                    )}

                    <div style={{
                        position: "absolute",
                        top: "24px",
                        right: "24px",
                        padding: "4px 12px",
                        background: "rgba(0,0,0,0.5)",
                        border: `1px solid ${project.color}40`,
                        borderRadius: "100px",
                        color: project.color,
                        fontSize: "0.6rem",
                        fontWeight: 800,
                        fontFamily: "Orbitron",
                        letterSpacing: "0.1em",
                        zIndex: 10
                    }}>
                        {project.type}
                    </div>
                </div>

                {/* Content Area */}
                <div style={{
                    flex: 1,
                    padding: "0 40px 40px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    transform: "translateZ(40px)"
                }}>
                    <div>
                        <h3 style={{
                            fontFamily: "Bebas Neue",
                            fontSize: "3rem",
                            color: "#fff",
                            letterSpacing: "0.03em",
                            margin: "0 0 10px 0",
                            lineHeight: 1
                        }}>
                            {project.title}
                        </h3>

                        <p style={{
                            color: "rgba(255,255,255,0.5)",
                            fontSize: "0.9rem",
                            lineHeight: 1.6,
                            marginBottom: "24px",
                            height: "60px",
                            overflow: "hidden"
                        }}>
                            {project.description}
                        </p>

                        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "32px" }}>
                            {project.tech.map(t => (
                                <span key={t} style={{
                                    padding: "4px 12px",
                                    borderRadius: "6px",
                                    background: "rgba(255,255,255,0.05)",
                                    border: "1px solid rgba(255,255,255,0.1)",
                                    fontSize: "0.6rem",
                                    color: "rgba(255,255,255,0.4)",
                                    fontFamily: "Orbitron"
                                }}>
                                    {t}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div style={{ display: "flex", gap: "12px" }}>
                        <Magnetic>
                            <a
                                href={project.live}
                                target="_blank"
                                className="project-btn-primary"
                                style={{
                                    background: project.color,
                                    padding: "12px 24px",
                                    borderRadius: "12px",
                                    color: "#000",
                                    fontSize: "0.7rem",
                                    fontWeight: 900,
                                    fontFamily: "Orbitron",
                                    textDecoration: "none",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "8px"
                                }}
                            >
                                <Globe size={16} />
                                <span>LIVE PREVIEW</span>
                            </a>
                        </Magnetic>
                        <Magnetic>
                            <a
                                href={project.github}
                                target="_blank"
                                style={{
                                    width: "45px",
                                    height: "45px",
                                    borderRadius: "12px",
                                    border: "1px solid rgba(255,255,255,0.1)",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    color: "#fff",
                                    background: "rgba(255,255,255,0.02)"
                                }}
                            >
                                <Github size={20} />
                            </a>
                        </Magnetic>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
}

export default function Projects() {
    const sectionRef = useRef(null);
    const inView = useInView(sectionRef, { once: true, margin: "-100px" });

    return (
        <section id="projects" ref={sectionRef} style={{ padding: "160px 0", background: "#050505", position: "relative", overflow: "hidden" }}>
            <div style={{ maxWidth: "1440px", margin: "0 auto", padding: "0 24px" }}>
                <div style={{ marginBottom: "100px", textAlign: "center" }}>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={inView ? { opacity: 1 } : {}}
                        transition={{ delay: 0.1 }}
                        style={{ fontFamily: "Orbitron, sans-serif", fontSize: "0.65rem", letterSpacing: "0.45em", textTransform: "uppercase", color: "#00C9A7", marginBottom: "16px" }}
                    >
                        // PROJECT_ARCHIVE_SYNCED
                    </motion.p>

                    <GSAPReveal>
                        <h2 style={{ fontFamily: "Bebas Neue, cursive", fontSize: "clamp(4rem, 10vw, 8rem)", letterSpacing: "0.02em", color: "#ffffff", lineHeight: 0.9 }}>
                            <DecryptText text="SELECTED" trigger={inView} speed={50} /> <span style={{ background: "linear-gradient(135deg, #00C9A7, #6C5CE7, #FF007A)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>WORKS</span>
                        </h2>
                    </GSAPReveal>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(450px, 1fr))", gap: "32px", marginBottom: "100px" }} className="projects-grid">
                    {projects.map((project, i) => (
                        <Card3D key={project.id} project={project} index={i} inView={inView} />
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.6 }}
                    style={{ textAlign: "center" }}
                >
                    <p style={{ color: "rgba(255,255,255,0.3)", fontFamily: "Orbitron", fontSize: "0.7rem", marginBottom: "24px", letterSpacing: "0.1em" }}>
                        INTERACTION_THRESHOLD_REACHED
                    </p>
                    <Magnetic>
                        <a href="https://github.com/Sahilp2407" target="_blank" className="btn-primary" style={{ padding: "18px 40px", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "10px" }}>
                            <span>EXPLORE FULL ARCHIVE</span>
                            <ArrowRight size={18} />
                        </a>
                    </Magnetic>
                </motion.div>
            </div>

            <style jsx global>{`
                @media (max-width: 768px) {
                    .projects-grid { grid-template-columns: 1fr !important; }
                }
            `}</style>
        </section>
    );
}
