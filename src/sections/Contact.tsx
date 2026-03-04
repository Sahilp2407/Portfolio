"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Github, Linkedin, Instagram, Twitter, Mail, MapPin, Send, CheckCircle, Sparkles, Activity } from "lucide-react";
import GSAPReveal from "@/components/GSAPReveal";
import Magnetic from "@/components/Magnetic";
import { DecryptText } from "@/components/DecryptText";

const socialLinks = [
    { icon: <Github size={20} />, href: "https://github.com/Sahilp2407", label: "GitHub", color: "#6e5494" },
    { icon: <Linkedin size={20} />, href: "https://www.linkedin.com/in/sahil-pandey-7508b6317", label: "LinkedIn", color: "#0077b5" },
    { icon: <Instagram size={20} />, href: "https://www.instagram.com/isthat__sahil/", label: "Instagram", color: "#e1306c" },
    { icon: <Twitter size={20} />, href: "#", label: "Twitter", color: "#1da1f2" },
];

export default function Contact() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-100px" });
    const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("sending");
        setTimeout(() => setStatus("sent"), 2000);
    };

    return (
        <section id="contact" ref={ref} style={{ padding: "160px 0", position: "relative", background: "#050505", overflow: "hidden" }}>
            {/* Neural Fog Background */}
            <div style={{
                position: "absolute",
                top: "20%",
                right: "-10%",
                width: "600px",
                height: "600px",
                borderRadius: "50%",
                background: "radial-gradient(circle, rgba(108,92,231,0.08) 0%, transparent 70%)",
                filter: "blur(100px)",
                pointerEvents: "none"
            }} />

            <div style={{
                position: "absolute",
                bottom: "-10%",
                left: "-5%",
                width: "500px",
                height: "500px",
                borderRadius: "50%",
                background: "radial-gradient(circle, rgba(0,201,167,0.08) 0%, transparent 70%)",
                filter: "blur(100px)",
                pointerEvents: "none"
            }} />

            <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
                <div style={{ textAlign: "center", marginBottom: "100px" }}>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={inView ? { opacity: 1 } : {}}
                        transition={{ delay: 0.1 }}
                        style={{ fontFamily: "Orbitron, sans-serif", fontSize: "0.65rem", letterSpacing: "0.45em", textTransform: "uppercase", color: "#00C9A7", marginBottom: "16px" }}
                    >
                        // ESTABLISH_UPLINK
                    </motion.p>

                    <GSAPReveal>
                        <h2 style={{ fontFamily: "Bebas Neue, cursive", fontSize: "clamp(4rem, 10vw, 8rem)", letterSpacing: "0.02em", color: "#ffffff", lineHeight: 0.9 }}>
                            <DecryptText text="CONTACT" trigger={inView} speed={50} /> <span style={{ background: "linear-gradient(135deg, #00C9A7, #6C5CE7, #FF007A)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>TERMINAL</span>
                        </h2>
                    </GSAPReveal>
                </div>

                <div style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1.2fr",
                    gap: "100px",
                    alignItems: "center"
                }} className="contact-grid">

                    {/* Left: Communication Hub */}
                    <div style={{ paddingRight: "40px" }}>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
                            animate={inView ? { opacity: 1, scale: 1, filter: "blur(0px)" } : {}}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: "100px", padding: "8px 16px", marginBottom: "24px" }}>
                                <Sparkles size={12} color="#00C9A7" />
                                <span style={{ fontSize: "0.6rem", fontFamily: "Orbitron", letterSpacing: "0.1em", color: "rgba(255,255,255,0.4)" }}>AVAILABLE_FOR_FLAME_IDEAS</span>
                            </div>

                            <h3 style={{ fontFamily: "Montserrat, sans-serif", fontSize: "2.5rem", fontWeight: 800, color: "#fff", marginBottom: "24px", letterSpacing: "-0.03em", lineHeight: 1.1 }}>Let&apos;s build the future <span style={{ color: "#00C9A7" }}>together.</span></h3>
                            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "1.1rem", lineHeight: 1.8, marginBottom: "48px" }}>
                                Whether you have a project in mind, a vision to share, or just want to discuss the convergence of code and culture — I&apos;m one transmission away.
                            </p>

                            <div style={{ display: "flex", flexDirection: "column", gap: "32px", marginBottom: "60px" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
                                    <div style={{ width: "64px", height: "64px", borderRadius: "20px", background: "rgba(0,201,167,0.05)", border: "1px solid rgba(0,201,167,0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "#00C9A7", boxShadow: "0 10px 30px rgba(0,201,167,0.1)" }}>
                                        <Mail size={24} />
                                    </div>
                                    <div>
                                        <p style={{ fontSize: "0.65rem", fontFamily: "Orbitron, sans-serif", color: "rgba(255,255,255,0.3)", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "4px" }}>Email Master</p>
                                        <p style={{ color: "#fff", fontWeight: 700, fontSize: "1.1rem", letterSpacing: "0.02em" }}>sahilpandey2407@gmail.com</p>
                                    </div>
                                </div>
                                <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
                                    <div style={{ width: "64px", height: "64px", borderRadius: "20px", background: "rgba(108,92,231,0.05)", border: "1px solid rgba(108,92,231,0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "#6C5CE7", boxShadow: "0 10px 30px rgba(108,92,231,0.1)" }}>
                                        <MapPin size={24} />
                                    </div>
                                    <div>
                                        <p style={{ fontSize: "0.65rem", fontFamily: "Orbitron, sans-serif", color: "rgba(255,255,255,0.3)", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "4px" }}>Current Sector</p>
                                        <p style={{ color: "#fff", fontWeight: 700, fontSize: "1.1rem", letterSpacing: "0.02em" }}>Mumbai, MH, India 🇮🇳</p>
                                    </div>
                                </div>
                            </div>

                            <div style={{ display: "flex", gap: "16px" }}>
                                {socialLinks.map((link) => (
                                    <Magnetic key={link.label}>
                                        <a
                                            href={link.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            style={{
                                                width: "56px",
                                                height: "56px",
                                                borderRadius: "18px",
                                                background: "rgba(255,255,255,0.02)",
                                                border: "1px solid rgba(255,255,255,0.05)",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                color: "rgba(255,255,255,0.3)",
                                                transition: "all 0.4s cubic-bezier(0.23, 1, 0.32, 1)",
                                            }}
                                            onMouseEnter={(e) => {
                                                const el = e.currentTarget as HTMLElement;
                                                el.style.color = link.color;
                                                el.style.borderColor = `${link.color}50`;
                                                el.style.background = `${link.color}10`;
                                                el.style.boxShadow = `0 15px 35px ${link.color}20`;
                                            }}
                                            onMouseLeave={(e) => {
                                                const el = e.currentTarget as HTMLElement;
                                                el.style.color = "rgba(255,255,255,0.3)";
                                                el.style.borderColor = "rgba(255,255,255,0.05)";
                                                el.style.background = "rgba(255,255,255,0.02)";
                                                el.style.boxShadow = "none";
                                            }}
                                        >
                                            {link.icon}
                                        </a>
                                    </Magnetic>
                                ))}
                            </div>
                        </motion.div>
                    </div>

                    {/* Right: The Data Form */}
                    <motion.div
                        initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
                        animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
                        transition={{ duration: 1, delay: 0.3 }}
                    >
                        <div style={{
                            background: "rgba(255,255,255,0.02)",
                            border: "1px solid rgba(255,255,255,0.05)",
                            borderRadius: "40px",
                            padding: "60px",
                            backdropFilter: "blur(30px)",
                            position: "relative",
                            boxShadow: "0 40px 100px -30px rgba(0,0,0,0.5)"
                        }}>
                            {/* Form Header */}
                            <div style={{ marginBottom: "40px" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "8px" }}>
                                    <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#00C9A7", boxShadow: "0 0 10px #00C9A7" }} />
                                    <span style={{ fontFamily: "Orbitron", fontSize: "0.6rem", color: "#00C9A7", letterSpacing: "0.15em" }}>UPLINK_ENCRYPTED</span>
                                </div>
                                <h4 style={{ fontFamily: "Bebas Neue", fontSize: "2rem", color: "#fff", margin: 0 }}>System Broadcast</h4>
                            </div>

                            {status === "sent" ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    style={{ textAlign: "center", padding: "40px 0" }}
                                >
                                    <div style={{ color: "#00C9A7", marginBottom: "24px", display: "flex", justifyContent: "center" }}>
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            transition={{ type: "spring", stiffness: 200, damping: 10 }}
                                        >
                                            <CheckCircle size={80} />
                                        </motion.div>
                                    </div>
                                    <h4 style={{ fontFamily: "Bebas Neue", fontSize: "2.5rem", color: "#fff", marginBottom: "16px" }}>DATA TRANSFERRED</h4>
                                    <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "1rem", lineHeight: 1.6 }}>Transmission successfully received. Sahil will review and respond shortly.</p>
                                    <Magnetic>
                                        <button
                                            onClick={() => setStatus("idle")}
                                            style={{
                                                marginTop: "40px",
                                                background: "rgba(0,201,167,0.1)",
                                                border: `1px solid #00C9A7`,
                                                color: "#00C9A7",
                                                padding: "14px 32px",
                                                borderRadius: "100px",
                                                fontFamily: "Orbitron, sans-serif",
                                                fontSize: "0.75rem",
                                                cursor: "pointer",
                                                fontWeight: 600,
                                                letterSpacing: "0.1em"
                                            }}
                                        >
                                            RESET TERMINAL
                                        </button>
                                    </Magnetic>
                                </motion.div>
                            ) : (
                                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
                                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "32px" }} className="form-row">
                                        <div className="input-field">
                                            <label style={{ fontSize: "0.65rem", fontFamily: "Orbitron, sans-serif", textTransform: "uppercase", color: "rgba(255,255,255,0.3)", marginBottom: "12px", display: "block", letterSpacing: "0.1em" }}>Broadcaster Identity</label>
                                            <input type="text" required placeholder="ENTR_NAME" className="input-glow" style={{ cursor: "none", width: "100%" }} />
                                        </div>
                                        <div className="input-field">
                                            <label style={{ fontSize: "0.65rem", fontFamily: "Orbitron, sans-serif", textTransform: "uppercase", color: "rgba(255,255,255,0.3)", marginBottom: "12px", display: "block", letterSpacing: "0.1em" }}>Communication IP</label>
                                            <input type="email" required placeholder="EMAIL_ADDR" className="input-glow" style={{ cursor: "none", width: "100%" }} />
                                        </div>
                                    </div>
                                    <div className="input-field">
                                        <label style={{ fontSize: "0.65rem", fontFamily: "Orbitron, sans-serif", textTransform: "uppercase", color: "rgba(255,255,255,0.3)", marginBottom: "12px", display: "block", letterSpacing: "0.1em" }}>Transmission Objective</label>
                                        <input type="text" required placeholder="SUBJECT" className="input-glow" style={{ cursor: "none", width: "100%" }} />
                                    </div>
                                    <div className="input-field">
                                        <label style={{ fontSize: "0.65rem", fontFamily: "Orbitron, sans-serif", textTransform: "uppercase", color: "rgba(255,255,255,0.3)", marginBottom: "12px", display: "block", letterSpacing: "0.1em" }}>The Transmission</label>
                                        <textarea required placeholder="VOICE_FEEDBACK..." rows={4} className="input-glow" style={{ resize: "none", cursor: "none", width: "100%" }}></textarea>
                                    </div>

                                    <Magnetic>
                                        <button
                                            type="submit"
                                            className="btn-primary"
                                            disabled={status === "sending"}
                                            style={{ width: "100%", justifyContent: "center", marginTop: "12px", height: "64px", fontSize: "1rem" }}
                                        >
                                            {status === "sending" ? (
                                                <span style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                                    <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>
                                                        <Activity size={18} />
                                                    </motion.div>
                                                    ENCRYPTING...
                                                </span>
                                            ) : (
                                                <>
                                                    <span style={{ letterSpacing: "0.2em" }}>INITIATE TRANSMISSION</span>
                                                    <Send size={18} />
                                                </>
                                            )}
                                        </button>
                                    </Magnetic>
                                </form>
                            )}
                        </div>
                    </motion.div>
                </div>
            </div>

            <style jsx global>{`
                @media (max-width: 960px) {
                    .contact-grid { grid-template-columns: 1fr !important; gap: 80px !important; }
                    .contact-grid > div:first-child { padding-right: 0 !important; }
                    .form-row { grid-template-columns: 1fr !important; }
                    .input-field { width: 100% !important; }
                }
            `}</style>
        </section>
    );
}
