"use client";

import { motion } from "framer-motion";
import { FaHeart, FaLeaf } from "react-icons/fa";
import { GiFlowerPot, GiRose, GiSunflower } from "react-icons/gi";
import { PiFlowerLotusFill, PiSparkle } from "react-icons/pi";
import type { Confession } from "@/types/confession";
import PhotoGallery from "@/components/PhotoGallery";

interface FloralViewProps {
    confession: Confession;
    typedMessage: string;
    isTyping: boolean;
}

// Enhanced floating petals with better physics
const FloatingPetals = () => {
    // Seeded pseudo-random for deterministic values
    const seededRandom = (seed: number) => {
        const x = Math.sin(seed * 12.9898) * 43758.5453;
        return x - Math.floor(x);
    };

    const petals = Array.from({ length: 15 }).map((_, i) => ({
        id: i,
        emoji: ["🌸", "🌺", "🌼", "🌻", "💮", "🌷"][i % 6],
        x: seededRandom(i + 1) * 100,
        delay: i * 0.4,
        duration: 10 + seededRandom(i + 10) * 6,
        size: 16 + seededRandom(i + 20) * 16,
        wobbleX: (seededRandom(i + 30) - 0.5) * 60,
    }));

    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {petals.map((petal) => (
                <motion.div
                    key={petal.id}
                    className="absolute opacity-50"
                    style={{
                        left: `${petal.x}%`,
                        fontSize: petal.size,
                    }}
                    initial={{ top: "-10%", rotate: 0, x: 0 }}
                    animate={{
                        top: "110%",
                        rotate: [0, 180, 360],
                        x: [0, petal.wobbleX, -petal.wobbleX, 0],
                    }}
                    transition={{
                        top: { duration: petal.duration, delay: petal.delay, repeat: Infinity, ease: "linear" },
                        rotate: { duration: petal.duration * 0.8, delay: petal.delay, repeat: Infinity, ease: "linear" },
                        x: { duration: petal.duration * 0.5, delay: petal.delay, repeat: Infinity, ease: "easeInOut" },
                    }}
                >
                    {petal.emoji}
                </motion.div>
            ))}
        </div>
    );
};

// Decorative corner flowers
const FlowerCorner = ({ position }: { position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' }) => {
    const positionClasses = {
        'top-left': 'top-2 left-2',
        'top-right': 'top-2 right-2',
        'bottom-left': 'bottom-2 left-2',
        'bottom-right': 'bottom-2 right-2',
    };

    const icons = [GiRose, GiSunflower, PiFlowerLotusFill, GiFlowerPot];
    const Icon = icons[Object.keys(positionClasses).indexOf(position) % icons.length];

    return (
        <motion.div
            className={`absolute ${positionClasses[position]} text-3xl text-pink-400/60`}
            animate={{
                rotate: [0, 5, -5, 0],
                scale: [1, 1.1, 1],
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
            <Icon />
        </motion.div>
    );
};

export default function FloralView({ confession, typedMessage, isTyping }: FloralViewProps) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 80, damping: 20 }}
            className="w-full max-w-2xl mx-4 relative"
        >
            <FloatingPetals />

            {/* Enhanced Floral Card */}
            <div
                className="relative p-8 sm:p-12 rounded-[2rem] overflow-hidden"
                style={{
                    background: 'linear-gradient(135deg, #fff9fb 0%, #ffe4f0 30%, #fce7f3 60%, #fff9fb 100%)',
                    boxShadow: `
            0 20px 60px rgba(255, 182, 193, 0.35),
            0 8px 25px rgba(0, 0, 0, 0.08),
            inset 0 1px 0 rgba(255, 255, 255, 0.9)
          `,
                    border: '2px solid rgba(255, 182, 193, 0.4)',
                }}
            >
                {/* Decorative flower corners */}
                <FlowerCorner position="top-left" />
                <FlowerCorner position="top-right" />
                <FlowerCorner position="bottom-left" />
                <FlowerCorner position="bottom-right" />

                {/* Glowing orb background */}
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background: 'radial-gradient(circle at 50% 30%, rgba(255, 182, 193, 0.3) 0%, transparent 60%)',
                    }}
                />

                {/* Sparkle decorations */}
                <motion.div
                    className="absolute top-8 left-1/4 text-yellow-400/70"
                    animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                >
                    <PiSparkle size={20} />
                </motion.div>
                <motion.div
                    className="absolute top-12 right-1/4 text-yellow-400/70"
                    animate={{ scale: [1.2, 0.8, 1.2], opacity: [1, 0.5, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                >
                    <PiSparkle size={16} />
                </motion.div>

                <div className="relative z-10">
                    {/* Recipient Name with flower decoration */}
                    <motion.div
                        initial={{ opacity: 0, y: -15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-center mb-6"
                    >
                        <motion.div
                            className="inline-flex items-center gap-2 mb-3"
                            animate={{ rotate: [0, 3, -3, 0] }}
                            transition={{ duration: 4, repeat: Infinity }}
                        >
                            <FaLeaf className="text-green-400 text-lg" />
                            <span className="text-4xl">💐</span>
                            <FaLeaf className="text-green-400 text-lg transform scale-x-[-1]" />
                        </motion.div>
                        <h2 className="text-3xl sm:text-4xl font-cursive font-bold bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 bg-clip-text text-transparent">
                            For {confession.recipientName}
                        </h2>
                    </motion.div>

                    {/* Decorative divider */}
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <div className="h-px bg-gradient-to-r from-transparent via-pink-300 to-transparent flex-1 max-w-[80px]" />
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        >
                            <PiFlowerLotusFill className="text-pink-400 text-xl" />
                        </motion.div>
                        <div className="h-px bg-gradient-to-r from-transparent via-pink-300 to-transparent flex-1 max-w-[80px]" />
                    </div>

                    {/* Quote */}
                    {confession.quote && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4 }}
                            className="text-center mb-6"
                        >
                            <p className="text-pink-500/80 italic text-sm font-medium">&quot;{confession.quote}&quot;</p>
                        </motion.div>
                    )}

                    {/* Message */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                        className="min-h-[150px] sm:min-h-[180px] flex items-center justify-center my-6 px-4"
                    >
                        <p className="text-xl sm:text-2xl text-gray-700 leading-relaxed text-center font-cursive">
                            {isTyping ? typedMessage : confession.message}
                            {isTyping && (
                                <motion.span
                                    className="inline-block w-0.5 h-5 bg-pink-400 ml-1 align-middle"
                                    animate={{ opacity: [1, 0] }}
                                    transition={{ duration: 0.6, repeat: Infinity }}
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
                            className="mt-6"
                        >
                            <PhotoGallery photos={confession.photos} theme="floral" />
                        </motion.div>
                    )}

                    {/* Sender with heart decoration */}
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8 }}
                        className="text-center mt-6 pt-4 border-t border-pink-200/50"
                    >
                        <div className="flex items-center justify-center gap-3 text-pink-500">
                            <motion.div
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                            >
                                <FaHeart className="text-rose-400" />
                            </motion.div>
                            <span className="text-sm font-medium">With love, {confession.senderInitials}</span>
                            <motion.div
                                animate={{ scale: [1.2, 1, 1.2] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                            >
                                <FaHeart className="text-rose-400" />
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </motion.div>
    );
}
