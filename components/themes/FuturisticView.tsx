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

// Enhanced orbiting particles
const OrbitingParticles = () => {
    // Seeded pseudo-random for deterministic values
    const seededRandom = (seed: number) => {
        const x = Math.sin(seed * 12.9898) * 43758.5453;
        return x - Math.floor(x);
    };

    const particles = Array.from({ length: 8 }).map((_, i) => ({
        id: i,
        angle: (i * 45) * (Math.PI / 180),
        delay: i * 0.15,
        size: 6 + seededRandom(i + 50) * 4,
        color: ['#00bfff', '#9370db', '#ff00ff', '#00ff88'][i % 4],
    }));

    return (
        <div className="absolute inset-0 pointer-events-none">
            {particles.map((particle) => (
                <motion.div
                    key={particle.id}
                    className="absolute left-1/2 top-1/2"
                    animate={{
                        x: [
                            Math.cos(particle.angle) * 180,
                            Math.cos(particle.angle + Math.PI) * 180,
                            Math.cos(particle.angle) * 180,
                        ],
                        y: [
                            Math.sin(particle.angle) * 120,
                            Math.sin(particle.angle + Math.PI) * 120,
                            Math.sin(particle.angle) * 120,
                        ],
                    }}
                    transition={{
                        duration: 10,
                        delay: particle.delay,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                >
                    <div
                        className="rounded-full blur-[1px]"
                        style={{
                            width: particle.size,
                            height: particle.size,
                            background: particle.color,
                            boxShadow: `0 0 10px ${particle.color}, 0 0 20px ${particle.color}`,
                        }}
                    />
                </motion.div>
            ))}
        </div>
    );
};

// Neon grid background
const NeonGrid = () => (
    <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
        <div
            className="absolute inset-0"
            style={{
                backgroundImage: `
          linear-gradient(rgba(0, 191, 255, 0.3) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0, 191, 255, 0.3) 1px, transparent 1px)
        `,
                backgroundSize: '40px 40px',
                transform: 'perspective(500px) rotateX(60deg) translateY(-50%)',
                transformOrigin: 'center bottom',
            }}
        />
    </div>
);

// Corner tech accents
const TechCorner = ({ position }: { position: 'tl' | 'tr' | 'bl' | 'br' }) => {
    const corners = {
        tl: 'top-3 left-3 border-t-2 border-l-2 border-cyan-400',
        tr: 'top-3 right-3 border-t-2 border-r-2 border-purple-400',
        bl: 'bottom-3 left-3 border-b-2 border-l-2 border-purple-400',
        br: 'bottom-3 right-3 border-b-2 border-r-2 border-cyan-400',
    };

    return (
        <motion.div
            className={`absolute w-10 h-10 ${corners[position]}`}
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
        />
    );
};

export default function FuturisticView({ confession, typedMessage, isTyping }: FuturisticViewProps) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 15 }}
            className="w-full max-w-2xl mx-4 relative"
        >
            <OrbitingParticles />
            <NeonGrid />

            {/* Futuristic Glassmorphism Card */}
            <div
                className="relative p-8 sm:p-12 rounded-2xl overflow-hidden holographic-shimmer"
                style={{
                    background: 'linear-gradient(135deg, rgba(10, 10, 30, 0.9) 0%, rgba(20, 20, 60, 0.85) 100%)',
                    backdropFilter: 'blur(20px)',
                    boxShadow: `
            0 0 60px rgba(0, 191, 255, 0.25),
            0 0 120px rgba(147, 112, 219, 0.15),
            0 20px 60px rgba(0, 0, 0, 0.4),
            inset 0 1px 0 rgba(255, 255, 255, 0.1)
          `,
                    border: '1px solid rgba(0, 191, 255, 0.3)',
                }}
            >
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
                        backgroundSize: '300% 300%',
                        opacity: 0.15,
                        mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                        maskComposite: 'exclude',
                        padding: '2px',
                    }}
                    animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                />

                <div className="relative z-10">
                    {/* Top icon */}
                    <motion.div
                        className="text-center mb-4"
                        animate={{
                            y: [0, -8, 0],
                            rotate: [0, 10, -10, 0],
                        }}
                        transition={{ duration: 4, repeat: Infinity }}
                    >
                        <RiSpaceShipFill className="text-4xl text-cyan-400 mx-auto" style={{ filter: 'drop-shadow(0 0 10px #00bfff)' }} />
                    </motion.div>

                    {/* Recipient Name */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-center mb-6"
                    >
                        <p className="text-xs uppercase tracking-[0.3em] text-cyan-400/70 mb-2 flex items-center justify-center gap-2">
                            <BsLightningChargeFill />
                            <span>Transmission to</span>
                            <BsLightningChargeFill />
                        </p>
                        <h2
                            className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
                            style={{ textShadow: '0 0 40px rgba(0, 191, 255, 0.5)' }}
                        >
                            {confession.recipientName}
                        </h2>
                    </motion.div>

                    {/* Decorative divider */}
                    <div className="flex items-center justify-center gap-3 my-6">
                        <div className="h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent flex-1 max-w-[100px]" />
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                        >
                            <IoMdPlanet className="text-purple-400 text-xl" />
                        </motion.div>
                        <div className="h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent flex-1 max-w-[100px]" />
                    </div>

                    {/* Quote */}
                    {confession.quote && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4 }}
                            className="text-center mb-6"
                        >
                            <p className="text-cyan-300/80 italic text-sm font-mono">{/* Futuristic quote prefix */}{"//"} {confession.quote}</p>
                        </motion.div>
                    )}

                    {/* Message */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                        className="min-h-[180px] sm:min-h-[220px] flex items-center justify-center py-4"
                    >
                        <p
                            className="text-xl sm:text-2xl text-white/95 leading-relaxed text-center"
                            style={{ textShadow: '0 0 20px rgba(255, 255, 255, 0.3)' }}
                        >
                            {isTyping ? typedMessage : confession.message}
                            {isTyping && (
                                <motion.span
                                    className="inline-block w-1 h-6 ml-1 align-middle"
                                    style={{
                                        background: 'linear-gradient(180deg, #00bfff, #ff00ff)',
                                        boxShadow: '0 0 10px #00bfff, 0 0 20px #ff00ff',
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
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.7 }}
                            className="my-6"
                        >
                            <PhotoGallery photos={confession.photos} theme="futuristic" />
                        </motion.div>
                    )}

                    {/* Sender */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                        className="text-center mt-8 pt-6 border-t border-cyan-500/30"
                    >
                        <div className="flex items-center justify-center gap-3 text-purple-300">
                            <motion.div
                                animate={{ scale: [1, 1.3, 1], rotate: [0, 180, 360] }}
                                transition={{ duration: 3, repeat: Infinity }}
                            >
                                <HiSparkles className="text-cyan-400" />
                            </motion.div>
                            <span className="text-sm font-mono tracking-wider">
                                SENDER: <span className="text-cyan-400">{confession.senderInitials}</span>
                            </span>
                            <motion.div
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                            >
                                <FaHeart className="text-pink-400" style={{ filter: 'drop-shadow(0 0 5px #ff1493)' }} />
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </motion.div>
    );
}
