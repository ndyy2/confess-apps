"use client";

import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import type { Confession } from "@/types/confession";

interface FloralViewProps {
    confession: Confession;
    typedMessage: string;
    isTyping: boolean;
}

// Floating petals animation
const FloatingPetals = () => {
    const petals = Array.from({ length: 8 }).map((_, i) => ({
        id: i,
        emoji: ["🌸", "🌺", "🌼", "🌻"][i % 4],
        x: Math.random() * 100,
        delay: i * 0.3,
        duration: 8 + Math.random() * 4,
    }));

    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {petals.map((petal) => (
                <motion.div
                    key={petal.id}
                    className="absolute text-2xl opacity-40"
                    style={{ left: `${petal.x}%` }}
                    initial={{ top: "-10%", rotate: 0 }}
                    animate={{
                        top: "110%",
                        rotate: 360,
                        x: [0, 20, -20, 0],
                    }}
                    transition={{
                        duration: petal.duration,
                        delay: petal.delay,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                >
                    {petal.emoji}
                </motion.div>
            ))}
        </div>
    );
};

export default function FloralView({ confession, typedMessage, isTyping }: FloralViewProps) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-2xl mx-4 relative"
        >
            <FloatingPetals />

            {/* Floral Card */}
            <div
                className="relative p-10 sm:p-14 rounded-3xl overflow-hidden"
                style={{
                    background: 'linear-gradient(135deg, #fff9fb 0%, #ffe4f0 50%, #fff9fb 100%)',
                    boxShadow: '0 20px 60px rgba(255, 182, 193, 0.3), 0 8px 20px rgba(0, 0, 0, 0.08)',
                    border: '2px solid rgba(255, 192, 203, 0.3)',
                }}
            >
                {/* Floral corner decorations */}
                <div className="absolute top-4 left-4 text-4xl opacity-60">🌸</div>
                <div className="absolute top-4 right-4 text-4xl opacity-60">🌸</div>
                <div className="absolute bottom-4 left-4 text-4xl opacity-60">🌺</div>
                <div className="absolute bottom-4 right-4 text-4xl opacity-60">🌺</div>

                {/* Wavy border effect */}
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background: 'radial-gradient(circle at 50% 50%, rgba(255, 182, 193, 0.1) 0%, transparent 70%)',
                    }}
                />

                <div className="relative z-10">
                    {/* Recipient Name */}
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-center mb-6"
                    >
                        <motion.div
                            className="inline-block mb-2"
                            animate={{ rotate: [0, 5, -5, 0] }}
                            transition={{ duration: 3, repeat: Infinity }}
                        >
                            <span className="text-4xl">💐</span>
                        </motion.div>
                        <h2 className="text-3xl sm:text-4xl font-cursive text-pink-600">
                            For {confession.recipientName}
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
                            <p className="text-pink-500 italic text-sm font-cursive">"{confession.quote}"</p>
                        </motion.div>
                    )}

                    {/* Message */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                        className="min-h-[180px] flex items-center justify-center my-8"
                    >
                        <p className="text-2xl sm:text-3xl text-gray-700 leading-relaxed text-center font-cursive">
                            {isTyping ? typedMessage : confession.message}
                            {isTyping && (
                                <motion.span
                                    className="inline-block w-0.5 h-6 bg-pink-400 ml-1 align-middle"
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
                        className="text-center mt-8"
                    >
                        <div className="flex items-center justify-center gap-2 text-pink-500">
                            <Heart size={16} fill="currentColor" />
                            <span className="text-sm font-medium">With love, {confession.senderInitials}</span>
                            <Sparkles size={16} className="text-amber-400" />
                        </div>
                    </motion.div>
                </div>
            </div>
        </motion.div>
    );
}
