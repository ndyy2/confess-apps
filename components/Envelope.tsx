"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

interface EnvelopeProps {
    onOpen: () => void;
    onAnimationStart?: () => void;
}

// Sparkle burst component
const SparkleBurst = ({ isActive }: { isActive: boolean }) => {
    if (!isActive) return null;

    const sparkles = Array.from({ length: 12 }).map((_, i) => ({
        id: i,
        angle: (i * 30) * (Math.PI / 180),
        delay: i * 0.05,
        emoji: ["✨", "⭐", "💖", "🌟", "💕", "🎀"][i % 6]
    }));

    return (
        <div className="absolute inset-0 pointer-events-none z-50">
            {sparkles.map((sparkle) => (
                <motion.div
                    key={sparkle.id}
                    className="absolute left-1/2 top-1/2 text-xl"
                    initial={{
                        x: 0,
                        y: 0,
                        scale: 0,
                        opacity: 1
                    }}
                    animate={{
                        x: Math.cos(sparkle.angle) * 100,
                        y: Math.sin(sparkle.angle) * 100,
                        scale: [0, 1.5, 0],
                        opacity: [0, 1, 0]
                    }}
                    transition={{
                        duration: 0.8,
                        delay: sparkle.delay,
                        ease: "easeOut"
                    }}
                >
                    {sparkle.emoji}
                </motion.div>
            ))}
        </div>
    );
};

export default function Envelope({ onOpen, onAnimationStart }: EnvelopeProps) {
    const [isOpened, setIsOpened] = useState(false);
    const [isShaking, setIsShaking] = useState(false);
    const [showSparkles, setShowSparkles] = useState(false);

    const handleOpen = () => {
        if (isOpened) return;

        // Shake before opening
        setIsShaking(true);
        setTimeout(() => {
            setIsShaking(false);
            setIsOpened(true);
            setShowSparkles(true);

            // Play music when animation starts
            onAnimationStart?.();

            // Delay calling parent onOpen to let the animation play smoothly
            setTimeout(onOpen, 2100);
        }, 400);
    };

    return (
        <div className="relative flex items-center justify-center" style={{ perspective: "1200px" }}>
            {/* Multi-layer glow effect behind envelope */}
            <motion.div
                className="absolute inset-0 rounded-3xl"
                style={{
                    background: "radial-gradient(ellipse at center, rgba(244, 114, 182, 0.4) 0%, rgba(251, 113, 133, 0.2) 40%, transparent 70%)",
                    filter: "blur(30px)",
                    transform: "scale(1.3)"
                }}
                animate={{
                    opacity: [0.4, 0.6, 0.4],
                    scale: [1.3, 1.4, 1.3]
                }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
                className="absolute inset-0 rounded-3xl"
                style={{
                    background: "radial-gradient(ellipse at center, rgba(255, 182, 193, 0.5) 0%, transparent 60%)",
                    filter: "blur(20px)"
                }}
                animate={{
                    opacity: [0.3, 0.5, 0.3],
                    scale: [1, 1.1, 1]
                }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            />

            <SparkleBurst isActive={showSparkles} />

            <motion.div
                className="relative w-80 h-52 cursor-pointer"
                style={{
                    transformStyle: "preserve-3d",
                    background: "linear-gradient(145deg, #fda4af, #f9a8d4)",
                    borderRadius: "12px",
                    boxShadow: `
                        0 25px 50px -12px rgba(244, 114, 182, 0.35),
                        0 10px 25px -5px rgba(0, 0, 0, 0.1),
                        inset 0 1px 0 rgba(255, 255, 255, 0.3)
                    `
                }}
                whileHover={!isOpened ? {
                    scale: 1.05,
                    rotateY: 5,
                    rotateX: -3,
                    boxShadow: `
                        0 30px 60px -15px rgba(244, 114, 182, 0.45),
                        0 15px 35px -5px rgba(0, 0, 0, 0.15),
                        inset 0 1px 0 rgba(255, 255, 255, 0.4)
                    `
                } : {}}
                onClick={handleOpen}
                initial={{ y: 0 }}
                animate={
                    isShaking
                        ? { rotate: [-2, 2, -2, 2, 0], x: [-3, 3, -3, 3, 0] }
                        : !isOpened
                            ? { y: [0, -10, 0] }
                            : { y: 0 }
                }
                transition={
                    isShaking
                        ? { duration: 0.4 }
                        : { duration: 2, repeat: Infinity, ease: "easeInOut" }
                }
            >
                {/* Envelope Back (Flap interior color) */}
                <div className="absolute inset-0 rounded-b-xl" style={{
                    background: "linear-gradient(145deg, #fda4af, #f9a8d4, #fbcfe8)",
                    boxShadow: "inset 0 -2px 10px rgba(0,0,0,0.05)"
                }} />

                {/* Letter Inside */}
                <motion.div
                    className="absolute left-4 right-4 top-6 bottom-4 rounded-lg p-4 flex flex-col items-center justify-start z-10 overflow-hidden"
                    style={{
                        background: "linear-gradient(180deg, #ffffff 0%, #fff9fb 100%)",
                        boxShadow: `
                            0 4px 20px rgba(0, 0, 0, 0.08),
                            inset 0 0 60px rgba(255, 182, 193, 0.08)
                        `
                    }}
                    initial={{ y: 0, opacity: 1, scale: 1 }}
                    animate={isOpened ? {
                        y: -140,
                        opacity: 1,
                        scale: 1.08,
                        rotateZ: [0, -2, 2, 0]
                    } : {
                        y: 0,
                        opacity: 1,
                        scale: 1
                    }}
                    transition={{
                        y: { delay: 0.6, duration: 1.4, ease: [0.34, 1.56, 0.64, 1] },
                        scale: { delay: 0.6, type: "spring", stiffness: 120, damping: 12 },
                        opacity: { delay: 0.6, duration: 1.4 },
                        rotateZ: { duration: 0.8, delay: 0.7 }
                    }}
                >
                    {/* Paper texture overlay */}
                    <div
                        className="absolute inset-0 opacity-30 pointer-events-none"
                        style={{
                            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                            mixBlendMode: "overlay"
                        }}
                    />

                    {/* Shimmer effect on letter */}
                    <motion.div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                            background: "linear-gradient(105deg, transparent 30%, rgba(255, 255, 255, 0.8) 50%, transparent 70%)"
                        }}
                        animate={{ x: ["-150%", "150%"] }}
                        transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 4 }}
                    />

                    <div className="w-full h-2 bg-gradient-to-r from-rose-100 via-rose-200 to-rose-100 rounded mb-2" />
                    <div className="w-3/4 h-2 bg-gradient-to-r from-rose-100 via-rose-200 to-rose-100 rounded mb-2" />
                    <div className="w-1/2 h-2 bg-gradient-to-r from-rose-100 via-rose-200 to-rose-100 rounded mb-3" />
                    <motion.div
                        className="mt-4 text-3xl drop-shadow-sm"
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                    >
                        💌
                    </motion.div>
                </motion.div>

                {/* Envelope Front (Left, Right, Bottom) */}
                <div className="absolute inset-0 z-20 pointer-events-none">
                    {/* Left Flap */}
                    <div className="absolute left-0 bottom-0 top-0 w-0 h-0 border-l-[160px] border-l-rose-300 border-t-[104px] border-t-transparent border-b-[104px] border-b-transparent rounded-bl-xl opacity-95" />
                    {/* Right Flap */}
                    <div className="absolute right-0 bottom-0 top-0 w-0 h-0 border-r-[160px] border-r-rose-300 border-t-[104px] border-t-transparent border-b-[104px] border-b-transparent rounded-br-xl opacity-95" />
                    {/* Bottom Flap with gradient */}
                    <div className="absolute bottom-0 left-0 right-0 h-0 border-b-[110px] border-b-rose-400 border-l-[160px] border-l-transparent border-r-[160px] border-r-transparent rounded-b-xl shadow-sm" />
                </div>

                {/* Top Flap (The one that opens) */}
                <motion.div
                    className="absolute top-0 left-0 right-0 z-30 origin-top"
                    initial={{ rotateX: 0 }}
                    animate={isOpened ? { rotateX: 180 } : { rotateX: 0 }}
                    transition={{
                        duration: 0.8,
                        ease: [0.43, 0.13, 0.23, 0.96],
                        delay: 0.1
                    }}
                    style={{
                        transformStyle: "preserve-3d",
                        perspective: "1000px"
                    }}
                >
                    {/* The triangular flap shape */}
                    <div className="w-0 h-0 border-t-[110px] border-t-rose-500 border-x-[160px] border-x-transparent filter drop-shadow-lg"
                        style={{
                            backfaceVisibility: "hidden"
                        }}
                    />

                    {/* Heart Seal */}
                    <motion.div
                        className="absolute top-12 left-1/2 -translate-x-1/2 z-40"
                        animate={!isOpened ? {
                            scale: [1, 1.15, 1],
                            filter: ["brightness(1)", "brightness(1.2)", "brightness(1)"]
                        } : { opacity: 0 }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                    >
                        <div className="relative">
                            {/* Glow behind seal */}
                            <div className="absolute inset-0 bg-rose-400 rounded-full blur-md scale-150 opacity-50" />
                            <div className="relative w-10 h-10 bg-gradient-to-br from-rose-400 to-rose-600 rounded-full flex items-center justify-center shadow-lg border-2 border-rose-300">
                                <span className="text-white text-lg">💕</span>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>

                {/* Subtle glow when opened */}
                <AnimatePresence>
                    {isOpened && (
                        <motion.div
                            className="absolute inset-0 bg-gradient-to-t from-rose-200/50 to-transparent rounded-xl pointer-events-none z-5"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: [0, 1, 0] }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 1.5, delay: 0.5 }}
                        />
                    )}
                </AnimatePresence>

                {/* Decorative ribbons */}
                <motion.div
                    className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-2xl z-25"
                    animate={{ rotate: [-5, 5, -5], y: [0, 2, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                >
                    🎀
                </motion.div>

            </motion.div>
        </div>
    );
}

