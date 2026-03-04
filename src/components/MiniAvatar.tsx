import { motion } from "framer-motion";
import { User, Terminal, Cpu } from "lucide-react";

interface MiniAvatarProps {
    type: "sitting" | "walking" | "reacting";
    className?: string;
    style?: React.CSSProperties;
}

export default function MiniAvatar({ type, className, style }: MiniAvatarProps) {
    const variants = {
        sitting: {
            y: [0, -5, 0],
            rotate: [-2, 2, -2],
            transition: { duration: 4, repeat: Infinity, ease: "easeInOut" as const }
        },
        walking: {
            x: [0, 50, 0],
            y: [0, -2, 0, -2, 0],
            transition: { duration: 10, repeat: Infinity, ease: "linear" as const }
        },
        reacting: {
            scale: [1, 1.1, 1],
            rotate: [0, 5, -5, 0],
            transition: { duration: 0.5 }
        }
    };

    return (
        <motion.div
            className={className}
            animate={variants[type]}
            whileHover={{ scale: 1.2, rotate: 10 }}
            style={{
                width: "60px",
                height: "60px",
                pointerEvents: "auto",
                zIndex: 50,
                background: "rgba(0,201,167,0.1)",
                border: "1px solid rgba(0,201,167,0.3)",
                borderRadius: "16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backdropFilter: "blur(10px)",
                filter: "drop-shadow(0 0 10px rgba(0,201,167,0.3))",
                ...style
            }}
        >
            {type === "walking" ? <Terminal size={30} color="#00C9A7" /> : <User size={30} color="#00C9A7" />}
        </motion.div>
    );
}
