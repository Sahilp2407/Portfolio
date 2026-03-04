"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const musicLogs = [
    "// Initializing audio engine...",
    "// Fetching beats from repo: hip-hop-vault",
    "// Success: Digital_Drip.mp3 loaded",
    "// ANALYZING FREQUENCY... OK",
    "// Optimizing hooks in main.py",
    "// Debugging rhythm... variable 'vibe' is set to 'HIGH'",
    "// Git commit: feat(music) add heavy bassline",
    "// Deploying bars to production...",
    "// Server: isthat__sahil is now LIVE",
    "// Hot reloading rhythm...",
    "// Compilation successful. No lyrics errors found.",
    "// npm install --save swagger-flow",
    "// sudo rm -rf /root/fake-rappers",
    "// System: Flow capacity at 98%",
];

export default function MusicConsole({ isPlaying, color }: { isPlaying: boolean; color: string }) {
    const [logs, setLogs] = useState<string[]>([]);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (isPlaying) {
            const interval = setInterval(() => {
                setLogs((prev) => {
                    const nextLog = musicLogs[Math.floor(Math.random() * musicLogs.length)];
                    const updated = [...prev, nextLog];
                    return updated.slice(-6); // Keep last 6 logs
                });
            }, 2000);
            return () => clearInterval(interval);
        }
    }, [isPlaying]);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [logs]);

    return (
        <div
            style={{
                background: "rgba(0,0,0,0.8)",
                border: `1px solid ${color}40`,
                borderRadius: "12px",
                padding: "16px",
                fontFamily: "'Fira Code', monospace",
                fontSize: "0.7rem",
                color: `${color}`,
                height: "160px",
                overflow: "hidden",
                position: "relative",
                boxShadow: `inset 0 0 20px ${color}20`,
            }}
        >
            <div style={{ display: "flex", gap: "6px", marginBottom: "8px" }}>
                <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#ff5f56" }} />
                <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#ffbd2e" }} />
                <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#27c93f" }} />
                <span style={{ fontSize: "0.55rem", opacity: 0.4, marginLeft: "auto", fontFamily: "Orbitron" }}>SAHIL_OS v1.0.4</span>
            </div>

            <div ref={scrollRef} style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <AnimatePresence mode="popLayout">
                    {logs.map((log, i) => (
                        <motion.div
                            key={`${log}-${i}`}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 10 }}
                            style={{ whiteSpace: "nowrap" }}
                        >
                            <span style={{ opacity: 0.3, marginRight: "8px" }}>[{new Date().toLocaleTimeString([], { hour12: false, hour: "2-digit", minute: "2-digit", second: "2-digit" })}]</span>
                            {log}
                        </motion.div>
                    ))}
                </AnimatePresence>
                {!isPlaying && <div style={{ opacity: 0.3, fontStyle: "italic" }}>// Audio engine standby. Press play to initialize console.</div>}
            </div>

            <div
                style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: "100%",
                    background: "repeating-linear-gradient(rgba(18, 16, 16, 0) 0%, rgba(0, 0, 0, 0.1) 50%, rgba(18, 16, 16, 0) 100%)",
                    backgroundSize: "100% 4px",
                    pointerEvents: "none",
                    opacity: 0.2,
                }}
            />
        </div>
    );
}
