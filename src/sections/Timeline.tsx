import { useRef, useMemo } from "react";
import { motion, useInView } from "framer-motion";
import { GraduationCap, Zap, Code2, Trophy, Music } from "lucide-react";
import GSAPReveal from "@/components/GSAPReveal";
import Magnetic from "@/components/Magnetic";
import { DecryptText } from "@/components/DecryptText";

const timelineEvents = [
    {
        title: "AI & Full Stack Mastery",
        desc: "Currently building deep learning models and scalable microservices as a BTech CSE student.",
        icon: <Code2 size={24} />,
        color: "#00C9A7",
    },
    {
        title: "Hackathon Runner-Up",
        desc: "Built a real-time collaborative platform in 24 hours at ITM Skills University Hackfest.",
        icon: <Trophy size={24} />,
        color: "#FF007A",
    },
    {
        title: "Started BTech CSE",
        desc: "Embarked on my engineering journey at ITM Skills University, Mumbai.",
        icon: <GraduationCap size={24} />,
        color: "#6C5CE7",
    },
    {
        title: "First Lines of Code",
        desc: "Fell in love with logic and programming. Started with Python and web basics.",
        icon: <Zap size={24} />,
        color: "#00B4D8",
    },
    {
        title: "Music & Art",
        desc: "Began writing and performing rap as 'isthat__sahil', exploring the rhythm of words.",
        icon: <Music size={24} />,
        color: "#FF007A",
    },
];

export default function Timeline() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section id="timeline" ref={ref} style={{ padding: "160px 0", position: "relative", background: "#050505", overflow: "hidden" }}>
            <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
                <div style={{ marginBottom: "100px", textAlign: "center" }}>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={inView ? { opacity: 1 } : {}}
                        transition={{ delay: 0.1 }}
                        style={{ fontFamily: "Orbitron, sans-serif", fontSize: "0.65rem", letterSpacing: "0.45em", textTransform: "uppercase", color: "#00C9A7", marginBottom: "16px" }}
                    >
                        // SYSTEM_LOG_FILE.log
                    </motion.p>

                    <GSAPReveal>
                        <h2 style={{ fontFamily: "Bebas Neue, cursive", fontSize: "clamp(4rem, 10vw, 8rem)", letterSpacing: "0.02em", color: "#ffffff", lineHeight: 0.9 }}>
                            <DecryptText text="THE" trigger={inView} speed={50} /> <span style={{ background: "linear-gradient(135deg, #00C9A7, #6C5CE7, #FF007A)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>JOURNEY</span>
                        </h2>
                    </GSAPReveal>
                </div>

                <div style={{ position: "relative" }}>
                    {/* Neural Path Line */}
                    <div className="timeline-line" style={{
                        position: "absolute",
                        left: "50%",
                        top: "0",
                        bottom: "0",
                        width: "2px",
                        background: "linear-gradient(to bottom, #00C9A7, #6C5CE7, #FF007A, #050505)",
                        transform: "translateX(-50%)",
                        opacity: 0.2
                    }} />

                    {/* Events */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "80px" }}>
                        {timelineEvents.map((event, i) => (
                            <div key={i} style={{
                                display: "flex",
                                justifyContent: i % 2 === 0 ? "flex-end" : "flex-start",
                                paddingRight: i % 2 === 0 ? "50%" : 0,
                                paddingLeft: i % 2 !== 0 ? "50%" : 0,
                                position: "relative",
                            }} className="timeline-item">

                                {/* Connector Node with Magnetic Trigger */}
                                <Magnetic>
                                    <div style={{
                                        position: "absolute",
                                        left: "50%",
                                        top: "40px",
                                        width: "20px",
                                        height: "20px",
                                        borderRadius: "50%",
                                        background: event.color,
                                        border: "4px solid #050505",
                                        boxShadow: `0 0 20px ${event.color}`,
                                        transform: "translateX(-50%)",
                                        zIndex: 10,
                                        cursor: "pointer"
                                    }} />
                                </Magnetic>

                                {/* Event Card */}
                                <motion.div
                                    initial={{ opacity: 0, x: i % 2 === 0 ? -60 : 60, filter: "blur(10px)" }}
                                    animate={inView ? { opacity: 1, x: 0, filter: "blur(0px)" } : {}}
                                    transition={{ duration: 0.8, delay: i * 0.2 }}
                                    style={{
                                        width: "calc(100% - 60px)",
                                        maxWidth: "500px",
                                        background: "rgba(255,255,255,0.02)",
                                        border: "1px solid rgba(255,255,255,0.05)",
                                        borderRadius: "32px",
                                        padding: "40px",
                                        margin: i % 2 === 0 ? "0 60px 0 0" : "0 0 0 60px",
                                        position: "relative",
                                        transition: "all 0.4s ease"
                                    }}
                                    onMouseEnter={(e) => {
                                        const el = e.currentTarget as HTMLElement;
                                        el.style.borderColor = `${event.color}40`;
                                        el.style.background = "rgba(255,255,255,0.04)";
                                        el.style.boxShadow = `0 40px 100px -20px ${event.color}15`;
                                    }}
                                    onMouseLeave={(e) => {
                                        const el = e.currentTarget as HTMLElement;
                                        el.style.borderColor = "rgba(255,255,255,0.05)";
                                        el.style.background = "rgba(255,255,255,0.02)";
                                        el.style.boxShadow = "none";
                                    }}
                                >
                                    <div style={{ position: "absolute", top: "40px", left: "0", height: "40px", width: "4px", background: event.color, borderRadius: "0 4px 4px 0" }} />

                                    <div style={{ display: "flex", alignItems: "center", gap: "20px", marginBottom: "20px" }}>
                                        <div style={{
                                            width: "50px",
                                            height: "50px",
                                            borderRadius: "15px",
                                            background: `${event.color}15`,
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            color: event.color,
                                            border: `1px solid ${event.color}30`
                                        }}>
                                            {event.icon}
                                        </div>
                                    </div>

                                    <h3 style={{ fontFamily: "Montserrat, sans-serif", fontSize: "1.2rem", fontWeight: 700, color: "#fff", marginBottom: "12px", letterSpacing: "-0.01em" }}>{event.title}</h3>
                                    <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.95rem", lineHeight: 1.7 }}>{event.desc}</p>
                                </motion.div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <style jsx global>{`
        @media (max-width: 900px) {
          .timeline-line { left: 40px !important; transform: none !important; }
          .timeline-item { justify-content: flex-start !important; padding-left: 80px !important; padding-right: 0 !important; }
          .timeline-item div:nth-child(1) { left: 40px !important; transform: translateX(-50%) !important; }
          .timeline-item div:nth-child(2) { margin-left: 0 !important; max-width: 100% !important; }
        }
      `}</style>
        </section>
    );
}
