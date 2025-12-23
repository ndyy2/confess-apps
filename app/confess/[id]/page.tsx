"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Heart, Sparkles, Star, Volume2, VolumeX, MessageCircle, Send } from "lucide-react";
import Envelope from "@/components/Envelope";
import TeaserScreen from "@/components/TeaserScreen";
import ShootingStars from "@/components/ShootingStars";
import RainbowOrbs from "@/components/RainbowOrbs";
import LoveParticles from "@/components/LoveParticles";
import { getConfession, markAsViewed } from "@/lib/storage";
import type { Confession } from "@/types/confession";

// Floating hearts background
const FloatingHearts = () => {
    const hearts = useMemo(() =>
        Array.from({ length: 12 }).map((_, i) => ({
            id: i,
            x: Math.random() * 100,
            scale: Math.random() * 0.4 + 0.2,
            duration: Math.random() * 15 + 20,
            delay: Math.random() * 10,
            emoji: ["❤️", "💖", "💕", "🌸", "🤍"][i % 5],
            wobble: Math.random() * 20 - 10
        })), []);

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
            {hearts.map((heart) => (
                <motion.div
                    key={heart.id}
                    className="absolute text-2xl opacity-30 will-change-transform"
                    style={{ left: `${heart.x}%`, scale: heart.scale }}
                    initial={{ top: "110%", rotate: 0 }}
                    animate={{
                        top: "-10%",
                        rotate: [heart.wobble, -heart.wobble, heart.wobble]
                    }}
                    transition={{
                        top: {
                            duration: heart.duration,
                            repeat: Infinity,
                            delay: heart.delay,
                            ease: "linear"
                        },
                        rotate: {
                            duration: 5,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }
                    }}
                >
                    {heart.emoji}
                </motion.div>
            ))}
        </div>
    );
};

// Floating stars decoration
const FloatingStars = () => {
    const stars = useMemo(() =>
        Array.from({ length: 6 }).map((_, i) => ({
            id: i,
            x: Math.random() * 90 + 5,
            y: Math.random() * 90 + 5,
            delay: i * 0.8,
            size: ["text-xs", "text-sm", "text-base"][i % 3]
        })), []);

    return (
        <div className="fixed inset-0 pointer-events-none z-0">
            {stars.map((star) => (
                <motion.div
                    key={star.id}
                    className={`absolute ${star.size} opacity-40`}
                    style={{ left: `${star.x}%`, top: `${star.y}%` }}
                    animate={{
                        opacity: [0.2, 0.6, 0.2],
                        scale: [0.9, 1.1, 0.9],
                    }}
                    transition={{
                        duration: 4,
                        delay: star.delay,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                >
                    ⭐
                </motion.div>
            ))}
        </div>
    );
};

type Step = "loading" | "teaser" | "envelope" | "message" | "success" | "declined" | "not-found";

export default function ConfessionPage() {
    const params = useParams();
    const router = useRouter();
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [confession, setConfession] = useState<Confession | null>(null);
    const [step, setStep] = useState<Step>("loading");
    const [typedMessage, setTypedMessage] = useState("");
    const [showParticles, setShowParticles] = useState(false);
    const [isMuted, setIsMuted] = useState(false);
    const [musicPlaying, setMusicPlaying] = useState(false);

    // Load confession data
    useEffect(() => {
        if (params.id) {
            const data = getConfession(params.id as string);
            if (data) {
                setConfession(data);
                setStep("teaser");
            } else {
                setStep("not-found");
            }
        }
    }, [params.id]);

    // Typewriter effect
    useEffect(() => {
        if (step === "message" && confession) {
            let i = 0;
            const timer = setInterval(() => {
                setTypedMessage(confession.message.slice(0, i + 1));
                i++;
                if (i === confession.message.length) {
                    clearInterval(timer);
                    setTimeout(() => setStep("success"), 800);
                }
            }, 45);
            return () => clearInterval(timer);
        }
    }, [step, confession]);

    const handleProceed = () => {
        setStep("envelope");
    };

    const handleDecline = () => {
        setStep("declined");
    };

    const playMusic = () => {
        if (confession?.musicUrl && audioRef.current) {
            audioRef.current.play().then(() => {
                setMusicPlaying(true);
            }).catch(err => {
                console.log("Audio autoplay prevented:", err);
            });
        }
    };

    const toggleMute = () => {
        if (audioRef.current) {
            audioRef.current.muted = !isMuted;
            setIsMuted(!isMuted);
        }
    };

    const handleEnvelopeOpen = () => {
        if (confession) {
            markAsViewed(confession.id);
            // Play music when envelope opens
            playMusic();
            setStep("message");
        }
    };

    const triggerCelebration = () => {
        setShowParticles(true);

        // Confetti celebration
        confetti({
            particleCount: 200,
            spread: 120,
            origin: { y: 0.6 },
            colors: ['#ff69b4', '#ff1493', '#ffb6c1', '#ffd700', '#ff6b6b']
        });

        const end = Date.now() + 3 * 1000;
        const colors = ['#ff69b4', '#ffffff', '#ffd700', '#ff6b6b'];
        (function frame() {
            confetti({
                particleCount: 4,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors
            });
            confetti({
                particleCount: 4,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        }());
    };

    // Trigger celebration when reaching success step
    useEffect(() => {
        if (step === "success") {
            triggerCelebration();
        }
    }, [step]);

    // Generate WhatsApp reply link
    const getWhatsAppReplyLink = () => {
        if (!confession?.whatsappNumber) return null;
        const message = confession.whatsappReplyText || "Hii! I received your confession 💕";
        return `https://wa.me/${confession.whatsappNumber}?text=${encodeURIComponent(message)}`;
    };

    if (step === "loading") {
        return (
            <main className="min-h-[100dvh] w-full flex items-center justify-center gradient-mesh">
                <motion.div
                    animate={{ rotate: 360, scale: [1, 1.2, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="text-5xl"
                >
                    💖
                </motion.div>
            </main>
        );
    }

    if (step === "not-found") {
        return (
            <main className="min-h-[100dvh] w-full flex flex-col items-center justify-center p-6 gradient-mesh text-center">
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="text-6xl mb-6"
                >
                    💔
                </motion.div>
                <h1 className="text-2xl font-dancing font-bold text-gray-800 mb-3">
                    Confession Not Found
                </h1>
                <p className="text-gray-500 mb-6">
                    This link may have expired or doesn't exist.
                </p>
                <button
                    onClick={() => router.push("/")}
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 text-white font-bold"
                >
                    Create Your Own
                </button>
            </main>
        );
    }

    if (step === "declined") {
        return (
            <main className="min-h-[100dvh] w-full flex flex-col items-center justify-center p-6 gradient-mesh text-center">
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="text-6xl mb-6"
                >
                    🌸
                </motion.div>
                <h1 className="text-2xl font-dancing font-bold text-gray-800 mb-3">
                    No worries at all!
                </h1>
                <p className="text-gray-500 mb-6">
                    Your choice is respected. Take care! 💕
                </p>
                <button
                    onClick={() => router.push("/")}
                    className="px-6 py-3 rounded-xl bg-white/70 border-2 border-rose-200 text-rose-600 font-bold"
                >
                    Visit HeartWhisper
                </button>
            </main>
        );
    }

    const whatsAppLink = getWhatsAppReplyLink();

    return (
        <main className="min-h-[100dvh] w-full flex flex-col items-center justify-center p-4 sm:p-8 gradient-mesh overflow-hidden text-center font-quicksand selection:bg-rose-200 touch-manipulation relative">
            {/* Hidden audio element for music */}
            {confession?.musicUrl && (
                <audio
                    ref={audioRef}
                    src={confession.musicUrl}
                    loop
                    preload="auto"
                />
            )}

            {/* Music control button */}
            {musicPlaying && (
                <motion.button
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    onClick={toggleMute}
                    className="fixed top-4 right-4 z-50 p-3 rounded-full bg-white/80 backdrop-blur-sm shadow-lg hover:bg-white transition-colors"
                >
                    {isMuted ? (
                        <VolumeX size={20} className="text-gray-600" />
                    ) : (
                        <Volume2 size={20} className="text-rose-500" />
                    )}
                </motion.button>
            )}

            {/* Background effects */}
            <FloatingHearts />
            <RainbowOrbs />
            <ShootingStars />
            <FloatingStars />

            {/* Love particles on success */}
            {showParticles && <LoveParticles />}

            <AnimatePresence mode="wait">
                {/* TEASER STEP */}
                {step === "teaser" && confession && (
                    <TeaserScreen
                        key="teaser"
                        senderInitials={confession.senderInitials}
                        onProceed={handleProceed}
                        onDecline={handleDecline}
                    />
                )}

                {/* ENVELOPE STEP - With Opening Animation */}
                {step === "envelope" && confession && (
                    <motion.div
                        key="envelope"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.1 }}
                        className="z-20 flex flex-col items-center"
                    >
                        <motion.h2
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-2xl font-dancing font-bold text-gray-700 mb-8"
                        >
                            Tap the envelope to reveal 💌
                        </motion.h2>

                        {/* Music indicator */}
                        {confession.musicUrl && (
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.5 }}
                                className="text-sm text-rose-400 mb-4 flex items-center gap-2"
                            >
                                <Volume2 size={16} />
                                Music will play when opened
                            </motion.p>
                        )}

                        <div className="transform scale-110 sm:scale-125">
                            <Envelope onOpen={handleEnvelopeOpen} />
                        </div>
                    </motion.div>
                )}

                {/* MESSAGE & SUCCESS STEPS */}
                {(step === "message" || step === "success") && confession && (
                    <motion.div
                        key="content"
                        initial={{ opacity: 0, scale: 0.9, y: 40 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ type: "spring", stiffness: 100, damping: 20 }}
                        className="w-full max-w-lg sm:max-w-2xl mx-4 glass-strong p-8 sm:p-12 rounded-[2rem] z-20 relative overflow-hidden"
                        style={{
                            boxShadow: `
                0 25px 60px rgba(244, 114, 182, 0.2),
                0 10px 30px rgba(0, 0, 0, 0.08),
                inset 0 1px 0 rgba(255, 255, 255, 0.8)
              `,
                            border: "1px solid rgba(255, 255, 255, 0.5)"
                        }}
                    >
                        {/* Shimmer overlay */}
                        <motion.div
                            className="absolute inset-0 pointer-events-none"
                            style={{ opacity: 0.2 }}
                        >
                            <motion.div
                                className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent"
                                animate={{ x: ["-100%", "200%"] }}
                                transition={{ duration: 4, repeat: Infinity, repeatDelay: 3 }}
                            />
                        </motion.div>

                        {/* Decorative corners */}
                        <div className="absolute top-4 left-4 text-2xl opacity-40">🌸</div>
                        <div className="absolute top-4 right-4 text-2xl opacity-40">🌸</div>
                        <div className="absolute bottom-4 left-4 text-2xl opacity-40">💕</div>
                        <div className="absolute bottom-4 right-4 text-2xl opacity-40">💕</div>

                        {/* Decorative tape */}
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-32 h-8 bg-rose-200/50 rotate-1 backdrop-blur-sm shadow-sm" />

                        {/* Recipient title with heartbeat */}
                        <motion.h2
                            className="text-3xl sm:text-4xl font-dancing font-bold text-rose-600 mb-4"
                            animate={{ scale: [1, 1.02, 1] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                        >
                            For: {confession.recipientName}
                        </motion.h2>

                        {/* Optional quote */}
                        {confession.quote && (
                            <p className="text-gray-500 italic mb-6 text-sm">
                                "{confession.quote}"
                            </p>
                        )}

                        {/* Message */}
                        <div className="min-h-[160px] sm:min-h-[200px] flex flex-col justify-center relative z-10 py-6">
                            <p className="text-2xl sm:text-3xl text-gray-800 leading-relaxed font-dancing font-medium tracking-wide">
                                {step === "message" ? typedMessage : confession.message}
                                {step === "message" && (
                                    <motion.span
                                        className="text-rose-400 ml-1 inline-block w-0.5 h-6 align-middle bg-rose-400"
                                        animate={{ opacity: [1, 0] }}
                                        transition={{ duration: 0.7, repeat: Infinity }}
                                    />
                                )}
                            </p>
                        </div>

                        {/* Sender signature */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            className="flex items-center justify-center gap-2 text-gray-500 mt-4"
                        >
                            <Heart size={14} fill="currentColor" className="text-rose-400" />
                            <span className="text-sm font-medium">From: {confession.senderInitials}</span>
                            <Sparkles size={14} className="text-amber-400" />
                        </motion.div>

                        {/* Success celebration with WhatsApp Reply */}
                        {step === "success" && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="mt-8 pt-6 border-t border-rose-200/50"
                            >
                                <motion.div
                                    className="text-4xl mb-4"
                                    animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
                                    transition={{ duration: 1.5, repeat: Infinity }}
                                >
                                    💖
                                </motion.div>
                                <p className="text-gray-500 text-sm mb-6">
                                    Someone special took the courage to confess their feelings 💕
                                </p>

                                {/* WhatsApp Reply Button */}
                                {whatsAppLink && (
                                    <motion.a
                                        href={whatsAppLink}
                                        target="_blank"
                                        rel="noreferrer"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.6 }}
                                        whileHover={{ scale: 1.03, y: -2 }}
                                        whileTap={{ scale: 0.98 }}
                                        className="inline-flex items-center gap-3 px-8 py-4 text-white rounded-2xl font-bold transition-all group overflow-hidden"
                                        style={{
                                            background: "linear-gradient(135deg, #25D366 0%, #128C7E 50%, #25D366 100%)",
                                            backgroundSize: "200% 200%",
                                            boxShadow: `
                        0 10px 30px rgba(37, 211, 102, 0.4),
                        0 4px 12px rgba(0, 0, 0, 0.1),
                        inset 0 1px 0 rgba(255, 255, 255, 0.25)
                      `
                                        }}
                                    >
                                        {/* Shimmer */}
                                        <motion.div
                                            className="absolute inset-0 pointer-events-none"
                                            style={{
                                                background: "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.35) 50%, transparent 70%)"
                                            }}
                                            animate={{ x: ["-150%", "250%"] }}
                                            transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 2 }}
                                        />
                                        <motion.div
                                            className="relative"
                                            animate={{ scale: [1, 1.1, 1], rotate: [0, -5, 5, 0] }}
                                            transition={{ duration: 2, repeat: Infinity }}
                                        >
                                            <MessageCircle size={24} />
                                        </motion.div>
                                        <span className="relative text-lg">Balas via WhatsApp</span>
                                        <motion.div
                                            className="relative"
                                            animate={{ x: [0, 5, 0] }}
                                            transition={{ duration: 1, repeat: Infinity }}
                                        >
                                            <Send size={18} />
                                        </motion.div>
                                    </motion.a>
                                )}
                            </motion.div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Footer */}
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="absolute bottom-6 text-xs text-gray-400 flex items-center gap-1"
            >
                Made with <Heart size={12} fill="currentColor" className="text-rose-400" /> by HeartWhisper
            </motion.p>
        </main>
    );
}
