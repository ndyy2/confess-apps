"use client";

import { motion } from "framer-motion";
import { Heart, X, ArrowRight, Sparkles } from "lucide-react";

interface TeaserScreenProps {
    senderInitials: string;
    onProceed: () => void;
    onDecline: () => void;
}

export default function TeaserScreen({ senderInitials, onProceed, onDecline }: TeaserScreenProps) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center p-6"
        >
            {/* Premium blurred background orbs */}
            <div className="absolute inset-0 overflow-hidden">
                <motion.div
                    className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-gradient-to-br from-rose-300/40 to-pink-400/30 blur-3xl"
                    animate={{ scale: [1, 1.1, 1], x: [0, 20, 0] }}
                    transition={{ duration: 8, repeat: Infinity }}
                />
                <motion.div
                    className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-gradient-to-br from-pink-300/35 to-purple-400/25 blur-3xl"
                    animate={{ scale: [1.1, 1, 1.1], y: [0, -20, 0] }}
                    transition={{ duration: 10, repeat: Infinity }}
                />
                <motion.div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-gradient-to-br from-purple-200/25 to-rose-200/20 blur-3xl"
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                />
            </div>

            {/* Subtle pattern overlay */}
            <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
                    backgroundSize: '24px 24px',
                }}
            />

            {/* Premium Content Card */}
            <motion.div
                initial={{ scale: 0.85, y: 40, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                transition={{ type: "spring", damping: 25, stiffness: 300, delay: 0.1 }}
                className="relative z-10 card-premium p-10 sm:p-12 text-center max-w-md w-full"
            >
                {/* Decorative top accent */}
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 flex gap-1">
                    <motion.div
                        className="w-20 h-5 bg-gradient-to-r from-rose-200/70 via-rose-300/80 to-rose-200/70 rotate-1 rounded-sm shadow-sm"
                        animate={{ rotate: [1, -1, 1] }}
                        transition={{ duration: 4, repeat: Infinity }}
                    />
                </div>

                {/* Corner decorations */}
                <div className="absolute top-4 left-4 text-rose-200/60">
                    <Sparkles size={16} />
                </div>
                <div className="absolute top-4 right-4 text-rose-200/60">
                    <Sparkles size={16} />
                </div>

                {/* Animated envelope icon */}
                <motion.div
                    className="text-7xl mb-6 relative"
                    animate={{
                        scale: [1, 1.08, 1],
                        rotate: [0, 3, -3, 0],
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                >
                    💌
                    {/* Glow effect */}
                    <motion.div
                        className="absolute inset-0 text-7xl blur-md opacity-40"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        💌
                    </motion.div>
                </motion.div>

                {/* Title */}
                <motion.h1
                    className="text-3xl sm:text-4xl font-dancing font-bold bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent mb-3"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    A Special Message Awaits
                </motion.h1>

                {/* Sender info */}
                <motion.p
                    className="text-gray-500 mb-10"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                >
                    From{" "}
                    <span className="font-bold text-rose-500 bg-gradient-to-r from-rose-100 to-pink-100 px-3 py-1.5 rounded-xl inline-flex items-center gap-1 border border-rose-200/50">
                        <Heart size={14} fill="currentColor" className="text-rose-400" />
                        {senderInitials}
                    </span>
                </motion.p>

                {/* Action buttons */}
                <div className="space-y-4">
                    {/* Primary CTA */}
                    <motion.button
                        onClick={onProceed}
                        whileHover={{ scale: 1.02, y: -3 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full py-4 px-6 rounded-2xl font-bold text-white bg-gradient-to-r from-rose-500 via-pink-500 to-rose-500 bg-[length:200%_200%] animate-gradient flex items-center justify-center gap-3 group relative overflow-hidden"
                        style={{
                            boxShadow: `
                0 12px 35px rgba(244, 63, 94, 0.35),
                0 4px 15px rgba(0, 0, 0, 0.1),
                inset 0 1px 0 rgba(255, 255, 255, 0.25)
              `,
                        }}
                    >
                        {/* Shimmer effect */}
                        <motion.div
                            className="absolute inset-0 pointer-events-none"
                            style={{
                                background: "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.3) 50%, transparent 70%)"
                            }}
                            animate={{ x: ["-150%", "250%"] }}
                            transition={{ duration: 3, repeat: Infinity, repeatDelay: 1 }}
                        />
                        <Heart size={20} fill="currentColor" />
                        <span className="text-lg">Yes, Show Me!</span>
                        <motion.div
                            animate={{ x: [0, 6, 0] }}
                            transition={{ duration: 1.2, repeat: Infinity }}
                        >
                            <ArrowRight size={20} />
                        </motion.div>
                    </motion.button>

                    {/* Secondary button */}
                    <motion.button
                        onClick={onDecline}
                        whileHover={{ scale: 1.01, backgroundColor: "rgba(244, 114, 182, 0.08)" }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full py-3.5 px-6 rounded-xl font-medium text-gray-400 hover:text-gray-600 bg-transparent border border-gray-200/50 transition-all flex items-center justify-center gap-2"
                    >
                        <X size={16} />
                        <span className="text-sm">Not now, thanks</span>
                    </motion.button>
                </div>

                {/* Privacy note */}
                <motion.p
                    className="text-xs text-gray-400 mt-8 flex items-center justify-center gap-1.5"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                >
                    <span className="text-base">✨</span>
                    Your privacy is respected. No tracking without consent.
                </motion.p>
            </motion.div>

            {/* Enhanced floating decorations */}
            <motion.div
                className="absolute top-16 left-8 text-5xl opacity-50"
                animate={{
                    y: [0, -15, 0],
                    rotate: [-8, 8, -8],
                    scale: [1, 1.1, 1]
                }}
                transition={{ duration: 5, repeat: Infinity }}
                style={{ filter: 'drop-shadow(0 4px 8px rgba(244, 114, 182, 0.3))' }}
            >
                💕
            </motion.div>
            <motion.div
                className="absolute bottom-24 right-8 text-4xl opacity-45"
                animate={{
                    y: [0, -20, 0],
                    rotate: [5, -5, 5],
                    scale: [0.9, 1, 0.9]
                }}
                transition={{ duration: 6, repeat: Infinity, delay: 0.5 }}
                style={{ filter: 'drop-shadow(0 4px 8px rgba(147, 112, 219, 0.3))' }}
            >
                ✨
            </motion.div>
            <motion.div
                className="absolute top-1/3 right-12 text-3xl opacity-35"
                animate={{
                    y: [0, -10, 0],
                    x: [0, 5, 0],
                }}
                transition={{ duration: 4, repeat: Infinity, delay: 1 }}
            >
                🌸
            </motion.div>
            <motion.div
                className="absolute bottom-1/3 left-10 text-3xl opacity-40"
                animate={{
                    rotate: [0, 360],
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
                💫
            </motion.div>
        </motion.div>
    );
}
