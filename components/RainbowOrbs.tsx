"use client";
import { motion } from "framer-motion";
import { useMemo } from "react";

interface Orb {
    id: number;
    x: number;
    size: number;
    duration: number;
    delay: number;
    hue: number;
}

export default function RainbowOrbs() {
    const orbs = useMemo(() => {
        return Array.from({ length: 8 }).map((_, i) => ({
            id: i,
            x: Math.random() * 100,
            size: Math.random() * 60 + 40,
            duration: Math.random() * 15 + 20,
            delay: Math.random() * 10,
            hue: (i * 45) % 360
        }));
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden -z-5">
            {orbs.map((orb) => (
                <motion.div
                    key={orb.id}
                    className="absolute rounded-full"
                    style={{
                        left: `${orb.x}%`,
                        width: `${orb.size}px`,
                        height: `${orb.size}px`,
                        background: `radial-gradient(circle at 30% 30%, 
                            hsla(${orb.hue}, 80%, 70%, 0.3), 
                            hsla(${orb.hue + 30}, 70%, 60%, 0.2), 
                            transparent)`,
                        filter: "blur(2px)"
                    }}
                    initial={{ top: "110%" }}
                    animate={{ top: "-15%" }}
                    transition={{
                        duration: orb.duration,
                        repeat: Infinity,
                        delay: orb.delay,
                        ease: "linear"
                    }}
                />
            ))}
        </div>
    );
}
