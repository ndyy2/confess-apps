"use client";
import { motion } from "framer-motion";
import { useMemo } from "react";

export default function RainbowOrbs() {
    // Seeded pseudo-random for deterministic values
    const seededRandom = (seed: number) => {
        const x = Math.sin(seed * 12.9898) * 43758.5453;
        return x - Math.floor(x);
    };

    const orbs = useMemo(() => {
        return Array.from({ length: 8 }).map((_, i) => ({
            id: i,
            x: seededRandom(i + 1) * 100,
            size: seededRandom(i + 10) * 60 + 40,
            duration: seededRandom(i + 20) * 15 + 20,
            delay: seededRandom(i + 30) * 10,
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
