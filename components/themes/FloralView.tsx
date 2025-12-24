"use client";
//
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

// Enhanced floating petals with varied sizes and colors
const FloatingPetals = () => {
    const seededRandom = (seed: number) => {
        const x = Math.sin(seed * 12.9898) * 43758.5453;
        return x - Math.floor(x);
    };

    const petals = Array.from({ length: 18 }).map((_, i) => ({
        id: i,
        emoji: ["🌸", "🌺", "🌼", "🌻", "💮", "🌷", "🏵️", "💐"][i % 8],
        x: seededRandom(i + 1) * 100,
        delay: i * 0.35,
        duration: 12 + seededRandom(i + 10) * 8,
        size: 14 + seededRandom(i + 20) * 18,
        wobbleX: (seededRandom(i + 30) - 0.5) * 80,
        opacity: 0.35 + seededRandom(i + 40) * 0.3,
    }));

    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {petals.map((petal) => (
                <motion.div
                    key={petal.id}
                    className="absolute"
                    style={{
                        left: `${petal.x}%`,
                        fontSize: petal.size,
                        opacity: petal.opacity,
                        filter: 'drop-shadow(0 2px 4px rgba(244, 114, 182, 0.2))'
                    }}
                    initial={{ top: "-10%", rotate: 0, x: 0 }}
                    animate={{
                        top: "115%",
                        rotate: [0, 180, 360],
                        x: [0, petal.wobbleX, -petal.wobbleX, 0],
                    }}
                    transition={{
                        top: { duration: petal.duration, delay: petal.delay, repeat: Infinity, ease: "linear" },
                        rotate: { duration: petal.duration * 0.75, delay: petal.delay, repeat: Infinity, ease: "linear" },
                        x: { duration: petal.duration * 0.4, delay: petal.delay, repeat: Infinity, ease: "easeInOut" },
                    }}
                >
                    {petal.emoji}
                </motion.div>
            ))}
        </div>
    );
};

// Enhanced decorative corner flowers
const FlowerCorner = ({ position }: { position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' }) => {
    const positionClasses = {
        'top-left': 'top-3 left-3',
        'top-right': 'top-3 right-3',
        'bottom-left': 'bottom-3 left-3',
        'bottom-right': 'bottom-3 right-3',
    };

    const icons = [GiRose, GiSunflower, PiFlowerLotusFill, GiFlowerPot];
    const Icon = icons[Object.keys(positionClasses).indexOf(position) % icons.length];

    return (
        <motion.div
            className={`absolute ${positionClasses[position]} text-3xl text-pink-400/50`}
            animate={{
                rotate: [0, 8, -8, 0],
                scale: [1, 1.1, 1],
            }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            style={{ filter: 'drop-shadow(0 2px 4px rgba(244, 114, 182, 0.25))' }}
        >
            <Icon />
        </motion.div>
    );
};

export default function FloralView({ confession, typedMessage, isTyping }: FloralViewProps) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 25 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 70, damping: 18 }}
            className="w-full max-w-2xl mx-4 relative"
        >
            <FloatingPetals />

            {/* Premium Floral Card */}
            <div
                className="relative p-10 sm:p-14 rounded-[2.5rem] overflow-hidden"
                style={{
                    background: 'linear-gradient(140deg, #fffbfc 0%, #ffeff5 25%, #fce7f3 55%, #fff5f8 100%)',
                    boxShadow: `
                        0 30px 80px rgba(244, 114, 182, 0.2),
                        0 12px 35px rgba(0, 0, 0, 0.06),
                        inset 0 1px 0 rgba(255, 255, 255, 1),
                        inset 0 -2px 0 rgba(255, 182, 193, 0.2)
                    `,
                    border: '2px solid rgba(255, 182, 193, 0.35)',
                }}
            >
                {/* Vignette effect */}
                <div
                    className="absolute inset-0 pointer-events-none rounded-[2.5rem]"
                    style={{
                        background: 'radial-gradient(ellipse at center, transparent 50%, rgba(255, 182, 193, 0.15) 100%)',
                    }}
                />

                {/* Decorative flower corners */}
                <FlowerCorner position="top-left" />
                <FlowerCorner position="top-right" />
                <FlowerCorner position="bottom-left" />
                <FlowerCorner position="bottom-right" />

                {/* Glowing orb background */}
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background: 'radial-gradient(circle at 50% 25%, rgba(255, 182, 193, 0.35) 0%, transparent 55%)',
                    }}
                />

                {/* Sparkle decorations */}
                <motion.div
                    className="absolute top-10 left-1/4 text-yellow-400/60"
                    animate={{ scale: [0.8, 1.3, 0.8], opacity: [0.4, 0.9, 0.4], rotate: [0, 180, 360] }}
                    transition={{ duration: 2.5, repeat: Infinity }}
                >
                    <PiSparkle size={22} />
                </motion.div>
                <motion.div
                    className="absolute top-14 right-1/4 text-yellow-400/60"
                    animate={{ scale: [1.2, 0.8, 1.2], opacity: [0.9, 0.4, 0.9], rotate: [360, 180, 0] }}
                    transition={{ duration: 2.5, repeat: Infinity, delay: 1.2 }}
                >
                    <PiSparkle size={18} />
                </motion.div>

                <div className="relative z-10">
                    {/* Recipient Name with flower decoration */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.25 }}
                        className="text-center mb-8"
                    >
                        <motion.div
                            className="inline-flex items-center gap-3 mb-4"
                            animate={{ rotate: [0, 3, -3, 0] }}
                            transition={{ duration: 5, repeat: Infinity }}
                        >
                            <FaLeaf className="text-green-400/70 text-xl" style={{ filter: 'drop-shadow(0 1px 2px rgba(34, 197, 94, 0.3))' }} />
                            <span className="text-5xl" style={{ filter: 'drop-shadow(0 2px 4px rgba(244, 114, 182, 0.3))' }}>💐</span>
                            <FaLeaf className="text-green-400/70 text-xl transform scale-x-[-1]" style={{ filter: 'drop-shadow(0 1px 2px rgba(34, 197, 94, 0.3))' }} />
                        </motion.div>
                        <h2 className="text-4xl sm:text-5xl font-cursive font-bold text-gradient-floral">
                            For {confession.recipientName}
                        </h2>
                    </motion.div>

                    {/* Decorative divider */}
                    <div className="flex items-center justify-center gap-4 mb-8">
                        <div className="h-px bg-gradient-to-r from-transparent via-pink-300 to-transparent flex-1 max-w-[100px]" />
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                        >
                            <PiFlowerLotusFill className="text-pink-400 text-2xl" style={{ filter: 'drop-shadow(0 1px 3px rgba(236, 72, 153, 0.4))' }} />
                        </motion.div>
                        <div className="h-px bg-gradient-to-r from-transparent via-pink-300 to-transparent flex-1 max-w-[100px]" />
                    </div>

                    {/* Quote */}
                    {confession.quote && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.45 }}
                            className="text-center mb-8"
                        >
                            <p className="text-pink-500/75 italic text-sm font-medium tracking-wide">&quot;{confession.quote}&quot;</p>
                        </motion.div>
                    )}

                    {/* Message */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.65 }}
                        className="min-h-[170px] sm:min-h-[200px] flex items-center justify-center my-8 px-4"
                    >
                        <p className="text-xl sm:text-2xl text-gray-700 leading-[1.9] text-center font-cursive">
                            {isTyping ? typedMessage : confession.message}
                            {isTyping && (
                                <motion.span
                                    className="inline-block w-0.5 h-6 bg-pink-400 ml-1 align-middle"
                                    animate={{ opacity: [1, 0] }}
                                    transition={{ duration: 0.6, repeat: Infinity }}
                                />
                            )}
                        </p>
                    </motion.div>

                    {/* Photo Gallery */}
                    {confession.photos && confession.photos.length > 0 && (
                        <motion.div
                            initial={{ opacity: 0, y: 25 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.75 }}
                            className="mt-6"
                        >
                            <PhotoGallery photos={confession.photos} theme="floral" />
                        </motion.div>
                    )}

                    {/* Sender with heart decoration */}
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.85 }}
                        className="text-center mt-10 pt-6 border-t border-pink-200/40"
                    >
                        <div className="flex items-center justify-center gap-4 text-pink-500">
                            <motion.div
                                animate={{ scale: [1, 1.25, 1] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                            >
                                <FaHeart className="text-rose-400" style={{ filter: 'drop-shadow(0 1px 3px rgba(244, 63, 94, 0.4))' }} />
                            </motion.div>
                            <span className="text-sm font-medium tracking-wide">With love, {confession.senderInitials}</span>
                            <motion.div
                                animate={{ scale: [1.25, 1, 1.25] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                            >
                                <FaHeart className="text-rose-400" style={{ filter: 'drop-shadow(0 1px 3px rgba(244, 63, 94, 0.4))' }} />
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </motion.div>
    );
}
