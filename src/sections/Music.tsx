"use client";
import { useRef, useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Play, Pause, SkipForward, SkipBack, Volume2, Mic2, Instagram, Sparkles, Disc, Terminal } from "lucide-react";
import GSAPReveal from "@/components/GSAPReveal";
import Magnetic from "@/components/Magnetic";
import { DecryptText } from "@/components/DecryptText";
import VisualizerCanvas from "@/components/VisualizerCanvas";
import MusicConsole from "@/components/MusicConsole";
import { useSoundContext, tracks } from "@/context/SoundContext";

function LyricDisplay({ lyrics, isPlaying, color }: { lyrics: string[], isPlaying: boolean, color: string }) {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        if (isPlaying) {
            const interval = setInterval(() => {
                setIndex((prev) => (prev + 1) % lyrics.length);
            }, 3000);
            return () => clearInterval(interval);
        }
    }, [isPlaying, lyrics]);

    return (
        <div style={{ minHeight: "80px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <AnimatePresence mode="wait">
                <motion.p
                    key={index}
                    initial={{ opacity: 0, y: 10, filter: "blur(10px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -10, filter: "blur(10px)" }}
                    transition={{ duration: 0.5 }}
                    style={{
                        fontFamily: "Bebas Neue",
                        fontSize: "1.8rem",
                        color: "#fff",
                        textAlign: "center",
                        textShadow: `0 0 20px ${color}40`,
                        letterSpacing: "0.05em"
                    }}
                >
                    &quot;{lyrics[index]}&quot;
                </motion.p>
            </AnimatePresence>
        </div>
    );
}

export default function Music() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-100px" });
    const {
        isPlaying,
        setIsPlaying,
        currentTrackIndex,
        setCurrentTrackIndex,
        currentTrack: track,
        audioRef,
        isMuted,
        toggleMute,
        analyser,
        playClick,
        playHover
    } = useSoundContext();
    const [progress, setProgress] = useState(0);
    const [volume, setVolume] = useState(80);

    useEffect(() => {
        const handleTimeUpdate = () => {
            if (audioRef.current) {
                const current = audioRef.current.currentTime;
                const duration = audioRef.current.duration;
                setProgress((current / duration) * 100);
            }
        };

        const audio = audioRef.current;
        if (audio) {
            audio.addEventListener("timeupdate", handleTimeUpdate);
            audio.volume = volume / 100;
        }

        return () => {
            if (audio) {
                audio.removeEventListener("timeupdate", handleTimeUpdate);
            }
        };
    }, [volume, audioRef]);

    const handlePrev = () => setCurrentTrackIndex((currentTrackIndex - 1 + tracks.length) % tracks.length);
    const handleNext = () => setCurrentTrackIndex((currentTrackIndex * 1 + 1) % tracks.length);

    return (
        <section id="music" ref={ref} style={{ padding: "160px 0", position: "relative", background: "#050505", overflow: "hidden" }}>
            {/* Background Lyric Stream */}
            <div style={{ position: "absolute", inset: 0, opacity: 0.05, pointerEvents: "none", whiteSpace: "nowrap", display: "flex", flexDirection: "column", gap: "20px", transform: "rotate(-5deg) translateY(-10%)" }}>
                {[...Array(6)].map((_, i) => (
                    <motion.div
                        key={i}
                        animate={{ x: i % 2 === 0 ? [0, -1000] : [-1000, 0] }}
                        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                        style={{
                            fontSize: "12rem",
                            fontFamily: "Bebas Neue",
                            color: "#fff",
                            letterSpacing: "0.1em"
                        }}
                    >
                        ISTHAT__SAHIL CODE_IS_BEAT DIGITAL_DRIP ALGORITHM_FLOW METRO_VIBES SAHIL_PANDEY
                    </motion.div>
                ))}
            </div>
            {/* Background blobs */}
            <div style={{
                position: "absolute",
                top: "20%",
                right: 0,
                width: "400px",
                height: "400px",
                borderRadius: "50%",
                background: "rgba(255,0,122,0.05)",
                filter: "blur(120px)",
                pointerEvents: "none"
            }} />
            <div style={{
                position: "absolute",
                bottom: "10%",
                left: 0,
                width: "300px",
                height: "300px",
                borderRadius: "50%",
                background: "rgba(108,92,231,0.05)",
                filter: "blur(100px)",
                pointerEvents: "none"
            }} />

            <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
                <div style={{ marginBottom: "80px", textAlign: "center" }}>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={inView ? { opacity: 1 } : {}}
                        transition={{ delay: 0.1 }}
                        style={{ fontFamily: "Orbitron, sans-serif", fontSize: "0.65rem", letterSpacing: "0.45em", textTransform: "uppercase", color: "#00C9A7", marginBottom: "16px" }}
                    >
                        // LIVE_AUDIO_TRANSMISSION
                    </motion.p>

                    <GSAPReveal>
                        <h2 style={{ fontFamily: "Bebas Neue, cursive", fontSize: "clamp(3rem, 10vw, 7rem)", letterSpacing: "0.02em", color: "#ffffff", lineHeight: 0.9 }}>
                            <DecryptText text="MUSIC &" trigger={inView} speed={50} /> <span style={{ background: "linear-gradient(135deg, #FF007A, #6C5CE7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>SIDEQUESTS</span>
                        </h2>
                    </GSAPReveal>
                </div>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.2 }}
                    style={{
                        color: "rgba(255,255,255,0.4)",
                        fontSize: "0.85rem",
                        textAlign: "center",
                        marginBottom: "70px",
                        maxWidth: "500px",
                        margin: "0 auto 70px"
                    }}
                >
                    When the compiler sleeps, the microphone wakes. Raw bars, real stories — music as code.
                </motion.p>

                <div style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1.25fr",
                    gap: "60px",
                    alignItems: "start"
                }} className="music-grid">
                    {/* LEFT: MUSIC PLAYER */}
                    <motion.div
                        initial={{ opacity: 0, x: -60 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.3 }}
                    >
                        <div style={{
                            background: "rgba(255,255,255,0.04)",
                            border: "1px solid rgba(255,0,122,0.12)",
                            borderRadius: "32px",
                            padding: "40px",
                            backdropFilter: "blur(20px)",
                            WebkitBackdropFilter: "blur(20px)",
                            position: "relative",
                            overflow: "hidden",
                            boxShadow: "0 0 100px rgba(255,0,122,0.05)",
                        }}>
                            {/* Dynamic corner glow */}
                            <div style={{
                                position: "absolute",
                                top: "-40px",
                                right: "-40px",
                                width: "200px",
                                height: "200px",
                                borderRadius: "50%",
                                background: track.color,
                                opacity: 0.15,
                                filter: "blur(60px)",
                                transition: "background 0.5s ease"
                            }} />

                            {/* Spinning Vinyl Record */}
                            <div style={{ position: "relative", width: "230px", height: "230px", margin: "0 auto 32px", perspective: "1000px" }}>
                                <VisualizerCanvas isPlaying={isPlaying} color={track.color} analyser={analyser} />

                                <motion.div
                                    animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
                                    transition={isPlaying ? { duration: 3, repeat: Infinity, ease: "linear" } : { duration: 0.5 }}
                                    style={{
                                        width: "100%",
                                        height: "100%",
                                        borderRadius: "50%",
                                        background: "radial-gradient(circle, #050505 20%, #111 21%, #050505 22%, #111 23%, #050505 40%, #111 41%, #050505 50%, #111 51%, #050505 60%)",
                                        border: "4px solid #1a1a1a",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        boxShadow: "0 20px 50px rgba(0,0,0,0.8), inset 0 0 20px rgba(255,255,255,0.05)",
                                        position: "relative",
                                        zIndex: 2
                                    }}
                                >
                                    {/* Record Grooves (Subtle overlay) */}
                                    <div style={{ position: "absolute", inset: 0, borderRadius: "50%", opacity: 0.3, backgroundImage: "repeating-radial-gradient(circle, transparent 0% 2px, rgba(255,255,255,0.05) 3px, transparent 4px)" }} />

                                    {/* Center Label */}
                                    <div style={{
                                        width: "80px",
                                        height: "80px",
                                        borderRadius: "50%",
                                        background: track.color,
                                        padding: "4px",
                                        boxShadow: `0 0 20px ${track.color}40`,
                                        zIndex: 3,
                                        overflow: "hidden",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center"
                                    }}>
                                        <Disc size={40} color="#000" />
                                    </div>

                                    {/* Hole */}
                                    <div style={{ position: "absolute", width: "8px", height: "8px", borderRadius: "50%", background: "#050505", zIndex: 10, border: "1px solid rgba(255,255,255,0.1)" }} />
                                </motion.div>

                                {/* Tonearm (Stylus) */}
                                <motion.div
                                    animate={isPlaying ? { rotate: 18 } : { rotate: -15 }}
                                    transition={{ type: "spring", stiffness: 100 }}
                                    style={{
                                        position: "absolute",
                                        top: "-10px",
                                        right: "10px",
                                        width: "4px",
                                        height: "120px",
                                        background: "#666",
                                        borderRadius: "4px",
                                        transformOrigin: "top right",
                                        zIndex: 5
                                    }}
                                >
                                    <div style={{ position: "absolute", bottom: 0, width: "12px", height: "20px", background: "#333", left: "-4px", borderRadius: "2px" }} />
                                </motion.div>
                            </div>

                            {/* Lyrics Stream */}
                            <LyricDisplay lyrics={track.lyrics} isPlaying={isPlaying} color={track.color} />

                            {/* Song Info */}
                            <div style={{ textAlign: "center", marginBottom: "32px" }}>
                                <motion.h3
                                    key={track.title}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    style={{
                                        fontFamily: "Montserrat, sans-serif",
                                        fontSize: "1.4rem",
                                        fontWeight: 700,
                                        color: "#fff",
                                        marginBottom: "4px"
                                    }}
                                >
                                    {track.title}
                                </motion.h3>
                                <p style={{
                                    fontFamily: "Orbitron, sans-serif",
                                    fontSize: "0.75rem",
                                    color: "rgba(255,255,255,0.4)",
                                    letterSpacing: "0.1em"
                                }}>
                                    {track.artist}
                                </p>
                                <div style={{
                                    display: "inline-block",
                                    padding: "4px 14px",
                                    borderRadius: "100px",
                                    background: `${track.color}18`,
                                    border: `1px solid ${track.color}40`,
                                    color: track.color,
                                    fontSize: "0.65rem",
                                    fontFamily: "Orbitron, sans-serif",
                                    fontWeight: 600,
                                    marginTop: "12px",
                                    letterSpacing: "0.05em"
                                }}>
                                    {track.genre}
                                </div>
                            </div>

                            {/* WAVEFORM ANIMATION */}
                            <div style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                gap: "4px",
                                height: "40px",
                                marginBottom: "32px"
                            }}>
                                {[...Array(24)].map((_, i) => (
                                    <motion.div
                                        key={i}
                                        animate={isPlaying ? { height: [12, Math.random() * 40 + 8, 12] } : { height: 8 }}
                                        transition={{ duration: 0.5 + Math.random() * 0.3, repeat: Infinity, delay: i * 0.05 }}
                                        style={{
                                            width: "3px",
                                            borderRadius: "3px",
                                            background: track.color,
                                            boxShadow: `0 0 10px ${track.color}80`
                                        }}
                                    />
                                ))}
                            </div>

                            {/* Progress Bar */}
                            <div style={{ marginBottom: "32px" }}>
                                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.65rem", color: "rgba(255,255,255,0.3)", fontFamily: "Orbitron, sans-serif", marginBottom: "8px" }}>
                                    <span>{audioRef.current ? Math.floor(audioRef.current.currentTime / 60) + ":" + Math.floor(audioRef.current.currentTime % 60).toString().padStart(2, "0") : "0:00"}</span>
                                    <span>{track.duration}</span>
                                </div>
                                <div style={{ height: "4px", background: "rgba(255,255,255,0.08)", borderRadius: "4px", position: "relative", overflow: "hidden" }}>
                                    <motion.div
                                        style={{ position: "absolute", top: 0, left: 0, bottom: 0, width: `${progress}%`, background: `linear-gradient(90deg, ${track.color}, #ffffff)`, borderRadius: "4px" }}
                                    />
                                </div>
                            </div>

                            {/* Basic Controls */}
                            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "24px", marginBottom: "32px" }}>
                                <Magnetic>
                                    <button onClick={handlePrev} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.4)", cursor: "pointer", padding: "10px" }}>
                                        <SkipBack size={24} />
                                    </button>
                                </Magnetic>

                                <Magnetic>
                                    <motion.button
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.9 }}
                                        onClick={() => setIsPlaying(!isPlaying)}
                                        style={{
                                            width: "70px",
                                            height: "70px",
                                            borderRadius: "50%",
                                            background: track.color,
                                            border: "none",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            color: "#000",
                                            boxShadow: `0 0 30px ${track.color}60`,
                                            cursor: "pointer"
                                        }}
                                    >
                                        {isPlaying ? <Pause size={32} /> : <Play size={32} style={{ marginLeft: "4px" }} />}
                                    </motion.button>
                                </Magnetic>

                                <Magnetic>
                                    <button onClick={handleNext} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.4)", cursor: "pointer", padding: "10px" }}>
                                        <SkipForward size={24} />
                                    </button>
                                </Magnetic>
                            </div>

                            {/* Volume Slider */}
                            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                                <Volume2 size={16} color="rgba(255,255,255,0.3)" />
                                <input
                                    type="range"
                                    min="0"
                                    max="100"
                                    value={volume}
                                    onChange={(e) => setVolume(parseInt(e.target.value))}
                                    style={{ flex: 1, accentColor: track.color }}
                                    className="music-progress"
                                />
                            </div>
                        </div>
                    </motion.div>

                    {/* RIGHT: TRACKLIST & SOCIAL */}
                    <motion.div
                        initial={{ opacity: 0, x: 60 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        style={{ display: "flex", flexDirection: "column", gap: "24px" }}
                    >
                        {/* Artist Brand Card */}
                        <div style={{
                            background: "rgba(255,255,255,0.03)",
                            border: "1px solid rgba(255,255,255,0.06)",
                            borderRadius: "24px",
                            padding: "24px",
                            display: "flex",
                            alignItems: "center",
                            gap: "20px"
                        }}>
                            <Magnetic>
                                <div style={{ position: "relative" }}>
                                    <img
                                        src="/images/avatar.png"
                                        alt="ISTHAT__SAHIL"
                                        style={{
                                            width: "72px",
                                            height: "72px",
                                            borderRadius: "50%",
                                            objectFit: "cover",
                                            border: "2px solid #FF007A",
                                            boxShadow: "0 0 30px rgba(255,0,122,0.3)"
                                        }}
                                    />
                                    <div style={{
                                        position: "absolute",
                                        bottom: "2px",
                                        right: "2px",
                                        width: "16px",
                                        height: "16px",
                                        borderRadius: "50%",
                                        background: "#FF007A",
                                        border: "2px solid #050505",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center"
                                    }}>
                                        <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#fff" }} />
                                    </div>
                                </div>
                            </Magnetic>
                            <div>
                                <h4 style={{ fontFamily: "Bebas Neue, cursive", fontSize: "1.5rem", letterSpacing: "0.05em", color: "#fff", lineHeight: 1 }}>ISTHAT__SAHIL</h4>
                                <p style={{ fontFamily: "Orbitron, sans-serif", fontSize: "0.6rem", letterSpacing: "0.15em", color: "rgba(255,255,255,0.4)", marginTop: "4px" }}>Independent Rapper · Mumbai</p>
                            </div>
                            <Magnetic>
                                <a href="https://www.instagram.com/isthat__sahil/" target="_blank" rel="noopener noreferrer" style={{
                                    marginLeft: "auto",
                                    padding: "8px 20px",
                                    borderRadius: "100px",
                                    background: "linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)",
                                    color: "#fff",
                                    fontSize: "0.7rem",
                                    fontWeight: 700,
                                    fontFamily: "Orbitron, sans-serif",
                                    textDecoration: "none",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "8px",
                                    boxShadow: "0 0 20px rgba(220,39,67,0.3)",
                                    transition: "transform 0.3s"
                                }}>
                                    <Instagram size={14} /> @isthat__sahil
                                </a>
                            </Magnetic>
                        </div>

                        {/* Tracklist Container */}
                        <div style={{
                            background: "rgba(255,255,255,0.02)",
                            border: "1px solid rgba(255,255,255,0.05)",
                            borderRadius: "24px",
                            padding: "32px",
                        }}>
                            <h5 style={{ fontFamily: "Orbitron, sans-serif", fontSize: "0.65rem", letterSpacing: "0.2em", color: "rgba(255,255,255,0.3)", textTransform: "uppercase", marginBottom: "20px" }}>Featured Tracks</h5>

                            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                                {tracks.map((t, i) => (
                                    <Magnetic key={t.id}>
                                        <button
                                            onClick={() => { setCurrentTrackIndex(i); setIsPlaying(true); playClick(); }}
                                            style={{
                                                display: "flex",
                                                alignItems: "center",
                                                gap: "16px",
                                                padding: "16px",
                                                borderRadius: "16px",
                                                background: currentTrackIndex === i ? `${t.color}15` : "rgba(255,255,255,0.02)",
                                                border: `1px solid ${currentTrackIndex === i ? `${t.color}30` : "rgba(255,255,255,0.05)"}`,
                                                textAlign: "left",
                                                cursor: "pointer",
                                                transition: "all 0.3s ease",
                                                width: "100%"
                                            }}
                                        >
                                            <div style={{
                                                width: "40px",
                                                height: "40px",
                                                borderRadius: "10px",
                                                background: `${t.color}20`,
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                fontSize: "1.2rem",
                                                flexShrink: 0
                                            }}>
                                                {currentTrackIndex === i && isPlaying ? (
                                                    <div style={{ display: "flex", alignItems: "flex-end", gap: "2px", height: "16px" }}>
                                                        {[0, 0.4, 0.2].map((d, index) => (
                                                            <motion.div
                                                                key={index}
                                                                animate={{ height: [4, 16, 4] }}
                                                                transition={{ duration: 0.6, repeat: Infinity, delay: d }}
                                                                style={{ width: "2px", background: t.color, borderRadius: "2px" }}
                                                            />
                                                        ))}
                                                    </div>
                                                ) : t.emoji}
                                            </div>
                                            <div style={{ flex: 1 }}>
                                                <h6 style={{ color: currentTrackIndex === i ? "#fff" : "rgba(255,255,255,0.8)", fontSize: "0.9rem", fontWeight: 600, marginBottom: "2px" }}>{t.title}</h6>
                                                <p style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.7rem", fontFamily: "Orbitron, sans-serif" }}>{t.genre}</p>
                                            </div>
                                            <span style={{ color: "rgba(255,255,255,0.25)", fontSize: "0.75rem", fontFamily: "Orbitron, sans-serif" }}>{t.duration}</span>
                                        </button>
                                    </Magnetic>
                                ))}
                            </div>
                        </div>

                        {/* Social Proof */}
                        <div style={{ display: "flex", gap: "12px" }}>
                            {[
                                { label: "SoundCloud", icon: "☁️", color: "#ff5500" },
                                { label: "Spotify", icon: "🎧", color: "#1db954" },
                                { label: "YouTube", icon: "📺", color: "#ff0000" },
                            ].map((platform) => (
                                <Magnetic key={platform.label}>
                                    <div style={{
                                        flex: 1,
                                        background: "rgba(255,255,255,0.02)",
                                        border: "1px solid rgba(255,255,255,0.05)",
                                        borderRadius: "16px",
                                        padding: "16px",
                                        textAlign: "center",
                                        transition: "all 0.3s ease",
                                        cursor: "pointer"
                                    }} className="social-platform-card">
                                        <span style={{ fontSize: "1.2rem", display: "block", marginBottom: "4px" }}>{platform.icon}</span>
                                        <span style={{ fontSize: "0.6rem", color: "rgba(255,255,255,0.3)", fontFamily: "Orbitron, sans-serif" }}>{platform.label}</span>
                                    </div>
                                </Magnetic>
                            ))}
                        </div>

                        {/* Music Console - Coding Integration */}
                        <MusicConsole isPlaying={isPlaying} color={track.color} />
                    </motion.div>
                </div>
            </div>

            <style jsx global>{`
        @media (max-width: 900px) {
          .music-grid { grid-template-columns: 1fr !important; }
        }
        .music-progress {
          -webkit-appearance: none;
          height: 3px;
          border-radius: 3px;
          outline: none;
          background: rgba(255,255,255,0.1);
        }
        .music-progress::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: currentColor;
          cursor: pointer;
          box-shadow: 0 0 10px currentColor;
        }
      `}</style>
        </section>
    );
}
