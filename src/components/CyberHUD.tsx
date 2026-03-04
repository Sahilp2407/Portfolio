"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CyberHUD() {
    const hudRef = useRef<HTMLDivElement>(null);
    const scanRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!hudRef.current) return;

        const elements = hudRef.current.querySelectorAll(".hud-element");

        // Random glitch animations for HUD elements
        elements.forEach((el) => {
            gsap.to(el, {
                opacity: "random(0.1, 0.4)",
                duration: "random(0.5, 3)",
                repeat: -1,
                yoyo: true,
                ease: "power1.inOut"
            });
        });

        // Slow float
        gsap.to(hudRef.current, {
            y: 15,
            duration: 4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });

        // GSAP Scanning Line
        if (scanRef.current) {
            gsap.to(scanRef.current, {
                y: "100vh",
                duration: 8,
                repeat: -1,
                ease: "none"
            });
        }
    }, []);

    return (
        <div ref={hudRef} style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 5, overflow: "hidden" }}>
            {/* Corner Bracket TL */}
            <div className="hud-element" style={{ position: "absolute", top: "12%", left: "4%", width: "50px", height: "50px", borderLeft: "1px solid rgba(0,201,167,0.3)", borderTop: "1px solid rgba(0,201,167,0.3)" }} />

            {/* Corner Bracket TR */}
            <div className="hud-element" style={{ position: "absolute", top: "12%", right: "4%", width: "50px", height: "50px", borderRight: "1px solid rgba(0,201,167,0.3)", borderTop: "1px solid rgba(0,201,167,0.3)" }} />

            {/* Circular Data Ring */}
            <div className="hud-element" style={{ position: "absolute", bottom: "15%", left: "10%", width: "120px", height: "120px", border: "1px dashed rgba(0,201,167,0.15)", borderRadius: "50%", animation: "spin 30s linear infinite" }}>
                <div style={{ position: "absolute", top: "50%", left: "-10px", width: "15px", height: "1px", background: "#00C9A7" }} />
            </div>

            {/* Floating Text Bits */}
            <div className="hud-element" style={{ position: "absolute", top: "40%", right: "5%", fontFamily: "monospace", fontSize: "0.5rem", color: "rgba(0,180,216,0.2)", transform: "rotate(90deg)", whiteSpace: "nowrap" }}>
                ENV_VARS: LOADED<br />
                ANIMATION_ENGINE: GSAP_3.14<br />
                USER: SAHIL_PANDEY
            </div>

            {/* Scanning Line */}
            <div
                ref={scanRef}
                style={{
                    position: "absolute",
                    top: "-5vh",
                    left: 0,
                    width: "100%",
                    height: "2px",
                    background: "linear-gradient(90deg, transparent, rgba(0,201,167,0.15), transparent)",
                    boxShadow: "0 0 15px rgba(0,201,167,0.1)",
                    zIndex: 6
                }}
            />
        </div>
    );
}
