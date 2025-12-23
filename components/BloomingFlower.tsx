"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

interface BloomingFlowerProps {
    onComplete?: () => void;
    duration?: number;
}

export default function BloomingFlower({ onComplete, duration = 2.5 }: BloomingFlowerProps) {
    const [isComplete, setIsComplete] = useState(false);

    // Seeded pseudo-random for deterministic values
    const seededRandom = (seed: number) => {
        const x = Math.sin(seed * 12.9898) * 43758.5453;
        return x - Math.floor(x);
    };

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsComplete(true);
            onComplete?.();
        }, duration * 1000 + 500);
        return () => clearTimeout(timer);
    }, [duration, onComplete]);

    if (isComplete) return null;

    // Petal colors with gradient effect
    const petalColors = [
        "from-pink-300 to-pink-400",
        "from-rose-300 to-rose-400",
        "from-pink-400 to-rose-500",
        "from-rose-400 to-pink-500",
        "from-pink-300 to-rose-400",
    ];

    return (
        <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-pink-50 via-rose-50 to-white"
            initial={{ opacity: 1 }}
            animate={{ opacity: isComplete ? 0 : 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
        >
            {/* Soft particles in background */}
            <div className="absolute inset-0 overflow-hidden">
                {Array.from({ length: 20 }).map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-2 h-2 rounded-full bg-pink-200/50"
                        style={{
                            left: `${seededRandom(i + 100) * 100}%`,
                            top: `${seededRandom(i + 200) * 100}%`,
                        }}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{
                            opacity: [0, 0.6, 0],
                            scale: [0, 1.5, 0],
                        }}
                        transition={{
                            duration: 2,
                            delay: i * 0.1,
                            repeat: Infinity,
                            repeatDelay: 1,
                        }}
                    />
                ))}
            </div>

            {/* Main flower container */}
            <div className="relative">
                {/* Outer glow */}
                <motion.div
                    className="absolute inset-0 -m-20 rounded-full bg-gradient-to-r from-pink-200/50 to-rose-200/50 blur-3xl"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1.5 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                />

                {/* Petals - 5 layers blooming outward */}
                <div className="relative w-48 h-48 sm:w-64 sm:h-64">
                    {/* Layer 1 - Outer petals */}
                    {Array.from({ length: 8 }).map((_, i) => (
                        <motion.div
                            key={`outer-${i}`}
                            className={`absolute left-1/2 top-1/2 w-16 h-24 sm:w-20 sm:h-28 rounded-full bg-gradient-to-t ${petalColors[i % 5]} origin-bottom`}
                            style={{
                                marginLeft: "-2rem",
                                marginTop: "-6rem",
                            }}
                            initial={{
                                rotate: (i * 45),
                                scale: 0,
                                opacity: 0,
                            }}
                            animate={{
                                rotate: (i * 45),
                                scale: 1,
                                opacity: 0.9,
                            }}
                            transition={{
                                duration: duration * 0.5,
                                delay: 0.8 + (i * 0.05),
                                ease: [0.34, 1.56, 0.64, 1], // Custom spring-like easing
                            }}
                        />
                    ))}

                    {/* Layer 2 - Middle petals */}
                    {Array.from({ length: 6 }).map((_, i) => (
                        <motion.div
                            key={`mid-${i}`}
                            className={`absolute left-1/2 top-1/2 w-12 h-20 sm:w-16 sm:h-24 rounded-full bg-gradient-to-t ${petalColors[(i + 2) % 5]} origin-bottom shadow-lg`}
                            style={{
                                marginLeft: "-1.5rem",
                                marginTop: "-5rem",
                            }}
                            initial={{
                                rotate: (i * 60) + 30,
                                scale: 0,
                                opacity: 0,
                            }}
                            animate={{
                                rotate: (i * 60) + 30,
                                scale: 1,
                                opacity: 1,
                            }}
                            transition={{
                                duration: duration * 0.4,
                                delay: 0.4 + (i * 0.08),
                                ease: [0.34, 1.56, 0.64, 1],
                            }}
                        />
                    ))}

                    {/* Layer 3 - Inner petals */}
                    {Array.from({ length: 5 }).map((_, i) => (
                        <motion.div
                            key={`inner-${i}`}
                            className="absolute left-1/2 top-1/2 w-10 h-16 sm:w-12 sm:h-20 rounded-full bg-gradient-to-t from-rose-400 to-pink-300 origin-bottom shadow-md"
                            style={{
                                marginLeft: "-1.25rem",
                                marginTop: "-4rem",
                            }}
                            initial={{
                                rotate: (i * 72),
                                scale: 0,
                                opacity: 0,
                            }}
                            animate={{
                                rotate: (i * 72),
                                scale: 1,
                                opacity: 1,
                            }}
                            transition={{
                                duration: duration * 0.35,
                                delay: 0.2 + (i * 0.1),
                                ease: [0.34, 1.56, 0.64, 1],
                            }}
                        />
                    ))}

                    {/* Center of flower */}
                    <motion.div
                        className="absolute left-1/2 top-1/2 w-12 h-12 sm:w-16 sm:h-16 -ml-6 -mt-6 sm:-ml-8 sm:-mt-8 rounded-full bg-gradient-to-br from-yellow-300 via-amber-400 to-yellow-500 shadow-lg"
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{
                            duration: duration * 0.4,
                            delay: 0,
                            ease: [0.34, 1.56, 0.64, 1],
                        }}
                    >
                        {/* Center texture dots */}
                        <div className="absolute inset-2 sm:inset-3 flex flex-wrap items-center justify-center gap-0.5">
                            {Array.from({ length: 9 }).map((_, i) => (
                                <motion.div
                                    key={i}
                                    className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-amber-600/60"
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ delay: 0.3 + (i * 0.05), duration: 0.3 }}
                                />
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* Sparkles around flower */}
                {Array.from({ length: 8 }).map((_, i) => (
                    <motion.div
                        key={`sparkle-${i}`}
                        className="absolute text-xl sm:text-2xl"
                        style={{
                            left: `${50 + Math.cos((i * Math.PI * 2) / 8) * 120}%`,
                            top: `${50 + Math.sin((i * Math.PI * 2) / 8) * 120}%`,
                        }}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: [0, 1, 0], scale: [0, 1, 0] }}
                        transition={{
                            duration: 1,
                            delay: duration * 0.6 + (i * 0.1),
                            ease: "easeOut",
                        }}
                    >
                        ✨
                    </motion.div>
                ))}
            </div>

            {/* Text reveal */}
            <motion.div
                className="absolute bottom-32 left-1/2 -translate-x-1/2 text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: duration * 0.7, duration: 0.5 }}
            >
                <motion.p
                    className="text-2xl sm:text-3xl font-dancing font-bold bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent"
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                >
                    A message blooms for you...
                </motion.p>
                <motion.p
                    className="text-gray-400 text-sm mt-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: duration * 0.9 }}
                >
                    💕
                </motion.p>
            </motion.div>
        </motion.div>
    );
}
