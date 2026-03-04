"use client";
import { useEffect, useRef } from "react";

interface VisualizerProps {
    isPlaying: boolean;
    color: string;
    analyser: AnalyserNode | null;
}

export default function VisualizerCanvas({ isPlaying, color, analyser }: VisualizerProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const animationRef = useRef<number>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const render = () => {
            if (!analyser || !isPlaying) {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                // Draw a static dim ring if not playing or no analyser
                ctx.beginPath();
                ctx.arc(canvas.width / 2, canvas.height / 2, 115, 0, Math.PI * 2);
                ctx.strokeStyle = `${color}20`;
                ctx.lineWidth = 2;
                ctx.stroke();
                animationRef.current = requestAnimationFrame(render);
                return;
            }

            const bufferLength = analyser.frequencyBinCount;
            const dataArray = new Uint8Array(bufferLength);
            analyser.getByteFrequencyData(dataArray);

            ctx.clearRect(0, 0, canvas.width, canvas.height);

            const centerX = canvas.width / 2;
            const centerY = canvas.height / 2;
            const radius = 115;
            const bars = 80;

            for (let i = 0; i < bars; i++) {
                const rads = (Math.PI * 2) / bars;
                const barHeight = (dataArray[i * 2] / 255) * 50;

                const x = centerX + Math.cos(rads * i) * radius;
                const y = centerY + Math.sin(rads * i) * radius;
                const x_end = centerX + Math.cos(rads * i) * (radius + barHeight);
                const y_end = centerY + Math.sin(rads * i) * (radius + barHeight);

                ctx.strokeStyle = color;
                ctx.lineWidth = 3;
                ctx.lineCap = "round";
                ctx.beginPath();
                ctx.moveTo(x, y);
                ctx.lineTo(x_end, y_end);
                ctx.stroke();

                // Add glow
                ctx.shadowBlur = 10;
                ctx.shadowColor = color;
            }

            animationRef.current = requestAnimationFrame(render);
        };

        render();

        return () => {
            if (animationRef.current) cancelAnimationFrame(animationRef.current);
        };
    }, [isPlaying, color, analyser]);

    return (
        <canvas
            ref={canvasRef}
            width={400}
            height={400}
            style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                pointerEvents: "none",
                zIndex: 1,
            }}
        />
    );
}
