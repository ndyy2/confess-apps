"use client";

import { motion } from "framer-motion";
import { Heart, Sparkles, Zap } from "lucide-react";
import type { Confession } from "@/types/confession";

interface FuturisticViewProps {
    confession: Confession;
    typedMessage: string;
    isTyping: boolean;
}

// Orbiting particles
const OrbitingParticles = () => {
    const particles = Array.from({ length: 6 }).map((_, i) => ({
        id: i,
        angle: (i * 60) * (Math.PI / 180),
        delay: i * 0.2,
    }));

    return (
        <div className="absolute inset-0 pointer-events-none">
            {particles.map((particle) => (
                <motion.div
                    key={particle.id}
                    className="absolute left-1/2 top-1/2"
                    style={{
                        width: 8,
                        height: 8,
                    }}
                    animate={{
                        x: [
                            Math.cos(particle.angle) * 150,
                            Math.cos(particle.angle + Math.PI) * 150,
                            Math.cos(particle.angle) * 150,
                        ],
                        y: [
                            Math.sin(particle.angle) * 100,
                            Math.sin(particle.angle + Math.PI) * 100,
                            Math.sin(particle.angle) * 100,
                        ],
                    }}
                    transition={{
                        duration: 8,
                        delay: particle.delay,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                >
                    <div className="w-2 h-2 bg-cyan-400 rounded-full blur-sm" />
                </motion.div>
            ))}
        </div>
    );
};

export default function FuturisticView({ confession, typedMessage, isTyping }: FuturisticViewProps) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-2xl mx-4 relative"
        >
            <OrbitingParticles />

            {/* Futuristic Glassmorphism Card */}
            <div
                className="relative p-10 sm:p-14 rounded-2xl overflow-hidden"
                style={{
                    background: 'linear-gradient(135deg, rgba(0, 191, 255, 0.1) 0%, rgba(147, 112, 219, 0.1) 100%)',
                    backdropFilter: 'blur(20px)',
                    boxShadow: `
            0 0 60px rgba(0, 191, 255, 0.3),
            0 0 100px rgba(255, 0, 255, 0.2),
            inset 0 0 80px rgba(255, 255, 255, 0.05)
          `,
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                }}
            >
                {/* Neon glow effect */}
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background: 'radial-gradient(circle at 50% 50%, rgba(0, 191, 255, 0.2) 0%, transparent 70%)',
                    }}
                />

                {/* Animated gradient border */}
                <motion.div
                    className="absolute inset-0 rounded-2xl pointer-events-none"
                    style={{
                        background: 'linear-gradient(90deg, #00bfff, #9370db, #ff00ff, #00bfff)',
                        backgroundSize: '300% 300%',
                        opacity: 0.3,
                        mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                        maskComposite: 'exclude',
                        padding: '2px',
                    }}
                    animate={{
                        backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                    }}
                    transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                />

                {/* Corner accents */}
                <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-cyan-400" />
                <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-purple-400" />
                <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-purple-400" />
                <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-cyan-400" />

                <div className="relative z-10">
                    {/* Recipient Name */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-center mb-8"
                    >
                        <motion.div
                            className="inline-block mb-3"
                            animate={{
                                scale: [1, 1.1, 1],
                                rotate: [0, 180, 360],
                            }}
                            transition={{ duration: 4, repeat: Infinity }}
                        >
                            <Zap size={32} className="text-cyan-400" />
                        </motion.div>
                        <h2
                            className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
                            style={{
                                textShadow: '0 0 30px rgba(0, 191, 255, 0.5)',
                            }}
                        >
                            {confession.recipientName}
                        </h2>
                    </motion.div>

                    {/* Quote */}
                    {confession.quote && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4 }}
                            className="text-center mb-8"
                        >
                            <p className="text-cyan-300 italic text-sm font-mono">"{confession.quote}"</p>
                        </motion.div>
                    )}

                    {/* Message */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                        className="min-h-[200px] flex items-center justify-center my-8"
                    >
                        <p
                            className="text-2xl sm:text-3xl text-white leading-relaxed text-center font-sans"
                            style={{
                                textShadow: '0 0 20px rgba(255, 255, 255, 0.5)',
                            }}
                        >
                            {isTyping ? typedMessage : confession.message}
                            {isTyping && (
                                <motion.span
                                    className="inline-block w-0.5 h-6 ml-1 align-middle"
                                    style={{
                                        background: 'linear-gradient(180deg, #00bfff, #ff00ff)',
                                        boxShadow: '0 0 10px #00bfff',
                                    }}
                                    animate={{ opacity: [1, 0] }}
                                    transition={{ duration: 0.7, repeat: Infinity }}
                                />
                            )}
                        </p>
                    </motion.div>

                    {/* Sender */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                        className="text-center mt-10"
                    >
                        <div className="flex items-center justify-center gap-2 text-purple-300">
                            <Heart size={16} fill="currentColor" className="text-pink-400" />
                            <span className="text-sm font-mono tracking-wide">
                                SENDER: {confession.senderInitials}
                            </span>
                            <Sparkles size={16} className="text-cyan-400" />
                        </div>
                    </motion.div>
                </div>
            </div>
        </motion.div>
    );
}
