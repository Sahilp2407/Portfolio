"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CursorSpotlight() {
    const spotlightRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const moveSpotlight = (e: MouseEvent) => {
            gsap.to(spotlightRef.current, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.8,
                ease: "power3.out"
            });
        };

        window.addEventListener("mousemove", moveSpotlight);
        return () => window.removeEventListener("mousemove", moveSpotlight);
    }, []);

    return (
        <div
            ref={spotlightRef}
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "600px",
                height: "600px",
                background: "radial-gradient(circle, rgba(0,201,167,0.05) 0%, transparent 70%)",
                borderRadius: "50%",
                pointerEvents: "none",
                zIndex: 1,
                transform: "translate(-50%, -50%)",
                mixBlendMode: "screen"
            }}
        />
    );
}
