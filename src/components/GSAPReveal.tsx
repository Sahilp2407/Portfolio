"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

export default function GSAPReveal({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) {
    const el = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.fromTo(el.current,
            { opacity: 0, y: 50, clipPath: "inset(100% 0% 0% 0%)" },
            {
                opacity: 1,
                y: 0,
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 1.2,
                delay,
                ease: "power4.out",
                scrollTrigger: {
                    trigger: el.current,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    }, [delay]);

    return <div ref={el}>{children}</div>;
}
