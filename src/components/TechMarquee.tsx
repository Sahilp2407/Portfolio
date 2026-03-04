"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";

const techStack = [
    "React", "Next.js", "Node.js", "MongoDB", "Tailwind", "Three.js", "Python", "Java", "Figma", "GitHub", "TypeScript", "Machine Learning", "REST API", "PostgreSQL", "Docker", "OpenAI", "GSAP", "Framer Motion", "Supabase", "Redis"
];

export default function TechMarquee() {
    const marqueeRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const marquee = marqueeRef.current;
        if (!marquee) return;

        const w = marquee.offsetWidth;
        const xPercent = -100 / 2; // Move half the width since we double the items

        // GSAP Endless Loop
        const tween = gsap.to(marquee, {
            xPercent: xPercent,
            duration: 40,
            repeat: -1,
            ease: "none",
        });

        return () => {
            tween.kill();
        };
    }, []);

    return (
        <div style={{
            width: "100%",
            overflow: "hidden",
            background: "rgba(0,0,0,0.5)",
            padding: "20px 0",
            borderTop: "1px solid rgba(255,255,255,0.05)",
            borderBottom: "1px solid rgba(255,255,255,0.05)",
            margin: "40px 0"
        }}>
            <div
                ref={marqueeRef}
                style={{
                    display: "flex",
                    whiteSpace: "nowrap",
                    width: "fit-content",
                    gap: "40px"
                }}
            >
                {/* Double the array for seamless looping */}
                {[...techStack, ...techStack].map((tech, i) => (
                    <div
                        key={i}
                        style={{
                            fontFamily: "Orbitron",
                            fontSize: "1.2rem",
                            fontWeight: 800,
                            color: "rgba(255,255,255,0.15)",
                            textTransform: "uppercase",
                            letterSpacing: "0.2em",
                            display: "flex",
                            alignItems: "center",
                            gap: "10px"
                        }}
                    >
                        <span style={{ color: "#00C9A7" }}>/</span> {tech}
                    </div>
                ))}
            </div>
        </div>
    );
}
