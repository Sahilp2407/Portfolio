"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Rocket } from "lucide-react";
import { useSoundContext } from "@/context/SoundContext";

export default function ConversionPopup() {
    const [isVisible, setIsVisible] = useState(false);
    const [closed, setClosed] = useState(false);
    const { playHover, playClick } = useSoundContext();

    useEffect(() => {
        const timer = setTimeout(() => {
            if (!closed) setIsVisible(true);
        }, 20000); // 20 seconds

        return () => clearTimeout(timer);
    }, [closed]);

    const handleClose = (e: React.MouseEvent) => {
        e.stopPropagation();
        setIsVisible(false);
        setClosed(true);
        playClick();
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 0, y: 50, scale: 0.9, filter: "blur(10px)" }}
                    animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0, scale: 0.9, y: 20, filter: "blur(10px)" }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    style={{
                        position: "fixed",
                        bottom: "30px",
                        right: "30px",
                        zIndex: 9999,
                        maxWidth: "380px",
                        width: "calc(100vw - 60px)",
                    }}
                >
                    <div style={{
                        background: "rgba(10, 10, 10, 0.85)",
                        backdropFilter: "blur(20px)",
                        border: "1px solid rgba(255, 255, 255, 0.1)",
                        boxShadow: "0 20px 50px rgba(0,0,0,0.5), 0 0 20px rgba(0, 201, 167, 0.1)",
                        borderRadius: "24px",
                        padding: "24px",
                        position: "relative",
                        overflow: "hidden"
                    }}>
                        {/* Decoration */}
                        <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "2px", background: "linear-gradient(90deg, #00C9A7, #6C5CE7, #FF007A)" }}></div>
                        <div style={{ position: "absolute", top: "-50px", right: "-50px", width: "100px", height: "100px", background: "rgba(0, 201, 167, 0.1)", filter: "blur(40px)", borderRadius: "50%" }}></div>

                        <button
                            onClick={handleClose}
                            onMouseEnter={playHover}
                            style={{ position: "absolute", top: "12px", right: "12px", background: "rgba(255,255,255,0.05)", border: "none", color: "rgba(255,255,255,0.5)", borderRadius: "50%", padding: "4px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
                        >
                            <X size={14} />
                        </button>

                        <div style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
                            <div style={{ width: "48px", height: "48px", borderRadius: "14px", background: "rgba(0, 201, 167, 0.1)", border: "1px solid rgba(0, 201, 167, 0.2)", display: "flex", alignItems: "center", justifyContent: "center", color: "#00C9A7", flexShrink: 0 }}>
                                <Rocket size={24} />
                            </div>
                            <div style={{ flex: 1 }}>
                                <h4 style={{ fontFamily: "Orbitron", fontSize: "0.9rem", color: "#fff", marginBottom: "6px", letterSpacing: "0.05em" }}>Need a website like this?</h4>
                                <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.8rem", lineHeight: 1.5, marginBottom: "16px" }}>
                                    🚀 Your idea + My code = A powerful product.
                                </p>

                                <a
                                    href="/hire-me"
                                    className="btn-primary"
                                    style={{
                                        padding: "10px 16px",
                                        fontSize: "0.7rem",
                                        width: "100%",
                                        justifyContent: "center",
                                        display: "flex"
                                    }}
                                >
                                    WORK WITH SAHIL
                                </a>
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
