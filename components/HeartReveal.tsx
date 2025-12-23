"use client";

import { motion } from "framer-motion";
import { Heart, Lock, Unlock } from "lucide-react";
import { useState } from "react";

interface HeartRevealProps {
    onUnlock: () => void;
    senderInitials?: string;
}

export default function HeartReveal({ onUnlock, senderInitials = "?" }: HeartRevealProps) {
    const [isUnlocking, setIsUnlocking] = useState(false);
    const [isUnlocked, setIsUnlocked] = useState(false);

    const handleClick = () => {
        if (isUnlocked) return;

        setIsUnlocking(true);

        // Unlock animation sequence
        setTimeout(() => {
            setIsUnlocked(true);
            setTimeout(() => {
                onUnlock();
            }, 600);
        }, 800);
    };

    return (
        <motion.div
            className="relative cursor-pointer select-none"
            onClick={handleClick}
            whileHover={{ scale: isUnlocked ? 1 : 1.05 }}
            whileTap={{ scale: isUnlocked ? 1 : 0.95 }}
        >
            {/* Outer glow rings */}
            <motion.div
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: isUnlocking || isUnlocked ? 1 : 0 }}
            >
                {[1, 2, 3].map((ring) => (
                    <motion.div
                        key={ring}
                        className="absolute rounded-full border-2 border-rose-300/40"
                        style={{
                            width: `${100 + ring * 40}px`,
                            height: `${100 + ring * 40}px`,
                        }}
                        animate={isUnlocking ? {
                            scale: [1, 1.3, 1],
                            opacity: [0.5, 0, 0.5],
                        } : {}}
                        transition={{
                            duration: 1.5,
                            delay: ring * 0.2,
                            repeat: isUnlocking ? Infinity : 0,
                        }}
                    />
                ))}
            </motion.div>

            {/* Main heart container */}
            <motion.div
                className="relative w-32 h-32 flex items-center justify-center"
                animate={isUnlocking ? { rotate: [0, -5, 5, -5, 5, 0] } : {}}
                transition={{ duration: 0.5 }}
            >
                {/* Background glow */}
                <motion.div
                    className="absolute inset-0 rounded-full"
                    style={{
                        background: "radial-gradient(circle, rgba(244, 114, 182, 0.4) 0%, transparent 70%)",
                        filter: "blur(20px)",
                    }}
                    animate={{
                        scale: isUnlocked ? [1, 1.5, 1.2] : [1, 1.2, 1],
                        opacity: isUnlocked ? [0.5, 1, 0] : [0.3, 0.6, 0.3],
                    }}
                    transition={{ duration: isUnlocked ? 0.8 : 2, repeat: isUnlocked ? 0 : Infinity }}
                />

                {/* Heart icon */}
                <motion.div
                    className="relative z-10 text-7xl"
                    animate={
                        isUnlocked
                            ? { scale: [1, 1.3, 0], opacity: [1, 1, 0] }
                            : isUnlocking
                                ? { scale: [1, 1.1, 1], rotate: [0, 10, -10, 0] }
                                : { scale: [1, 1.05, 1] }
                    }
                    transition={{
                        duration: isUnlocked ? 0.6 : 1.5,
                        repeat: isUnlocked ? 0 : Infinity,
                        ease: isUnlocked ? "easeOut" : "easeInOut"
                    }}
                >
                    💖
                </motion.div>

                {/* Lock/Unlock icon overlay */}
                <motion.div
                    className="absolute z-20 bottom-0 right-0 p-2 rounded-full bg-white shadow-lg"
                    initial={{ scale: 0 }}
                    animate={{
                        scale: 1,
                        rotate: isUnlocked ? 360 : 0
                    }}
                    transition={{ delay: 0.3, type: "spring" }}
                >
                    {isUnlocked ? (
                        <Unlock size={18} className="text-green-500" />
                    ) : (
                        <Lock size={18} className="text-rose-400" />
                    )}
                </motion.div>

                {/* Sender initials badge */}
                <motion.div
                    className="absolute -top-2 -right-2 z-20 w-10 h-10 rounded-full bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center shadow-lg"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5, type: "spring" }}
                >
                    <span className="text-white text-xs font-bold">{senderInitials}</span>
                </motion.div>
            </motion.div>

            {/* Sparkles on unlock */}
            {isUnlocked && (
                <motion.div className="absolute inset-0 pointer-events-none">
                    {[...Array(8)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="absolute text-xl"
                            style={{
                                left: "50%",
                                top: "50%",
                            }}
                            initial={{ x: 0, y: 0, opacity: 1, scale: 0 }}
                            animate={{
                                x: Math.cos(i * (Math.PI / 4)) * 80,
                                y: Math.sin(i * (Math.PI / 4)) * 80,
                                opacity: [1, 1, 0],
                                scale: [0, 1.2, 0],
                            }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                        >
                            {["✨", "💕", "🌟", "💖"][i % 4]}
                        </motion.div>
                    ))}
                </motion.div>
            )}

            {/* Tap hint */}
            {!isUnlocking && !isUnlocked && (
                <motion.p
                    className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-rose-400 text-sm font-medium whitespace-nowrap"
                    animate={{ opacity: [0.5, 1, 0.5], y: [0, -3, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                >
                    Tap to unlock 💝
                </motion.p>
            )}
        </motion.div>
    );
}
