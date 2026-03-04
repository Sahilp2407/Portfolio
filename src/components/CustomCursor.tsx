"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useSpring, AnimatePresence } from "framer-motion";

export default function CustomCursor() {
    const dotRef = useRef<HTMLDivElement>(null);
    const ringRef = useRef<HTMLDivElement>(null);
    const [isHovering, setIsHovering] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const [cursorLabel, setCursorLabel] = useState("");

    const mouseX = useSpring(0, { stiffness: 1000, damping: 50 });
    const mouseY = useSpring(0, { stiffness: 1000, damping: 50 });
    const ringX = useSpring(0, { stiffness: 150, damping: 20 });
    const ringY = useSpring(0, { stiffness: 150, damping: 20 });

    useEffect(() => {
        const handleMove = (e: MouseEvent) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);
            ringX.set(e.clientX);
            ringY.set(e.clientY);
            setIsVisible(true);

            // Detect label
            const target = e.target as HTMLElement;
            if (target.closest("a[href*='#projects']")) setCursorLabel("VIEW");
            else if (target.closest("a[href*='#music']")) setCursorLabel("PLAY");
            else if (target.closest("button[type='submit']")) setCursorLabel("SEND");
            else if (target.closest(".project-card")) setCursorLabel("OPEN");
            else setCursorLabel("");
        };

        const handleEnter = () => setIsHovering(true);
        const handleLeave = () => {
            setIsHovering(false);
            setCursorLabel("");
        };

        window.addEventListener("mousemove", handleMove);

        const interactables = document.querySelectorAll(
            "a, button, [data-cursor-hover], input, textarea, .skill-card, .project-card"
        );
        interactables.forEach((el) => {
            el.addEventListener("mouseenter", handleEnter);
            el.addEventListener("mouseleave", handleLeave);
        });

        return () => {
            window.removeEventListener("mousemove", handleMove);
            interactables.forEach((el) => {
                el.removeEventListener("mouseenter", handleEnter);
                el.removeEventListener("mouseleave", handleLeave);
            });
        };
    }, [mouseX, mouseY, ringX, ringY]);

    return (
        <AnimatePresence>
            {isVisible && (
                <>
                    <motion.div
                        ref={dotRef}
                        className="cursor-dot"
                        style={{ left: mouseX, top: mouseY }}
                        animate={{ scale: isHovering ? 0.5 : 1 }}
                    />
                    <motion.div
                        ref={ringRef}
                        className={`cursor-ring ${isHovering ? "expanded" : ""}`}
                        style={{
                            left: ringX,
                            top: ringY,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center"
                        }}
                    >
                        {isHovering && cursorLabel && (
                            <motion.span
                                initial={{ opacity: 0, scale: 0.5 }}
                                animate={{ opacity: 1, scale: 1 }}
                                style={{
                                    fontSize: "10px",
                                    fontFamily: "Orbitron, sans-serif",
                                    color: "#00C9A7",
                                    fontWeight: 900,
                                    letterSpacing: "0.1em"
                                }}
                            >
                                {cursorLabel}
                            </motion.span>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
