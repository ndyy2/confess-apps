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

// Subtle floating sparkles with enhanced glow
const FloatingSparkles = () => {
    const seededRandom = (seed: number) => {
        const x = Math.sin(seed * 12.9898) * 43758.5453;
        return x - Math.floor(x);
    };

    const sparkles = Array.from({ length: 8 }).map((_, i) => ({
        id: i,
        x: 8 + (i * 12),
        y: 15 + seededRandom(i + 1) * 70,
        delay: i * 0.4,
        size: 10 + seededRandom(i + 10) * 8,
    }));

    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {sparkles.map((sparkle) => (
                <motion.div
                    key={sparkle.id}
                    className="absolute"
                    style={{
                        left: `${sparkle.x}%`,
                        top: `${sparkle.y}%`,
                        fontSize: sparkle.size,
                        color: 'rgba(180, 180, 180, 0.4)',
                        filter: 'drop-shadow(0 0 4px rgba(200, 200, 200, 0.3))'
                    }}
                    animate={{
                        opacity: [0.2, 0.5, 0.2],
                        scale: [0.9, 1.15, 0.9],
                        rotate: [0, 180, 360],
                    }}
                    transition={{
                        duration: 5,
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
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-2xl mx-4"
        >
            <FloatingSparkles />

            {/* Premium Elegant Card */}
            <div
                className="relative p-10 sm:p-14 rounded-2xl overflow-hidden"
                style={{
                    background: 'linear-gradient(145deg, rgba(255, 255, 255, 0.98), rgba(250, 250, 252, 0.95))',
                    boxShadow: `
                        0 25px 80px rgba(0, 0, 0, 0.08),
                        0 10px 30px rgba(0, 0, 0, 0.05),
                        0 2px 8px rgba(0, 0, 0, 0.03),
                        inset 0 1px 0 rgba(255, 255, 255, 1)
                    `,
                    border: '1px solid rgba(230, 230, 235, 0.8)',
                }}
            >
                {/* Subtle corner accents */}
                <div className="absolute top-0 left-0 w-28 h-28 border-t-2 border-l-2 border-gray-200/50 rounded-tl-2xl" />
                <div className="absolute bottom-0 right-0 w-28 h-28 border-b-2 border-r-2 border-gray-200/50 rounded-br-2xl" />

                {/* Top decorative feather */}
                <motion.div
                    className="absolute top-6 left-1/2 -translate-x-1/2"
                    initial={{ opacity: 0, y: -15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                >
                    <motion.div
                        animate={{ rotate: [-3, 3, -3] }}
                        transition={{ duration: 4, repeat: Infinity }}
                    >
                        <FaFeather className="text-gray-300 text-xl" style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))' }} />
                    </motion.div>
                </motion.div>

                {/* Recipient Name */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-center mb-10 mt-8"
                >
                    <p className="text-[11px] uppercase tracking-[0.35em] text-gray-400 mb-4 font-light">
                        A message for
                    </p>
                    <h2 className="text-4xl sm:text-5xl font-serif text-gray-800 tracking-wide">
                        {confession.recipientName}
                    </h2>
                </motion.div>

                {/* Elegant divider */}
                <div className="flex items-center justify-center gap-5 mb-10">
                    <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent flex-1 max-w-[120px]" />
                    <motion.div
                        animate={{ rotate: [0, 8, -8, 0] }}
                        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    >
                        <BsStars className="text-gray-400 text-sm" />
                    </motion.div>
                    <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent flex-1 max-w-[120px]" />
                </div>

                {/* Quote with elegant styling */}
                {confession.quote && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="text-center mb-10 pb-10 border-b border-gray-100"
                    >
                        <div className="flex items-start justify-center gap-3">
                            <FaQuoteLeft className="text-gray-250 text-xs mt-1 opacity-50" />
                            <p className="text-gray-500 italic text-sm font-light max-w-md leading-relaxed tracking-wide">
                                {confession.quote}
                            </p>
                            <FaQuoteRight className="text-gray-250 text-xs mt-1 opacity-50" />
                        </div>
                    </motion.div>
                )}

                {/* Message */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                    className="min-h-[200px] sm:min-h-[240px] flex items-center justify-center py-6"
                >
                    <p className="text-xl sm:text-2xl text-gray-700 leading-[1.9] text-center font-serif tracking-wide">
                        {isTyping ? typedMessage : confession.message}
                        {isTyping && (
                            <motion.span
                                className="inline-block w-0.5 h-6 bg-gray-500 ml-1 align-middle"
                                animate={{ opacity: [1, 0] }}
                                transition={{ duration: 0.7, repeat: Infinity }}
                            />
                        )}
                    </p>
                </motion.div>

                {/* Photo Gallery */}
                {confession.photos && confession.photos.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8 }}
                        className="mt-8"
                    >
                        <PhotoGallery photos={confession.photos} theme="elegant" />
                    </motion.div>
                )}

                {/* Sender with refined styling */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.9 }}
                    className="text-center mt-12 pt-10 border-t border-gray-100"
                >
                    <div className="flex items-center justify-center gap-4 text-gray-400">
                        <div className="h-px w-10 bg-gray-300" />
                        <motion.div
                            animate={{ scale: [1, 1.15, 1] }}
                            transition={{ duration: 2.5, repeat: Infinity }}
                        >
                            <FaHeart className="text-gray-400 text-sm" />
                        </motion.div>
                        <span className="text-sm tracking-[0.3em] uppercase font-light">
                            {confession.senderInitials}
                        </span>
                        <motion.div
                            animate={{ scale: [1.15, 1, 1.15] }}
                            transition={{ duration: 2.5, repeat: Infinity }}
                        >
                            <FaHeart className="text-gray-400 text-sm" />
                        </motion.div>
                        <div className="h-px w-10 bg-gray-300" />
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}
