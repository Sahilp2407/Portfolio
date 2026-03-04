"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    CheckCircle2,
    Briefcase,
    Rocket,
    Users,
    Zap
} from "lucide-react";
import { useSoundContext } from "@/context/SoundContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import CursorSpotlight from "@/components/CursorSpotlight";
import { ReactLenis } from "lenis/react";

// --- Components ---

const TiltCard = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => {
    const [rotate, setRotate] = useState({ x: 0, y: 0 });

    const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const card = e.currentTarget;
        const box = card.getBoundingClientRect();
        const x = e.clientX - box.left;
        const y = e.clientY - box.top;
        const centerX = box.width / 2;
        const centerY = box.height / 2;
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        setRotate({ x: rotateX, y: rotateY });
    };

    const onMouseLeave = () => {
        setRotate({ x: 0, y: 0 });
    };

    return (
        <motion.div
            onMouseMove={onMouseMove}
            onMouseLeave={onMouseLeave}
            animate={{ rotateX: rotate.x, rotateY: rotate.y }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            style={{ perspective: "1000px" }}
            className={className}
        >
            {children}
        </motion.div>
    );
};

const PricingCard = ({
    plan,
    price,
    description,
    features,
    buttonText,
    highlight = false,
    color = "#00C9A7",
    whatsappMessage = ""
}: any) => {
    const [isRedirecting, setIsRedirecting] = useState(false);
    const [showTooltip, setShowTooltip] = useState(false);
    const PHONE_NUMBER = "919975027178";
    const { playHover, playClick } = useSoundContext();

    const handleAction = () => {
        playClick();
        setIsRedirecting(true);
        const encodedMsg = encodeURIComponent(whatsappMessage);
        const url = `https://wa.me/${PHONE_NUMBER}?text=${encodedMsg}`;

        setTimeout(() => {
            window.open(url, "_blank");
            setIsRedirecting(false);
        }, 1500);
    };

    return (
        <TiltCard className="h-full">
            <div
                style={{
                    background: highlight ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.02)",
                    border: `1px solid ${highlight ? color : "rgba(255,255,255,0.1)"}`,
                    borderRadius: "24px",
                    padding: "40px 32px",
                    position: "relative",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    transition: "all 0.3s ease",
                    boxShadow: highlight ? `0 0 40px ${color}20` : "none",
                    zIndex: 1,
                    overflow: "hidden"
                }}
            >
                {highlight && (
                    <div style={{
                        position: "absolute",
                        top: "20px",
                        right: "-35px",
                        background: color,
                        color: "#000",
                        fontSize: "0.65rem",
                        fontWeight: 800,
                        padding: "4px 40px",
                        transform: "rotate(45deg)",
                        fontFamily: "Orbitron",
                        letterSpacing: "0.1em"
                    }}>
                        POPULAR
                    </div>
                )}

                <div style={{ marginBottom: "32px" }}>
                    <h3 style={{ fontFamily: "Orbitron", fontSize: "0.9rem", color: color, letterSpacing: "0.2em", marginBottom: "8px" }}>{plan}</h3>
                    <div style={{ display: "flex", alignItems: "baseline", gap: "8px" }}>
                        <span style={{ fontSize: price.includes("₹") ? "2.5rem" : "1.8rem", fontWeight: 800, fontFamily: "Montserrat" }}>{price}</span>
                    </div>
                    <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.85rem", marginTop: "12px" }}>{description}</p>
                </div>

                <div style={{ flex: 1, marginBottom: "40px" }}>
                    <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "16px" }}>
                        {features.map((feature: string, i: number) => (
                            <li key={i} style={{ display: "flex", alignItems: "center", gap: "12px", fontSize: "0.85rem", color: "rgba(255,255,255,0.8)" }}>
                                <CheckCircle2 size={16} color={color} style={{ flexShrink: 0 }} />
                                {feature}
                            </li>
                        ))}
                    </ul>
                </div>

                <div style={{ position: "relative" }}>
                    <AnimatePresence>
                        {showTooltip && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 10 }}
                                style={{
                                    position: "absolute",
                                    bottom: "110%",
                                    left: "50%",
                                    transform: "translateX(-50%)",
                                    background: "#000",
                                    border: `1px solid ${color}`,
                                    color: "#fff",
                                    padding: "8px 12px",
                                    borderRadius: "8px",
                                    fontSize: "0.65rem",
                                    whiteSpace: "nowrap",
                                    fontFamily: "Orbitron",
                                    zIndex: 100,
                                    pointerEvents: "none"
                                }}
                            >
                                <div style={{ position: "absolute", bottom: "-6px", left: "50%", transform: "translateX(-50%) rotate(45deg)", width: "10px", height: "10px", background: "#000", borderRight: `1px solid ${color}`, borderBottom: `1px solid ${color}` }}></div>
                                Opens WhatsApp to start the conversation
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <button
                        onClick={handleAction}
                        onMouseEnter={() => { setShowTooltip(true); playHover(); }}
                        onMouseLeave={() => setShowTooltip(false)}
                        className={highlight ? "btn-primary" : "btn-outline"}
                        style={{ width: "100%", justifyContent: "center" }}
                    >
                        {buttonText}
                    </button>

                    <AnimatePresence>
                        {isRedirecting && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                style={{
                                    position: "absolute",
                                    top: "120%",
                                    left: 0,
                                    right: 0,
                                    textAlign: "center",
                                    color: color,
                                    fontSize: "0.7rem",
                                    fontFamily: "Orbitron",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    gap: "8px"
                                }}
                            >
                                <div style={{ width: "12px", height: "12px", border: "2px solid currentColor", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 1s linear infinite" }}></div>
                                Opening WhatsApp... 🚀
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </TiltCard>
    );
};

// --- Page ---

export default function HireMe() {
    return (
        <ReactLenis root options={{ lerp: 0.1, duration: 1.5, smoothWheel: true }}>
            <CustomCursor />
            <CursorSpotlight />
            <Navbar />

            <main style={{ minHeight: "100vh", paddingTop: "140px", paddingBottom: "100px", background: "#050505", position: "relative" }}>
                {/* Background effects */}
                <div style={{ position: "fixed", top: "10%", left: "50%", transform: "translateX(-50%)", width: "80vw", height: "60vh", background: "radial-gradient(circle, rgba(108, 92, 231, 0.05) 0%, transparent 70%)", filter: "blur(100px)", pointerEvents: "none", zIndex: 0 }}></div>

                <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px", position: "relative", zIndex: 1 }}>

                    {/* Header */}
                    <div style={{ textAlign: "center", marginBottom: "80px" }}>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <h1 style={{ fontFamily: "Bebas Neue", fontSize: "clamp(3.5rem, 10vw, 7rem)", lineHeight: 0.9, marginBottom: "20px" }}>
                                WORK WITH <span className="gradient-text">SAHIL PANDEY</span>
                            </h1>
                            <p style={{ fontFamily: "Orbitron", fontSize: "clamp(0.8rem, 2vw, 1.1rem)", color: "rgba(255,255,255,0.6)", letterSpacing: "0.2em", textTransform: "uppercase" }}>
                                High-end Freelance solutions
                            </p>
                        </motion.div>
                    </div>

                    {/* Main Content */}
                    <div style={{ position: "relative", zIndex: 1 }}>
                        <motion.section
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1 }}
                        >
                            <div style={{ textAlign: "center", marginBottom: "60px" }}>
                                <span style={{ color: "#FF007A", fontFamily: "Orbitron", fontSize: "0.7rem", letterSpacing: "0.5em", textTransform: "uppercase" }}>// FREELANCE_PROTOCOLS</span>
                                <h2 style={{ fontFamily: "Bebas Neue", fontSize: "clamp(3rem, 6vw, 5rem)", marginTop: "16px" }}>INVESTMENT <span style={{ color: "#FF007A" }}>PLANS</span></h2>
                                <p style={{ color: "rgba(255,255,255,0.4)", marginTop: "12px", maxWidth: "600px", margin: "12px auto 0" }}>
                                    Transparent pricing for high-end digital solutions. Limited freelance slots available each month to ensure peak quality.
                                </p>
                            </div>

                            {/* Pricing Cards Container with Horizontal Scroll */}
                            <div style={{
                                overflowX: "auto",
                                paddingBottom: "40px",
                                marginBottom: "-40px", // Offset padding
                                paddingLeft: "4px", // To show card shadows
                                paddingRight: "4px",
                                msOverflowStyle: "none",
                                scrollbarWidth: "none"
                            }} className="pricing-scroll-container">
                                <div style={{
                                    display: "grid",
                                    gridTemplateColumns: "repeat(4, 1fr)",
                                    gap: "24px",
                                    minWidth: "1100px" // Ensure cards don't squish too much
                                }} className="mobile-pricing-grid">
                                    <PricingCard
                                        plan="BASIC PLAN"
                                        price="₹9,999"
                                        description="For small websites / landing pages"
                                        color="#00C9A7"
                                        whatsappMessage="Hi Sahil, I visited your portfolio and I’m interested in the BASIC PLAN (₹9,999). I’d like to discuss my project."
                                        features={[
                                            "1 modern responsive website",
                                            "clean UI design",
                                            "mobile responsive",
                                            "SEO friendly structure",
                                            "delivery within 5 days",
                                            "2 revisions"
                                        ]}
                                        buttonText="Start Basic Project"
                                    />
                                    <PricingCard
                                        plan="STANDARD PLAN"
                                        price="₹17,999"
                                        description="Business websites or advanced UI"
                                        color="#6C5CE7"
                                        highlight={true}
                                        whatsappMessage="Hi Sahil, I visited your portfolio and I’m interested in the STANDARD PLAN (₹17,999). Can we discuss the project details?"
                                        features={[
                                            "multi-page website",
                                            "modern UI/UX design",
                                            "advanced animations",
                                            "performance optimization",
                                            "responsive for all devices",
                                            "basic SEO setup",
                                            "4 revisions",
                                            "delivery within 10 days"
                                        ]}
                                        buttonText="Start Standard Project"
                                    />
                                    <PricingCard
                                        plan="PREMIUM PLAN"
                                        price="₹24,999"
                                        description="High-end websites / startups"
                                        color="#FF007A"
                                        whatsappMessage="Hi Sahil, I visited your portfolio and I’m interested in the PREMIUM PLAN (₹24,999). I want a high-quality website. Let’s discuss."
                                        features={[
                                            "premium UI/UX design",
                                            "complex animations",
                                            "custom components",
                                            "advanced architecture",
                                            "priority support",
                                            "unlimited revisions",
                                            "delivery within 14 days"
                                        ]}
                                        buttonText="Start Premium Project"
                                    />
                                    <PricingCard
                                        plan="CUSTOM PROJECT"
                                        price="Custom"
                                        description="Have a unique idea or large project?"
                                        color="#00B4D8"
                                        whatsappMessage="Hi Sahil, I visited your portfolio and I have a custom project idea. Can we discuss pricing and requirements?"
                                        features={[
                                            "tailored solution",
                                            "flexible pricing",
                                            "custom features",
                                            "direct consultation",
                                            "enterprise scale",
                                            "dedicated support"
                                        ]}
                                        buttonText="Request Custom Quote"
                                    />
                                </div>
                            </div>

                            {/* Trust Signals */}
                            <div style={{
                                marginTop: "120px",
                                padding: "60px",
                                background: "rgba(255,255,255,0.02)",
                                borderRadius: "32px",
                                border: "1px solid rgba(255,255,255,0.05)",
                                textAlign: "center"
                            }}>
                                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "12px", marginBottom: "32px", color: "rgba(255,255,255,0.4)" }}>
                                    <Users size={18} />
                                    <span style={{ fontSize: "0.8rem", fontFamily: "Orbitron", letterSpacing: "0.2em" }}>TRUSTED BY STARTUPS AND CREATORS</span>
                                </div>

                                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "40px" }} className="mobile-stats-grid">
                                    <div>
                                        <h4 style={{ fontSize: "2.5rem", fontWeight: 800, color: "#00C9A7" }}>50+</h4>
                                        <p style={{ fontSize: "0.75rem", fontFamily: "Orbitron", color: "rgba(255,255,255,0.4)", marginTop: "8px" }}>PROJECTS COMPLETED</p>
                                    </div>
                                    <div>
                                        <h4 style={{ fontSize: "2.5rem", fontWeight: 800, color: "#FF007A" }}>99%</h4>
                                        <p style={{ fontSize: "0.75rem", fontFamily: "Orbitron", color: "rgba(255,255,255,0.4)", marginTop: "8px" }}>CLIENT SATISFACTION</p>
                                    </div>
                                    <div>
                                        <h4 style={{ fontSize: "2.5rem", fontWeight: 800, color: "#6C5CE7" }}>24/7</h4>
                                        <p style={{ fontSize: "0.75rem", fontFamily: "Orbitron", color: "rgba(255,255,255,0.4)", marginTop: "8px" }}>SUPPORT ACCESS</p>
                                    </div>
                                    <div>
                                        <h4 style={{ fontSize: "2.5rem", fontWeight: 800, color: "#00B4D8" }}>12k</h4>
                                        <p style={{ fontSize: "0.75rem", fontFamily: "Orbitron", color: "rgba(255,255,255,0.4)", marginTop: "8px" }}>GIT COMMITS</p>
                                    </div>
                                </div>

                                <div style={{ marginTop: "60px", padding: "30px", border: "1px dashed rgba(255,255,255,0.1)", borderRadius: "20px", display: "inline-block" }}>
                                    <p style={{ display: "flex", alignItems: "center", gap: "10px", color: "rgba(255,255,255,0.6)", fontSize: "0.9rem" }}>
                                        <Zap size={18} color="#FF007A" fill="#FF007A" />
                                        Limited freelance slots available each month. <span style={{ color: "#fff", fontWeight: 700 }}>Act fast!</span>
                                    </p>
                                </div>
                            </div>
                        </motion.section>
                    </div>
                </div>
            </main>

            <Footer />

            <style jsx global>{`
          .pricing-scroll-container::-webkit-scrollbar {
            display: none;
          }
          @media (max-width: 1200px) {
            .mobile-pricing-grid { 
                grid-template-columns: repeat(4, 300px) !important; 
                min-width: 1272px !important;
            }
            .pricing-scroll-container {
                overflow-x: auto !important;
                scrollbar-width: thin !important;
                scrollbar-color: var(--neon-pink) transparent !important;
            }
            .pricing-scroll-container::-webkit-scrollbar {
                display: block !important;
                height: 4px;
            }
          }
          @media (max-width: 768px) {
            .mobile-pricing-grid { 
                grid-template-columns: 1fr !important; 
                min-width: 100% !important;
            }
            .pricing-scroll-container {
                overflow-x: visible !important;
            }
            .mobile-stats-grid { grid-template-columns: 1fr 1fr !important; gap: 30px !important; }
          }
        `}</style>
        </ReactLenis>
    );
}
