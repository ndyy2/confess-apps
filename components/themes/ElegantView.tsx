"use client";

import { motion } from "framer-motion";
import { FaHeart, FaFeather, FaQuoteLeft, FaQuoteRight } from "react-icons/fa";
import { BsStars } from "react-icons/bs";
import { RiSparklingFill } from "react-icons/ri";
import type { Confession } from "@/types/confession";
import PhotoGallery from "@/components/PhotoGallery";

interface ElegantViewProps {
    confession: Confession;
    typedMessage: string;
    isTyping: boolean;
}

// Subtle floating sparkles
const FloatingSparkles = () => {
    // Seeded pseudo-random for deterministic values
    const seededRandom = (seed: number) => {
        const x = Math.sin(seed * 12.9898) * 43758.5453;
        return x - Math.floor(x);
    };

    const sparkles = Array.from({ length: 6 }).map((_, i) => ({
        id: i,
        x: 10 + (i * 15),
        y: 20 + seededRandom(i + 1) * 60,
        delay: i * 0.5,
        size: 12 + seededRandom(i + 10) * 8,
    }));

    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {sparkles.map((sparkle) => (
                <motion.div
                    key={sparkle.id}
                    className="absolute text-gray-300/40"
                    style={{ left: `${sparkle.x}%`, top: `${sparkle.y}%`, fontSize: sparkle.size }}
                    animate={{
                        opacity: [0.2, 0.5, 0.2],
                        scale: [0.9, 1.1, 0.9],
                        rotate: [0, 180, 360],
                    }}
                    transition={{
                        duration: 4,
                        delay: sparkle.delay,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                >
                    <RiSparklingFill />
                </motion.div>
            ))}
        </div>
    );
};

export default function ElegantView({ confession, typedMessage, isTyping }: ElegantViewProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full max-w-2xl mx-4"
        >
            <FloatingSparkles />

            {/* Elegant Minimalist Card */}
            <div
                className="relative bg-white/98 backdrop-blur-sm p-10 sm:p-14 rounded-lg overflow-hidden"
                style={{
                    boxShadow: '0 8px 40px rgba(0, 0, 0, 0.08), 0 2px 8px rgba(0, 0, 0, 0.04)',
                    border: '1px solid rgba(0, 0, 0, 0.06)',
                }}
            >
                {/* Subtle corner accents */}
                <div className="absolute top-0 left-0 w-24 h-24 border-t-2 border-l-2 border-gray-200/60" />
                <div className="absolute bottom-0 right-0 w-24 h-24 border-b-2 border-r-2 border-gray-200/60" />

                {/* Top decorative icon */}
                <motion.div
                    className="absolute top-6 left-1/2 -translate-x-1/2"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    <FaFeather className="text-gray-300 text-xl" />
                </motion.div>

                {/* Recipient Name */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-center mb-8 mt-6"
                >
                    <p className="text-xs uppercase tracking-[0.3em] text-gray-400 mb-3 font-light">A message for</p>
                    <h2 className="text-3xl sm:text-4xl font-serif text-gray-800 tracking-wide">
                        {confession.recipientName}
                    </h2>
                </motion.div>

                {/* Elegant divider */}
                <div className="flex items-center justify-center gap-4 mb-8">
                    <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent flex-1 max-w-[100px]" />
                    <motion.div
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    >
                        <BsStars className="text-gray-400 text-sm" />
                    </motion.div>
                    <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent flex-1 max-w-[100px]" />
                </div>

                {/* Quote with elegant styling */}
                {confession.quote && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="text-center mb-8 pb-8 border-b border-gray-100"
                    >
                        <div className="flex items-start justify-center gap-2">
                            <FaQuoteLeft className="text-gray-300 text-xs mt-1" />
                            <p className="text-gray-500 italic text-sm font-light max-w-md">{confession.quote}</p>
                            <FaQuoteRight className="text-gray-300 text-xs mt-1" />
                        </div>
                    </motion.div>
                )}

                {/* Message */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="min-h-[180px] sm:min-h-[220px] flex items-center justify-center py-4"
                >
                    <p className="text-xl sm:text-2xl text-gray-700 leading-relaxed text-center font-serif tracking-wide">
                        {isTyping ? typedMessage : confession.message}
                        {isTyping && (
                            <motion.span
                                className="inline-block w-0.5 h-6 bg-gray-600 ml-1 align-middle"
                                animate={{ opacity: [1, 0] }}
                                transition={{ duration: 0.7, repeat: Infinity }}
                            />
                        )}
                    </p>
                </motion.div>

                {/* Photo Gallery */}
                {confession.photos && confession.photos.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7 }}
                        className="mt-8"
                    >
                        <PhotoGallery photos={confession.photos} theme="elegant" />
                    </motion.div>
                )}

                {/* Sender */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="text-center mt-10 pt-8 border-t border-gray-100"
                >
                    <div className="flex items-center justify-center gap-3 text-gray-400">
                        <div className="h-px w-8 bg-gray-300" />
                        <motion.div
                            animate={{ scale: [1, 1.1, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        >
                            <FaHeart className="text-gray-400 text-sm" />
                        </motion.div>
                        <span className="text-sm tracking-widest uppercase font-light">{confession.senderInitials}</span>
                        <motion.div
                            animate={{ scale: [1.1, 1, 1.1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        >
                            <FaHeart className="text-gray-400 text-sm" />
                        </motion.div>
                        <div className="h-px w-8 bg-gray-300" />
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}
