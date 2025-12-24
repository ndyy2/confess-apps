"use client";

import { motion } from "framer-motion";
import { FaHeart } from "react-icons/fa";
import { HiSparkles } from "react-icons/hi";
import { BsLightningChargeFill } from "react-icons/bs";
import { RiSpaceShipFill } from "react-icons/ri";
import { IoMdPlanet } from "react-icons/io";
import type { Confession } from "@/types/confession";
import PhotoGallery from "@/components/PhotoGallery";

interface FuturisticViewProps {
    confession: Confession;
    typedMessage: string;
    isTyping: boolean;
}

// Enhanced orbiting particles with varied colors
const OrbitingParticles = () => {
    const seededRandom = (seed: number) => {
        const x = Math.sin(seed * 12.9898) * 43758.5453;
        return x - Math.floor(x);
    };

    const particles = Array.from({ length: 10 }).map((_, i) => ({
        id: i,
        angle: (i * 36) * (Math.PI / 180),
        delay: i * 0.12,
        size: 5 + seededRandom(i + 50) * 5,
        color: ['#00bfff', '#9370db', '#ff00ff', '#00ff88', '#ffaa00'][i % 5],
        radius: 160 + seededRandom(i + 60) * 40,
    }));

    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {particles.map((particle) => (
                <motion.div
                    key={particle.id}
                    className="absolute left-1/2 top-1/2"
                    animate={{
                        x: [
                            Math.cos(particle.angle) * particle.radius,
                            Math.cos(particle.angle + Math.PI) * particle.radius,
                            Math.cos(particle.angle) * particle.radius,
                        ],
                        y: [
                            Math.sin(particle.angle) * (particle.radius * 0.6),
                            Math.sin(particle.angle + Math.PI) * (particle.radius * 0.6),
                            Math.sin(particle.angle) * (particle.radius * 0.6),
                        ],
                    }}
                    transition={{
                        duration: 12,
                        delay: particle.delay,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                >
                    <div
                        className="rounded-full"
                        style={{
                            width: particle.size,
                            height: particle.size,
                            background: particle.color,
                            boxShadow: `0 0 12px ${particle.color}, 0 0 24px ${particle.color}50`,
                            filter: 'blur(0.5px)',
                        }}
                    />
                </motion.div>
            ))}
        </div>
    );
};

// Enhanced neon grid background
const NeonGrid = () => (
    <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-15">
        <div
            className="absolute inset-0"
            style={{
                backgroundImage: `
                    linear-gradient(rgba(0, 191, 255, 0.4) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(0, 191, 255, 0.4) 1px, transparent 1px)
                `,
                backgroundSize: '50px 50px',
                transform: 'perspective(600px) rotateX(65deg) translateY(-40%)',
                transformOrigin: 'center bottom',
            }}
        />
        {/* Horizon glow */}
        <div
            className="absolute bottom-0 left-0 right-0 h-1/3"
            style={{
                background: 'linear-gradient(to top, rgba(0, 191, 255, 0.15), transparent)',
            }}
        />
    </div>
);

// Scan line effect
const ScanLines = () => (
    <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
            background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0, 0, 0, 0.5) 2px, rgba(0, 0, 0, 0.5) 4px)',
        }}
    />
);

// Enhanced corner tech accents
const TechCorner = ({ position }: { position: 'tl' | 'tr' | 'bl' | 'br' }) => {
    const corners = {
        tl: 'top-4 left-4 border-t-2 border-l-2 border-cyan-400',
        tr: 'top-4 right-4 border-t-2 border-r-2 border-purple-400',
        bl: 'bottom-4 left-4 border-b-2 border-l-2 border-purple-400',
        br: 'bottom-4 right-4 border-b-2 border-r-2 border-cyan-400',
    };

    return (
        <motion.div
            className={`absolute w-12 h-12 ${corners[position]}`}
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2.5, repeat: Infinity }}
        />
    );
};

export default function FuturisticView({ confession, typedMessage, isTyping }: FuturisticViewProps) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 25 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 90, damping: 14 }}
            className="w-full max-w-2xl mx-4 relative"
        >
            <OrbitingParticles />
            <NeonGrid />

            {/* Premium Futuristic Card */}
            <div
                className="relative p-10 sm:p-14 rounded-2xl overflow-hidden"
                style={{
                    background: 'linear-gradient(145deg, rgba(8, 8, 28, 0.95) 0%, rgba(15, 15, 50, 0.92) 50%, rgba(20, 20, 65, 0.9) 100%)',
                    backdropFilter: 'blur(24px)',
                    boxShadow: `
                        0 0 80px rgba(0, 191, 255, 0.2),
                        0 0 160px rgba(147, 112, 219, 0.1),
                        0 30px 80px rgba(0, 0, 0, 0.5),
                        inset 0 1px 0 rgba(255, 255, 255, 0.08)
                    `,
                    border: '1px solid rgba(0, 191, 255, 0.25)',
                }}
            >
                <ScanLines />

                {/* Tech corners */}
                <TechCorner position="tl" />
                <TechCorner position="tr" />
                <TechCorner position="bl" />
                <TechCorner position="br" />

                {/* Animated border glow */}
                <motion.div
                    className="absolute inset-0 rounded-2xl pointer-events-none"
                    style={{
                        background: 'linear-gradient(90deg, #00bfff, #9370db, #ff00ff, #00bfff)',
                        backgroundSize: '400% 400%',
                        opacity: 0.12,
                        mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                        maskComposite: 'exclude',
                        padding: '2px',
                    }}
                    animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                />

                {/* Inner glow */}
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background: 'radial-gradient(ellipse at 50% 20%, rgba(0, 191, 255, 0.12) 0%, transparent 50%)',
                    }}
                />

                <div className="relative z-10">
                    {/* Top icon */}
                    <motion.div
                        className="text-center mb-5"
                        animate={{
                            y: [0, -10, 0],
                            rotate: [0, 8, -8, 0],
                        }}
                        transition={{ duration: 5, repeat: Infinity }}
                    >
                        <RiSpaceShipFill
                            className="text-5xl text-cyan-400 mx-auto"
                            style={{ filter: 'drop-shadow(0 0 15px #00bfff) drop-shadow(0 0 30px #00bfff50)' }}
                        />
                    </motion.div>

                    {/* Recipient Name */}
                    <motion.div
                        initial={{ opacity: 0, y: -25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.25 }}
                        className="text-center mb-8"
                    >
                        <p className="text-xs uppercase tracking-[0.35em] text-cyan-400/60 mb-3 flex items-center justify-center gap-3">
                            <BsLightningChargeFill style={{ filter: 'drop-shadow(0 0 4px #00bfff)' }} />
                            <span>Transmission to</span>
                            <BsLightningChargeFill style={{ filter: 'drop-shadow(0 0 4px #00bfff)' }} />
                        </p>
                        <h2
                            className="text-4xl sm:text-5xl font-bold text-gradient-cyber"
                            style={{ filter: 'drop-shadow(0 0 30px rgba(0, 191, 255, 0.4))' }}
                        >
                            {confession.recipientName}
                        </h2>
                    </motion.div>

                    {/* Decorative divider */}
                    <div className="flex items-center justify-center gap-4 my-8">
                        <div className="h-px bg-gradient-to-r from-transparent via-cyan-500/60 to-transparent flex-1 max-w-[120px]" />
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                        >
                            <IoMdPlanet className="text-purple-400 text-2xl" style={{ filter: 'drop-shadow(0 0 8px #9370db)' }} />
                        </motion.div>
                        <div className="h-px bg-gradient-to-r from-transparent via-purple-500/60 to-transparent flex-1 max-w-[120px]" />
                    </div>

                    {/* Quote */}
                    {confession.quote && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.45 }}
                            className="text-center mb-8"
                        >
                            <p className="text-cyan-300/70 italic text-sm font-mono tracking-wide">
                                <span className="text-purple-400">{"//"}</span> {confession.quote}
                            </p>
                        </motion.div>
                    )}

                    {/* Message */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.65 }}
                        className="min-h-[200px] sm:min-h-[250px] flex items-center justify-center py-6"
                    >
                        <p
                            className="text-xl sm:text-2xl text-white/95 leading-[1.9] text-center"
                            style={{ textShadow: '0 0 25px rgba(255, 255, 255, 0.25)' }}
                        >
                            {isTyping ? typedMessage : confession.message}
                            {isTyping && (
                                <motion.span
                                    className="inline-block w-1 h-7 ml-1 align-middle"
                                    style={{
                                        background: 'linear-gradient(180deg, #00bfff, #ff00ff)',
                                        boxShadow: '0 0 12px #00bfff, 0 0 24px #ff00ff',
                                    }}
                                    animate={{ opacity: [1, 0] }}
                                    transition={{ duration: 0.5, repeat: Infinity }}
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
                            className="my-8"
                        >
                            <PhotoGallery photos={confession.photos} theme="futuristic" />
                        </motion.div>
                    )}

                    {/* Sender */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.85 }}
                        className="text-center mt-10 pt-8 border-t border-cyan-500/25"
                    >
                        <div className="flex items-center justify-center gap-4 text-purple-300">
                            <motion.div
                                animate={{ scale: [1, 1.35, 1], rotate: [0, 180, 360] }}
                                transition={{ duration: 4, repeat: Infinity }}
                            >
                                <HiSparkles className="text-cyan-400 text-lg" style={{ filter: 'drop-shadow(0 0 6px #00bfff)' }} />
                            </motion.div>
                            <span className="text-sm font-mono tracking-widest">
                                SENDER: <span className="text-cyan-400" style={{ textShadow: '0 0 10px #00bfff' }}>{confession.senderInitials}</span>
                            </span>
                            <motion.div
                                animate={{ scale: [1, 1.25, 1] }}
                                transition={{ duration: 1.8, repeat: Infinity }}
                            >
                                <FaHeart className="text-pink-400" style={{ filter: 'drop-shadow(0 0 8px #ff1493)' }} />
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </motion.div>
    );
}
