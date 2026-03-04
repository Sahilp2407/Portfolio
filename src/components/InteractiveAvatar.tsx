"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import { Mic2, Crosshair, Zap, Activity } from "lucide-react";
import gsap from "gsap";

interface InteractiveAvatarProps {
    isPlaying: boolean;
    mousePosition: { x: number; y: number };
}

export default function InteractiveAvatar({ isPlaying, mousePosition }: InteractiveAvatarProps) {
    const avatarRef = useRef<HTMLDivElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const holographicRef = useRef<HTMLDivElement>(null);
    const [isHovered, setIsHovered] = useState(false);
    const [emotes, setEmotes] = useState<{ id: number; text: string; x: number; y: number }[]>([]);

    // GSAP QuickTo for ultra-smooth movement
    const xTo = useRef<any>(null);
    const yTo = useRef<any>(null);

    useEffect(() => {
        if (!avatarRef.current) return;

        // Initialize quickTo for high-performance tilt
        xTo.current = gsap.quickTo(avatarRef.current, "rotateY", { duration: 0.8, ease: "power3.out" });
        yTo.current = gsap.quickTo(avatarRef.current, "rotateX", { duration: 0.8, ease: "power3.out" });

        // Floating animation
        gsap.to(avatarRef.current, {
            y: -20,
            duration: 2.5,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });

        // Holographic flicker
        gsap.to(holographicRef.current, {
            opacity: 0.8,
            duration: 0.1,
            repeat: -1,
            yoyo: true,
            repeatDelay: 2,
            ease: "steps(1)"
        });
    }, []);

    useEffect(() => {
        if (xTo.current && yTo.current) {
            const tiltY = Math.max(-15, Math.min(15, mousePosition.x / 30));
            const tiltX = Math.max(-15, Math.min(15, -mousePosition.y / 30));
            xTo.current(tiltY);
            yTo.current(tiltX);
        }
    }, [mousePosition]);

    const triggerEmote = () => {
        const texts = ["RHYTHM_SYNC 🎵", "SYSTEM OVERHEAT 🔥", "GLITCH_OUT ⚡", "CODE_FLOW 👨‍💻", "BASS_BOOSTED 🔊"];
        const newEmote = {
            id: Date.now(),
            text: texts[Math.floor(Math.random() * texts.length)],
            x: (Math.random() * 100) - 50,
            y: -150 - (Math.random() * 50)
        };
        setEmotes(prev => [...prev.slice(-3), newEmote]);
        setTimeout(() => setEmotes(prev => prev.filter(e => e.id !== newEmote.id)), 2000);

        // Visual feedback on click
        gsap.to(avatarRef.current, {
            scale: 1.05,
            duration: 0.1,
            yoyo: true,
            repeat: 1
        });
    };

    return (
        <div
            ref={containerRef}
            onClick={triggerEmote}
            style={{
                position: "relative",
                width: "min(500px, 100vw)",
                height: "650px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                perspective: "1500px",
                cursor: "pointer"
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Emotes Overlay */}
            <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 10 }}>
                <AnimatePresence>
                    {emotes.map(emote => (
                        <motion.div
                            key={emote.id}
                            initial={{ opacity: 0, scale: 0.5, y: 0 }}
                            animate={{ opacity: 1, scale: 1.2, y: emote.y }}
                            exit={{ opacity: 0, scale: 1.5, y: emote.y - 100 }}
                            style={{
                                position: "absolute",
                                left: "50%",
                                top: "50%",
                                background: "rgba(0,0,0,0.85)",
                                border: "1px solid #00C9A7",
                                padding: "10px 20px",
                                borderRadius: "8px",
                                color: "#00C9A7",
                                fontFamily: "Orbitron",
                                fontSize: "0.75rem",
                                fontWeight: "bold",
                                letterSpacing: "0.15em",
                                marginLeft: emote.x,
                                whiteSpace: "nowrap",
                                boxShadow: "0 10px 30px rgba(0,201,167,0.4)",
                                backdropFilter: "blur(10px)",
                                transform: "translateX(-50%)"
                            }}
                        >
                            {emote.text}
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {/* HOLOGRAPHIC SOURCE / PORTAL BASE */}
            <div style={{
                position: "absolute",
                bottom: "5%",
                width: "350px",
                height: "80px",
                background: "rgba(0,201,167,0.05)",
                borderRadius: "50%",
                boxShadow: `0 0 100px ${isPlaying ? "#FF007A" : "#00C9A7"}, inset 0 0 40px rgba(0,0,0,0.8)`,
                border: `3px solid ${isPlaying ? "rgba(255,0,122,0.4)" : "rgba(0,201,167,0.4)"}`,
                transform: "rotateX(75deg)",
                zIndex: 0
            }}>
                {/* Rotating Data Rings */}
                {[...Array(4)].map((_, i) => (
                    <motion.div
                        key={i}
                        animate={{
                            rotate: i % 2 === 0 ? 360 : -360,
                            scale: isPlaying ? [1, 1.05, 1] : 1
                        }}
                        transition={{
                            rotate: { duration: 15 + i * 10, repeat: Infinity, ease: "linear" },
                            scale: { duration: 0.2, repeat: Infinity, ease: "easeInOut" }
                        }}
                        style={{
                            position: "absolute",
                            inset: -20 - i * 25,
                            borderRadius: "50%",
                            border: `1px ${i % 2 === 0 ? "solid" : "dashed"} ${isPlaying ? "#FF007A30" : "#00C9A730"}`,
                        }}
                    >
                        {/* Optional point indicators on rings */}
                        <div style={{ position: "absolute", top: "50%", left: 0, width: "6px", height: "6px", borderRadius: "50%", background: isPlaying ? "#FF007A" : "#00C9A7", boxShadow: `0 0 10px ${isPlaying ? "#FF007A" : "#00C9A7"}` }} />
                    </motion.div>
                ))}
            </div>

            {/* SPECTRAL PROJECTION BEAM */}
            <div style={{
                position: "absolute",
                bottom: "10%",
                width: "300px",
                height: "550px",
                background: `linear-gradient(to top, ${isPlaying ? "#FF007A15" : "#00C9A715"}, transparent)`,
                clipPath: "polygon(15% 100%, 85% 100%, 100% 0, 0 0)",
                zIndex: 1,
                pointerEvents: "none",
                opacity: 0.4
            }} />

            {/* MAIN AVATAR WRAPPER */}
            <div
                ref={avatarRef}
                style={{
                    position: "relative",
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    zIndex: 2,
                    transformStyle: "preserve-3d",
                    marginTop: "-50px"
                }}
            >
                {/* Holographic Body */}
                <div
                    ref={holographicRef}
                    style={{
                        position: "relative",
                        height: "90%",
                        maskImage: "radial-gradient(ellipse at 50% 50%, black 50%, transparent 90%)",
                        WebkitMaskImage: "radial-gradient(ellipse at 50% 50%, black 50%, transparent 90%)",
                    }}
                >
                    {/* Holographic Icon Core (Replaced realistic image) */}
                    <div style={{
                        height: "100%",
                        width: "300px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        position: "relative"
                    }}>
                        <motion.div
                            animate={{
                                scale: isPlaying ? [1, 1.1, 1] : 1,
                                filter: isPlaying
                                    ? ["drop-shadow(0 0 20px #FF007A)", "drop-shadow(0 0 40px #FF007A)", "drop-shadow(0 0 20px #FF007A)"]
                                    : ["drop-shadow(0 0 15px #00C9A7)", "drop-shadow(0 0 5px #00C9A7)", "drop-shadow(0 0 15px #00C9A7)"]
                            }}
                            transition={{ duration: 2, repeat: Infinity }}
                            style={{
                                width: "180px",
                                height: "180px",
                                background: "rgba(0,0,0,0.5)",
                                border: `2px solid ${isPlaying ? "#FF007A" : "#00C9A7"}`,
                                borderRadius: "50%",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                position: "relative",
                                backdropFilter: "blur(10px)",
                                zIndex: 6
                            }}
                        >
                            <Mic2 size={80} color={isPlaying ? "#FF007A" : "#00C9A7"} />

                            {/* Inner Pulsing Rings */}
                            {[...Array(3)].map((_, i) => (
                                <motion.div
                                    key={i}
                                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                                    transition={{ duration: 2, delay: i * 0.4, repeat: Infinity }}
                                    style={{
                                        position: "absolute",
                                        inset: 0,
                                        borderRadius: "50%",
                                        border: `1px solid ${isPlaying ? "#FF007A" : "#00C9A7"}`,
                                    }}
                                />
                            ))}
                        </motion.div>

                        {/* Spectral Glitch Planes */}
                        {isPlaying && [...Array(3)].map((_, i) => (
                            <motion.div
                                key={i}
                                animate={{
                                    x: [0, (Math.random() - 0.5) * 40, 0],
                                    opacity: [0, 0.8, 0]
                                }}
                                transition={{ duration: 0.1, repeat: Infinity, delay: Math.random() }}
                                style={{
                                    position: "absolute",
                                    width: "300px",
                                    height: "2px",
                                    background: "#FF007A",
                                    zIndex: 5
                                }}
                            />
                        ))}
                    </div>

                    {/* Glitch Overlay (Active during play) */}
                    <AnimatePresence>
                        {isPlaying && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: [0, 1, 0, 1, 0] }}
                                transition={{ duration: 0.2, repeat: Infinity, repeatDelay: 1 }}
                                style={{
                                    position: "absolute",
                                    inset: 0,
                                    background: "rgba(255,0,122,0.1)",
                                    mixBlendMode: "overlay",
                                    pointerEvents: "none"
                                }}
                            />
                        )}
                    </AnimatePresence>

                    {/* Scanning Matrix Line */}
                    <motion.div
                        animate={{ top: ["0%", "100%", "0%"] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                        style={{
                            position: "absolute",
                            left: 0,
                            width: "100%",
                            height: "2px",
                            background: `linear-gradient(to right, transparent, ${isPlaying ? "#FF007A" : "#00C9A7"}, transparent)`,
                            boxShadow: `0 0 15px ${isPlaying ? "#FF007A" : "#00C9A7"}`,
                            zIndex: 5,
                            opacity: 0.6
                        }}
                    />
                </div>

                {/* Cyber HUD Overlays */}
                <AnimatePresence>
                    {isHovered && (
                        <>
                            <motion.div
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0 }}
                                style={{ position: "absolute", top: "10%", right: "-20%", color: "#00C9A7" }}
                            >
                                <Crosshair size={40} className="animate-spin" style={{ animationDuration: '4s' }} />
                                <div style={{ fontSize: "0.5rem", fontFamily: "Orbitron", marginTop: "10px" }}>TARGET_LOCKED</div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: -50 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -50 }}
                                style={{
                                    position: "absolute",
                                    bottom: "25%",
                                    left: "-25%",
                                    background: "rgba(0,0,0,0.85)",
                                    padding: "20px",
                                    borderRadius: "12px",
                                    border: `1px solid ${isPlaying ? "#FF007A50" : "#00C9A750"}`,
                                    backdropFilter: "blur(15px)",
                                    boxShadow: `0 20px 40px -10px rgba(0,0,0,0.5)`
                                }}
                            >
                                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
                                    <Activity size={16} color={isPlaying ? "#FF007A" : "#00C9A7"} />
                                    <p style={{ fontSize: "0.6rem", fontFamily: "Orbitron", color: isPlaying ? "#FF007A" : "#00C9A7", margin: 0, letterSpacing: "0.1em" }}>BIOMETRIC_STATUS</p>
                                </div>
                                <div style={{ borderLeft: `2px solid ${isPlaying ? "#FF007A20" : "#00C9A720"}`, paddingLeft: "12px" }}>
                                    <p style={{ fontSize: "0.9rem", fontFamily: "Bebas Neue", color: "#fff", margin: 0, letterSpacing: "0.05em" }}>STANCE: {isPlaying ? "OFFENSIVE" : "SEARCHING"}</p>
                                    <p style={{ fontSize: "0.7rem", fontFamily: "Orbitron", color: "rgba(255,255,255,0.4)", margin: "4px 0 0" }}>BPM: {isPlaying ? "148" : "72"}</p>
                                </div>
                            </motion.div>
                        </>
                    )}
                </AnimatePresence>

                {/* Floating Microphone in active state */}
                <AnimatePresence>
                    {isPlaying && (
                        <motion.div
                            initial={{ scale: 0, y: 100, opacity: 0 }}
                            animate={{ scale: 1, y: 120, x: -60, opacity: 1 }}
                            exit={{ scale: 0, y: 100, opacity: 0 }}
                            style={{
                                position: "absolute",
                                left: "50%",
                                top: "25%",
                                zIndex: 10,
                                width: "64px",
                                height: "64px",
                                background: "rgba(0,0,0,0.9)",
                                border: "2px solid #FF007A",
                                borderRadius: "50%",
                                display: "flex",
                                justifyContent: "center",
                                color: "#FF007A",
                                boxShadow: "0 0 30px #FF007A, inset 0 0 10px #FF007A"
                            }}
                        >
                            <Mic2 size={32} />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Neural Stream Particles */}
            {isPlaying && [...Array(15)].map((_, i) => (
                <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 0 }}
                    animate={{ opacity: [0, 1, 0], y: [-150, -600], x: (Math.random() - 0.5) * 500 }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.1, ease: "easeOut" }}
                    style={{
                        position: "absolute",
                        width: "1px",
                        height: "40px",
                        background: `linear-gradient(to top, #FF007A, transparent)`,
                        zIndex: 3,
                        pointerEvents: "none"
                    }}
                />
            ))}

            {/* DATA OVERLAYS */}
            <div style={{
                position: "absolute",
                bottom: "3%",
                width: "100%",
                display: "flex",
                justifyContent: "center",
                gap: "40px",
                fontFamily: "Orbitron",
                fontSize: "0.6rem",
                color: "rgba(255,255,255,0.2)",
                zIndex: 4,
                letterSpacing: "0.2em"
            }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <div style={{ width: "4px", height: "4px", background: "#00C9A7", borderRadius: "50%" }} />
                    DNA_SEQ: RAP_CORE.v2
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <div style={{ width: "4px", height: "4px", background: "#FF007A", borderRadius: "50%" }} />
                    AUTH: SAHIL_PANDEY
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <div style={{ width: "4px", height: "4px", background: "#6C5CE7", borderRadius: "50%" }} />
                    SYNC: {isPlaying ? "ENHANCED" : "STABLE"}
                </div>
            </div>
        </div>
    );
}
