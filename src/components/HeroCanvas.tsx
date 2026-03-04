"use client";
import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

import { useSoundContext } from "@/context/SoundContext";

function NeuralGrid({ isPlaying }: { isPlaying: boolean }) {
    const gridRef = useRef<THREE.Group>(null!);
    const { mouse } = useThree();

    useFrame((state) => {
        if (gridRef.current) {
            gridRef.current.rotation.x = -Math.PI / 2.5 + mouse.y * 0.1;
            gridRef.current.rotation.z = mouse.x * 0.05;

            // Subtle wave animation
            gridRef.current.position.y = -1.5 + Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
        }
    });

    return (
        <group ref={gridRef}>
            {/* Horizontal Lines */}
            {[...Array(20)].map((_, i) => (
                <mesh key={`h-${i}`} position={[0, 0, i - 10]}>
                    <planeGeometry args={[20, 0.01]} />
                    <meshBasicMaterial
                        color={isPlaying ? "#FF007A" : "#00C9A7"}
                        transparent
                        opacity={0.15 - Math.abs(i - 10) * 0.01}
                    />
                </mesh>
            ))}
            {/* Vertical Lines */}
            {[...Array(20)].map((_, i) => (
                <mesh key={`v-${i}`} position={[i - 10, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
                    <planeGeometry args={[20, 0.01]} />
                    <meshBasicMaterial
                        color={isPlaying ? "#FF007A" : "#00C9A7"}
                        transparent
                        opacity={0.15 - Math.abs(i - 10) * 0.01}
                    />
                </mesh>
            ))}
        </group>
    );
}

function FloatingDataPoints({ isPlaying }: { isPlaying: boolean }) {
    const ref = useRef<THREE.Points>(null!);
    const { mouse } = useThree();

    const positions = useMemo(() => {
        const count = 1500;
        const arr = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            arr[i * 3] = (Math.random() - 0.5) * 15;
            arr[i * 3 + 1] = (Math.random() - 0.5) * 15;
            arr[i * 3 + 2] = (Math.random() - 0.5) * 15;
        }
        return arr;
    }, []);

    useFrame((state) => {
        if (ref.current) {
            const speed = isPlaying ? 0.08 : 0.02;
            ref.current.rotation.y += speed;
            ref.current.rotation.x = mouse.y * 0.1;

            if (isPlaying) {
                const s = 1 + Math.sin(state.clock.elapsedTime * 8) * 0.05;
                ref.current.scale.set(s, s, s);
            } else {
                ref.current.scale.lerp(new THREE.Vector3(1, 1, 1), 0.1);
            }
        }
    });

    return (
        <Points ref={ref} positions={positions} stride={3} frustumCulled>
            <PointMaterial
                transparent
                color={isPlaying ? "#FF007A" : "#00C9A7"}
                size={0.025}
                sizeAttenuation
                depthWrite={false}
                opacity={0.4}
            />
        </Points>
    );
}

function CorePulse({ isPlaying }: { isPlaying: boolean }) {
    const ref = useRef<THREE.Mesh>(null!);

    useFrame((state) => {
        if (ref.current) {
            const s = isPlaying
                ? 1.5 + Math.sin(state.clock.elapsedTime * 15) * 0.4
                : 1 + Math.sin(state.clock.elapsedTime * 2) * 0.1;
            ref.current.scale.set(s, s, s);
            ref.current.rotation.z += 0.01;
        }
    });

    return (
        <mesh ref={ref} position={[0, 0, -2]}>
            <torusGeometry args={[2, 0.005, 16, 100]} />
            <meshBasicMaterial color={isPlaying ? "#FF007A" : "#00C9A7"} transparent opacity={0.3} />
        </mesh>
    );
}

export default function HeroCanvas() {
    const { isPlaying } = useSoundContext();

    return (
        <Canvas
            camera={{ position: [0, 0, 5], fov: 50 }}
            style={{ background: "transparent" }}
            gl={{ alpha: true, antialias: true }}
        >
            <ambientLight intensity={0.5} />
            <NeuralGrid isPlaying={isPlaying} />
            <FloatingDataPoints isPlaying={isPlaying} />
            <CorePulse isPlaying={isPlaying} />
        </Canvas>
    );
}
