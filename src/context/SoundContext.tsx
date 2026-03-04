"use client";
import React, { createContext, useContext, useState, useEffect, useRef } from "react";

export const tracks = [
    {
        id: 1,
        title: "Digital Drip",
        artist: "isthat__sahil",
        duration: "0:30",
        genre: "Hip-Hop",
        color: "#00C9A7",
        emoji: "💧",
        url: "https://cdn.pixabay.com/audio/2022/10/14/audio_3cd6479f6d.mp3",
        lyrics: ["Pushed the code, now I'm pushing the bars", "Digital drip, I'm reaching for stars", "Next.js in the front, beats in the back", "Stacked up my logic, I never go slack"]
    },
    {
        id: 2,
        title: "Code & Vibes",
        artist: "isthat__sahil",
        duration: "0:45",
        genre: "Rap",
        color: "#6C5CE7",
        emoji: "🎧",
        url: "https://cdn.pixabay.com/audio/2022/01/21/audio_3174298a0b.mp3",
        lyrics: ["Terminal open, the rhythm is set", "I am the ghost in the internet net", "Debugging the life, one line at a time", "Matching the flow with a perfect rhyme"]
    },
    {
        id: 3,
        title: "Night Build",
        artist: "isthat__sahil",
        duration: "0:50",
        genre: "Lo-Fi Rap",
        color: "#FF007A",
        emoji: "🌙",
        url: "https://cdn.pixabay.com/audio/2022/03/10/audio_b3c5822f30.mp3",
        lyrics: ["Late night sessions, the coffee is cold", "Building the stories that need to be told", "Git commit message: another vibe found", "Lost in the logic, I'm safe in the sound"]
    },
    {
        id: 4,
        title: "Algorithm Flow",
        artist: "isthat__sahil",
        duration: "1:00",
        genre: "Drill",
        color: "#00B4D8",
        emoji: "⚡",
        url: "https://cdn.pixabay.com/audio/2023/11/02/audio_496c802f06.mp3",
        lyrics: ["Zeroes and ones, I'm winning the race", "Bringing the heat to the digital space", "Algorithm flow, they can't track the move", "Stuck in the matrix, I'm finding my groove"]
    },
];

interface SoundContextType {
    isMuted: boolean;
    toggleMute: () => void;
    playHover: () => void;
    playClick: () => void;
    isPlaying: boolean;
    setIsPlaying: (playing: boolean) => void;
    currentTrackIndex: number;
    setCurrentTrackIndex: (index: number) => void;
    currentTrack: typeof tracks[0];
    audioRef: React.RefObject<HTMLAudioElement | null>;
    analyser: AnalyserNode | null;
}

const SoundContext = createContext<SoundContextType | undefined>(undefined);

export function SoundProvider({ children }: { children: React.ReactNode }) {
    const [isMuted, setIsMuted] = useState(true);
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
    const [analyser, setAnalyser] = useState<AnalyserNode | null>(null);

    const hoverSoundRef = useRef<HTMLAudioElement | null>(null);
    const clickSoundRef = useRef<HTMLAudioElement | null>(null);
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const audioContextRef = useRef<AudioContext | null>(null);
    const sourceRef = useRef<MediaElementAudioSourceNode | null>(null);

    useEffect(() => {
        hoverSoundRef.current = new Audio("https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3");
        clickSoundRef.current = new Audio("https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3");

        if (hoverSoundRef.current) hoverSoundRef.current.volume = 0.1;
        if (clickSoundRef.current) clickSoundRef.current.volume = 0.2;
    }, []);

    const initMusicAudio = () => {
        try {
            if (!audioContextRef.current && typeof window !== 'undefined') {
                const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
                if (AudioContextClass) {
                    audioContextRef.current = new AudioContextClass();
                    const context = audioContextRef.current;
                    const analyserNode = context.createAnalyser();
                    analyserNode.fftSize = 256;
                    setAnalyser(analyserNode);

                    if (audioRef.current && !sourceRef.current) {
                        sourceRef.current = context.createMediaElementSource(audioRef.current);
                        sourceRef.current.connect(analyserNode);
                        analyserNode.connect(context.destination);
                    }
                }
            }
            if (audioContextRef.current?.state === 'suspended') {
                audioContextRef.current.resume();
            }
        } catch (e) {
            console.error("Audio initialization failed:", e);
        }
    };

    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.muted = isMuted;
            if (!isMuted && isPlaying) {
                initMusicAudio();
                audioRef.current.play().catch(() => { });
            } else if (isMuted || !isPlaying) {
                audioRef.current.pause();
            }
        }
    }, [isMuted, isPlaying]);

    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.src = tracks[currentTrackIndex].url;
            if (isPlaying && !isMuted) {
                audioRef.current.play().catch(() => { });
            }
        }
    }, [currentTrackIndex]);

    const toggleMute = () => {
        const newMuted = !isMuted;
        setIsMuted(newMuted);

        if (!newMuted) {
            initMusicAudio();
            if (!isPlaying) {
                setIsPlaying(true);
            }
        }
    };

    const playHover = () => {
        if (!isMuted && hoverSoundRef.current) {
            hoverSoundRef.current.currentTime = 0;
            hoverSoundRef.current.play().catch(() => { });
        }
    };

    const playClick = () => {
        // Play click sound even if we are currently muted but unmuting
        if (clickSoundRef.current) {
            clickSoundRef.current.currentTime = 0;
            clickSoundRef.current.play().catch(() => { });
        }
    };

    return (
        <SoundContext.Provider value={{
            isMuted,
            toggleMute,
            playHover,
            playClick,
            isPlaying,
            setIsPlaying,
            currentTrackIndex,
            setCurrentTrackIndex,
            currentTrack: tracks[currentTrackIndex],
            audioRef,
            analyser
        }}>
            {children}
            <audio
                ref={audioRef}
                loop={false}
                crossOrigin="anonymous"
                onEnded={() => setCurrentTrackIndex((prev) => (prev + 1) % tracks.length)}
            />
        </SoundContext.Provider>
    );
}

export function useSoundContext() {
    const context = useContext(SoundContext);
    if (!context) throw new Error("useSoundContext must be used within SoundProvider");
    return context;
}
