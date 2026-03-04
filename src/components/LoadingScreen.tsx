"use client";
import { useEffect, useState, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

const COLORS = ["#00C9A7", "#FF007A", "#6C5CE7", "#00B4D8"];
const LOAD_DURATION_MS = 3000;

function ParticleField() {
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);

    const particles = useMemo(() =>
        Array.from({ length: 80 }, (_, i) => ({
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() * 2 + 0.5,
            delay: Math.random() * 2,
            duration: 3 + Math.random() * 4,
            dx: (Math.random() - 0.5) * 10,
            dy: 20 + Math.random() * 20,
            color: COLORS[Math.floor(Math.random() * COLORS.length)],
        }))
        , []);

    if (!mounted) return null;

    return (
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
            {particles.map((p) => (
                <motion.div
                    key={p.id}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{
                        opacity: [0, 0.8, 0],
                        scale: [0, 1, 0],
                        x: [`${p.x}vw`, `${p.x + (Math.random() - 0.5) * 10}vw`],
                        y: [`${p.y}vh`, `${p.y - 20 - Math.random() * 20}vh`],
                    }}
                    transition={{
                        duration: p.duration,
                        delay: p.delay,
                        repeat: Infinity,
                        ease: "easeOut",
                    }}
                    style={{
                        position: "absolute",
                        left: 0, top: 0,
                        width: p.size,
                        height: p.size,
                        borderRadius: "50%",
                        background: p.color,
                        boxShadow: `0 0 ${p.size * 4}px ${p.color}`,
                    }}
                />
            ))}
        </div>
    );
}

function GridLines() {
    return (
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
            {/* Horizontal scanlines */}
            {Array.from({ length: 20 }, (_, i) => (
                <motion.div
                    key={`h-${i}`}
                    initial={{ scaleX: 0, opacity: 0 }}
                    animate={{ scaleX: 1, opacity: [0, 0.07, 0.07] }}
                    transition={{ duration: 0.5, delay: i * 0.05, ease: "easeOut" }}
                    style={{
                        position: "absolute",
                        left: 0,
                        top: `${(i + 1) * 5}%`,
                        width: "100%",
                        height: "1px",
                        background: "linear-gradient(90deg, transparent, rgba(0,201,167,0.15), transparent)",
                        transformOrigin: "left center",
                    }}
                />
            ))}
            {/* Vertical lines */}
            {Array.from({ length: 12 }, (_, i) => (
                <motion.div
                    key={`v-${i}`}
                    initial={{ scaleY: 0, opacity: 0 }}
                    animate={{ scaleY: 1, opacity: [0, 0.05, 0.05] }}
                    transition={{ duration: 0.8, delay: i * 0.06, ease: "easeOut" }}
                    style={{
                        position: "absolute",
                        top: 0,
                        left: `${(i + 1) * 8.33}%`,
                        width: "1px",
                        height: "100%",
                        background: "linear-gradient(to bottom, transparent, rgba(0,201,167,0.12), transparent)",
                        transformOrigin: "center top",
                    }}
                />
            ))}
        </div>
    );
}

function ScanLine() {
    return (
        <motion.div
            animate={{ y: ["-5%", "105%"] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
            style={{
                position: "absolute",
                left: 0,
                width: "100%",
                height: "60px",
                background: "linear-gradient(to bottom, transparent, rgba(0,201,167,0.04), transparent)",
                pointerEvents: "none",
                zIndex: 2,
            }}
        />
    );
}

const PHASES = [
    "INITIALIZING_SYSTEM",
    "LOADING_NEURAL_NET",
    "CONNECTING_CIPHER",
    "DEPLOYING_STACK",
    "LAUNCHING_PORTFOLIO",
];

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
    const [progress, setProgress] = useState(0);
    const [phase, setPhase] = useState(0);
    const [glitch, setGlitch] = useState(false);
    const [complete, setComplete] = useState(false);
    const [showName, setShowName] = useState(false);
    const [charIndex, setCharIndex] = useState(0);
    const name = "SAHIL PANDEY";

    useEffect(() => {
        // Progress counter
        const step = 100 / (LOAD_DURATION_MS / 30);
        const timer = setInterval(() => {
            setProgress(prev => {
                const next = Math.min(prev + step + (Math.random() * step * 0.5), 100);
                if (next >= 100) {
                    clearInterval(timer);
                    setTimeout(() => setComplete(true), 400);
                    setTimeout(() => onComplete(), 1400);
                }
                return next;
            });
        }, 30);

        // Phase cycling
        const phaseTimer = setInterval(() => {
            setPhase(p => Math.min(p + 1, PHASES.length - 1));
        }, LOAD_DURATION_MS / PHASES.length);

        // Glitch bursts
        const glitchTimer = setInterval(() => {
            setGlitch(true);
            setTimeout(() => setGlitch(false), 120);
        }, 900);

        // Name reveal
        setTimeout(() => {
            setShowName(true);
        }, 300);

        return () => {
            clearInterval(timer);
            clearInterval(phaseTimer);
            clearInterval(glitchTimer);
        };
    }, [onComplete]);

    // Character-by-character name reveal
    useEffect(() => {
        if (!showName) return;
        if (charIndex >= name.length) return;
        const t = setTimeout(() => setCharIndex(c => c + 1), 80);
        return () => clearTimeout(t);
    }, [showName, charIndex]);

    const displayedName = name.slice(0, charIndex);
    const remaining = name.slice(charIndex);

    return (
        <AnimatePresence>
            {!complete ? (
                <motion.div
                    key="loader"
                    exit={{
                        opacity: 0,
                        scale: 1.08,
                        filter: "blur(30px)",
                        transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] }
                    }}
                    style={{
                        position: "fixed",
                        inset: 0,
                        zIndex: 99999,
                        background: "#020202",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        overflow: "hidden",
                    }}
                >
                    {/* Ambient background glows */}
                    <motion.div
                        animate={{
                            scale: [1, 1.3, 1],
                            opacity: [0.15, 0.3, 0.15],
                            x: ["-30%", "-20%", "-30%"],
                        }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                        style={{
                            position: "absolute", bottom: "-10%", left: "10%",
                            width: "800px", height: "800px",
                            background: "radial-gradient(circle, #6C5CE750, transparent 70%)",
                            filter: "blur(80px)", pointerEvents: "none",
                        }}
                    />
                    <motion.div
                        animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.12, 0.25, 0.12],
                            x: ["30%", "20%", "30%"],
                        }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                        style={{
                            position: "absolute", top: "-10%", right: "10%",
                            width: "600px", height: "600px",
                            background: "radial-gradient(circle, #FF007A50, transparent 70%)",
                            filter: "blur(80px)", pointerEvents: "none",
                        }}
                    />
                    <motion.div
                        animate={{ scale: [1, 1.4, 1], opacity: [0.1, 0.2, 0.1] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                        style={{
                            position: "absolute",
                            width: "500px", height: "500px",
                            background: "radial-gradient(circle, #00C9A730, transparent 70%)",
                            filter: "blur(60px)", pointerEvents: "none",
                        }}
                    />

                    <GridLines />
                    <ScanLine />
                    <ParticleField />

                    {/* Corner brackets — cinematic HUD */}
                    {[
                        { top: "24px", left: "24px", borderTop: "2px solid #00C9A7", borderLeft: "2px solid #00C9A7" },
                        { top: "24px", right: "24px", borderTop: "2px solid #00C9A7", borderRight: "2px solid #00C9A7" },
                        { bottom: "24px", left: "24px", borderBottom: "2px solid #00C9A7", borderLeft: "2px solid #00C9A7" },
                        { bottom: "24px", right: "24px", borderBottom: "2px solid #00C9A7", borderRight: "2px solid #00C9A7" },
                    ].map((style, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 + i * 0.1, duration: 0.4 }}
                            style={{
                                position: "absolute",
                                width: "40px", height: "40px",
                                ...style,
                            }}
                        />
                    ))}

                    {/* Main content */}
                    <div style={{ position: "relative", zIndex: 10, display: "flex", flexDirection: "column", alignItems: "center", gap: "40px" }}>

                        {/* Logo + rings */}
                        <div style={{ position: "relative", width: "160px", height: "160px", display: "flex", alignItems: "center", justifyContent: "center" }}>

                            {/* Orbiting rings */}
                            {[
                                { size: 160, duration: 3, color: "#00C9A7", dash: "4 8" },
                                { size: 200, duration: 5, color: "#6C5CE7", dash: "2 12", dir: -1 },
                                { size: 240, duration: 8, color: "#FF007A", dash: "1 6", dir: -1 },
                            ].map((ring, i) => (
                                <motion.svg
                                    key={i}
                                    animate={{ rotate: (ring as any).dir === -1 ? -360 : 360 }}
                                    transition={{ duration: ring.duration, repeat: Infinity, ease: "linear" }}
                                    style={{
                                        position: "absolute",
                                        width: ring.size,
                                        height: ring.size,
                                    }}
                                    viewBox={`0 0 ${ring.size} ${ring.size}`}
                                >
                                    <circle
                                        cx={ring.size / 2}
                                        cy={ring.size / 2}
                                        r={ring.size / 2 - 2}
                                        fill="none"
                                        stroke={ring.color}
                                        strokeWidth="1"
                                        strokeDasharray={ring.dash}
                                        strokeOpacity="0.6"
                                    />
                                    {/* Bright dot on ring */}
                                    <circle
                                        cx={ring.size / 2}
                                        cy="2"
                                        r="4"
                                        fill={ring.color}
                                        style={{ filter: `drop-shadow(0 0 6px ${ring.color})` }}
                                    />
                                </motion.svg>
                            ))}

                            {/* Core logo */}
                            <motion.div
                                initial={{ scale: 0, rotate: -180, opacity: 0 }}
                                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                                transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.1 }}
                                style={{
                                    width: "100px",
                                    height: "100px",
                                    background: "linear-gradient(135deg, #00C9A7, #6C5CE7, #FF007A)",
                                    borderRadius: "28px",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    fontSize: "2.8rem",
                                    fontWeight: 900,
                                    fontFamily: "Bebas Neue, cursive",
                                    color: "#020202",
                                    position: "relative",
                                    zIndex: 5,
                                    boxShadow: "0 0 60px rgba(0,201,167,0.6), 0 0 120px rgba(108,92,231,0.3), inset 0 1px 0 rgba(255,255,255,0.2)",
                                }}
                            >
                                {/* Glitch offset */}
                                {glitch && (
                                    <>
                                        <span style={{ position: "absolute", color: "#FF007A", transform: "translate(-3px, 1px)", opacity: 0.7, mixBlendMode: "screen" }}>SP</span>
                                        <span style={{ position: "absolute", color: "#00B4D8", transform: "translate(3px, -1px)", opacity: 0.7, mixBlendMode: "screen" }}>SP</span>
                                    </>
                                )}
                                SP
                            </motion.div>
                        </div>

                        {/* Name reveal */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: showName ? 1 : 0 }}
                            style={{ textAlign: "center" }}
                        >
                            <div style={{
                                fontFamily: "Bebas Neue, cursive",
                                fontSize: "clamp(2.5rem, 8vw, 5rem)",
                                letterSpacing: "0.15em",
                                lineHeight: 1,
                                position: "relative",
                            }}>
                                <span style={{
                                    background: "linear-gradient(135deg, #ffffff, #00C9A7, #6C5CE7)",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    backgroundClip: "text",
                                    filter: glitch ? "blur(1px)" : "none",
                                    display: "inline"
                                }}>
                                    {displayedName}
                                </span>
                                {/* Cursor blink */}
                                {charIndex < name.length && (
                                    <motion.span
                                        animate={{ opacity: [1, 0, 1] }}
                                        transition={{ duration: 0.5, repeat: Infinity }}
                                        style={{ color: "#00C9A7", display: "inline-block", marginLeft: "2px" }}
                                    >|</motion.span>
                                )}
                                {/* Placeholder for layout stability */}
                                <span style={{ visibility: "hidden", position: "absolute" }}>{remaining}</span>
                            </div>
                            <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: charIndex === name.length ? 1 : 0, y: charIndex === name.length ? 0 : 10 }}
                                transition={{ duration: 0.5 }}
                                style={{
                                    fontFamily: "Orbitron, sans-serif",
                                    fontSize: "0.65rem",
                                    letterSpacing: "0.5em",
                                    color: "rgba(255,255,255,0.4)",
                                    marginTop: "12px",
                                    textTransform: "uppercase",
                                }}
                            >
                                Full Stack · AI Builder · Rapper
                            </motion.p>
                        </motion.div>

                        {/* Progress section */}
                        <div style={{ width: "min(400px, 80vw)", display: "flex", flexDirection: "column", gap: "12px" }}>

                            {/* Phase text */}
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                <motion.span
                                    key={phase}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    style={{
                                        fontFamily: "Orbitron, sans-serif",
                                        fontSize: "0.55rem",
                                        letterSpacing: "0.3em",
                                        color: "#00C9A7",
                                    }}
                                >
                                    {PHASES[phase]}
                                </motion.span>
                                <span style={{
                                    fontFamily: "Orbitron, sans-serif",
                                    fontSize: "0.65rem",
                                    color: "rgba(255,255,255,0.5)",
                                    letterSpacing: "0.1em"
                                }}>
                                    {Math.floor(progress)}%
                                </span>
                            </div>

                            {/* Main progress bar */}
                            <div style={{
                                height: "3px",
                                background: "rgba(255,255,255,0.06)",
                                borderRadius: "10px",
                                overflow: "visible",
                                position: "relative",
                            }}>
                                <motion.div
                                    style={{
                                        height: "100%",
                                        width: `${progress}%`,
                                        background: "linear-gradient(90deg, #00C9A7, #6C5CE7, #FF007A)",
                                        borderRadius: "10px",
                                        position: "relative",
                                        boxShadow: "0 0 12px rgba(0,201,167,0.8), 0 0 30px rgba(108,92,231,0.4)",
                                    }}
                                >
                                    {/* Glow tip */}
                                    <div style={{
                                        position: "absolute",
                                        right: 0,
                                        top: "50%",
                                        transform: "translate(50%, -50%)",
                                        width: "8px",
                                        height: "8px",
                                        borderRadius: "50%",
                                        background: "#fff",
                                        boxShadow: "0 0 10px #00C9A7, 0 0 20px #00C9A7",
                                    }} />
                                </motion.div>
                            </div>

                            {/* Mini sub-bars */}
                            <div style={{ display: "flex", gap: "4px" }}>
                                {Array.from({ length: 20 }, (_, i) => (
                                    <motion.div
                                        key={i}
                                        animate={{
                                            background: progress > (i / 20) * 100
                                                ? ["#00C9A7", "#6C5CE7", "#FF007A"][i % 3]
                                                : "rgba(255,255,255,0.06)",
                                            boxShadow: progress > (i / 20) * 100
                                                ? `0 0 6px ${["#00C9A7", "#6C5CE7", "#FF007A"][i % 3]}`
                                                : "none",
                                        }}
                                        transition={{ duration: 0.3 }}
                                        style={{
                                            flex: 1,
                                            height: "3px",
                                            borderRadius: "2px",
                                        }}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Bottom quote */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: progress > 30 ? 1 : 0, y: progress > 30 ? 0 : 20 }}
                        transition={{ duration: 0.8 }}
                        style={{
                            position: "absolute",
                            bottom: "40px",
                            textAlign: "center",
                        }}
                    >
                        <span style={{
                            fontFamily: "Orbitron, sans-serif",
                            fontSize: "0.55rem",
                            letterSpacing: "0.6em",
                            color: "rgba(255,255,255,0.15)",
                            textTransform: "uppercase",
                        }}>
                            // CODE MET THE CULTURE
                        </span>
                    </motion.div>

                    {/* Side HUD labels */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 0.3, x: 0 }}
                        transition={{ delay: 0.5 }}
                        style={{
                            position: "absolute", left: "30px", top: "50%",
                            transform: "translateY(-50%) rotate(-90deg)",
                            fontFamily: "Orbitron, sans-serif",
                            fontSize: "0.5rem",
                            letterSpacing: "0.4em",
                            color: "#00C9A7",
                        }}
                    >
                        PORTFOLIO_v2025
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 0.3, x: 0 }}
                        transition={{ delay: 0.5 }}
                        style={{
                            position: "absolute", right: "30px", top: "50%",
                            transform: "translateY(-50%) rotate(90deg)",
                            fontFamily: "Orbitron, sans-serif",
                            fontSize: "0.5rem",
                            letterSpacing: "0.4em",
                            color: "#FF007A",
                        }}
                    >
                        SYSTEM_ONLINE
                    </motion.div>
                </motion.div>
            ) : null}
        </AnimatePresence>
    );
}
