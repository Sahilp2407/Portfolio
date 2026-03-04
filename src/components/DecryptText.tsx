"use client";
import { useState, useEffect, useCallback, useRef } from "react";

interface DecryptTextProps {
    text: string;
    speed?: number;
    delay?: number;
    className?: string;
    style?: React.CSSProperties;
    trigger?: boolean;
}

const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*";

export const DecryptText = ({
    text,
    speed = 40,
    delay = 0,
    className = "",
    style = {},
    trigger = true,
}: DecryptTextProps) => {
    const [displayText, setDisplayText] = useState("");
    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    const startDecrypt = useCallback(() => {
        if (intervalRef.current) clearInterval(intervalRef.current);

        let iteration = 0;
        const maxIteration = text.length;

        intervalRef.current = setInterval(() => {
            setDisplayText(
                text
                    .split("")
                    .map((char, index) => {
                        if (index < Math.floor(iteration)) {
                            return text[index];
                        }
                        return characters[Math.floor(Math.random() * characters.length)];
                    })
                    .join("")
            );

            if (iteration >= maxIteration) {
                if (intervalRef.current) clearInterval(intervalRef.current);
            }

            iteration += 1 / 3;
        }, speed);
    }, [text, speed]);

    useEffect(() => {
        if (trigger) {
            const timeout = setTimeout(startDecrypt, delay);
            return () => {
                clearTimeout(timeout);
                if (intervalRef.current) clearInterval(intervalRef.current);
            };
        } else {
            // Reset to random string if trigger is false
            setDisplayText(text.split("").map(() => characters[Math.floor(Math.random() * characters.length)]).join(""));
        }
    }, [trigger, delay, startDecrypt, text]);

    return (
        <span className={className} style={{ ...style, fontFamily: "inherit" }}>
            {displayText || text}
        </span>
    );
};
