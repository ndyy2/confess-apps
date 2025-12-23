"use client";

import { motion } from "framer-motion";
import { Heart, X, ArrowRight } from "lucide-react";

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
            {/* Blurred decorative background */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-rose-300/30 blur-3xl" />
                <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-pink-300/30 blur-3xl" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-purple-200/20 blur-3xl" />
            </div>

            {/* Content card */}
            <motion.div
                initial={{ scale: 0.8, y: 50 }}
                animate={{ scale: 1, y: 0 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="relative z-10 glass-strong p-10 rounded-[2.5rem] text-center max-w-sm w-full"
                style={{
                    boxShadow: `
            0 30px 60px rgba(244, 114, 182, 0.2),
            0 10px 30px rgba(0, 0, 0, 0.08),
            inset 0 1px 0 rgba(255, 255, 255, 0.9)
          `,
                }}
            >
                {/* Decorative tape */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-24 h-6 bg-rose-200/60 rotate-1 rounded-sm shadow-sm" />

                {/* Animated heart */}
                <motion.div
                    className="text-6xl mb-6"
                    animate={{
                        scale: [1, 1.1, 1],
                        rotate: [0, 5, -5, 0],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                >
                    💌
                </motion.div>

                {/* Teaser text */}
                <motion.h1
                    className="text-2xl font-dancing font-bold text-gray-800 mb-2"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    A Special Message Awaits
                </motion.h1>

                <motion.p
                    className="text-gray-500 mb-8"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    From{" "}
                    <span className="font-bold text-rose-500 bg-rose-100/50 px-2 py-1 rounded-lg">
                        {senderInitials}
                    </span>
                </motion.p>

                {/* Action buttons */}
                <div className="space-y-4">
                    <motion.button
                        onClick={onProceed}
                        whileHover={{ scale: 1.03, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full py-4 px-6 rounded-2xl font-bold text-white bg-gradient-to-r from-rose-500 via-pink-500 to-rose-500 bg-[length:200%_200%] animate-gradient shadow-lg flex items-center justify-center gap-3 group"
                        style={{
                            boxShadow: `
                0 10px 30px rgba(244, 63, 94, 0.3),
                0 4px 12px rgba(0, 0, 0, 0.1)
              `,
                        }}
                    >
                        <Heart size={20} fill="currentColor" />
                        <span>Yes, Show Me!</span>
                        <motion.div
                            animate={{ x: [0, 5, 0] }}
                            transition={{ duration: 1, repeat: Infinity }}
                        >
                            <ArrowRight size={18} />
                        </motion.div>
                    </motion.button>

                    <motion.button
                        onClick={onDecline}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full py-3 px-6 rounded-xl font-medium text-gray-400 hover:text-gray-600 bg-transparent hover:bg-gray-100/50 transition-all flex items-center justify-center gap-2"
                    >
                        <X size={16} />
                        <span className="text-sm">Not now, thanks</span>
                    </motion.button>
                </div>

                {/* Privacy note */}
                <motion.p
                    className="text-xs text-gray-400 mt-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                >
                    ✨ Your privacy is respected. No tracking without consent.
                </motion.p>
            </motion.div>

            {/* Floating decorations */}
            <motion.div
                className="absolute top-20 left-10 text-4xl opacity-40"
                animate={{ y: [0, -10, 0], rotate: [-5, 5, -5] }}
                transition={{ duration: 4, repeat: Infinity }}
            >
                💕
            </motion.div>
            <motion.div
                className="absolute bottom-20 right-10 text-4xl opacity-40"
                animate={{ y: [0, -15, 0], rotate: [5, -5, 5] }}
                transition={{ duration: 5, repeat: Infinity, delay: 1 }}
            >
                ✨
            </motion.div>
        </motion.div>
    );
}
