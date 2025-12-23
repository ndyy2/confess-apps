"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Heart, Volume2, VolumeX, MessageCircle, Send, Sparkles } from "lucide-react";
import Envelope from "@/components/Envelope";
import TeaserScreen from "@/components/TeaserScreen";
import ShootingStars from "@/components/ShootingStars";
import RainbowOrbs from "@/components/RainbowOrbs";
import LoveParticles from "@/components/LoveParticles";
import BloomingFlower from "@/components/BloomingFlower";
import ElegantView from "@/components/themes/ElegantView";
import FloralView from "@/components/themes/FloralView";
import VintageView from "@/components/themes/VintageView";
import FuturisticView from "@/components/themes/FuturisticView";
import { getConfession, markAsViewed } from "@/lib/storage";
import type { Confession } from "@/types/confession";

// Enhanced floating hearts with better visual hierarchy
const FloatingHearts = () => {
    const seededRandom = (seed: number) => {
        const x = Math.sin(seed * 12.9898) * 43758.5453;
        return x - Math.floor(x);
    };

    const hearts = useMemo(() =>
        Array.from({ length: 15 }).map((_, i) => ({
            id: i,
            x: seededRandom(i + 1) * 100,
            scale: seededRandom(i + 10) * 0.5 + 0.3,
            duration: seededRandom(i + 20) * 12 + 18,
            delay: seededRandom(i + 30) * 8,
            emoji: ["❤️", "💖", "💕", "🌸", "🤍", "💗", "💝"][i % 7],
            wobble: seededRandom(i + 40) * 30 - 15,
            opacity: seededRandom(i + 50) * 0.3 + 0.15
        })), []);

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
            {hearts.map((heart) => (
                <motion.div
                    key={heart.id}
                    className="absolute will-change-transform"
                    style={{
                        left: `${heart.x}%`,
                        scale: heart.scale,
                        opacity: heart.opacity,
                        fontSize: `${1.5 + heart.scale}rem`
                    }}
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
                            duration: 6,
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

// Enhanced floating stars with glow effect
const FloatingStars = () => {
    const seededRandom = (seed: number) => {
        const x = Math.sin(seed * 12.9898) * 43758.5453;
        return x - Math.floor(x);
    };

    const stars = useMemo(() =>
        Array.from({ length: 8 }).map((_, i) => ({
            id: i,
            x: seededRandom(i + 50) * 85 + 5,
            y: seededRandom(i + 60) * 85 + 5,
            delay: i * 0.6,
            size: 14 + seededRandom(i + 70) * 10,
            emoji: ["⭐", "✨", "💫", "🌟"][i % 4]
        })), []);

    return (
        <div className="fixed inset-0 pointer-events-none z-0">
            {stars.map((star) => (
                <motion.div
                    key={star.id}
                    className="absolute"
                    style={{
                        left: `${star.x}%`,
                        top: `${star.y}%`,
                        fontSize: star.size,
                        filter: 'drop-shadow(0 0 8px rgba(255, 215, 0, 0.6))'
                    }}
                    animate={{
                        opacity: [0.3, 0.8, 0.3],
                        scale: [0.9, 1.2, 0.9],
                    }}
                    transition={{
                        duration: 3,
                        delay: star.delay,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                >
                    {star.emoji}
                </motion.div>
            ))}
        </div>
    );
};

// Step progress indicator
const StepIndicator = ({ currentStep }: { currentStep: string }) => {
    const steps = ["intro", "teaser", "envelope", "message", "success"];
    const currentIndex = steps.indexOf(currentStep);

    if (currentIndex < 0 || currentStep === "loading" || currentStep === "not-found" || currentStep === "declined") {
        return null;
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="fixed top-4 left-1/2 -translate-x-1/2 z-40"
        >
            <div className="step-indicator bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg border border-rose-100">
                {steps.map((step, index) => (
                    <div
                        key={step}
                        className={`step-dot ${index === currentIndex ? 'active' : index < currentIndex ? 'completed' : ''}`}
                    />
                ))}
            </div>
        </motion.div>
    );
};

type Step = "loading" | "intro" | "teaser" | "envelope" | "message" | "success" | "declined" | "not-found";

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
        async function loadConfession() {
            if (params.id) {
                const data = await getConfession(params.id as string);
                if (data) {
                    setConfession(data);
                    setTimeout(() => setStep("intro"), 800);
                } else {
                    setStep("not-found");
                }
            }
        }
        loadConfession();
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

    const handleEnvelopeOpen = async () => {
        if (confession) {
            await markAsViewed(confession.id);
            setStep("message");
        }
    };

    const triggerCelebration = () => {
        setShowParticles(true);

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

    useEffect(() => {
        if (step === "success") {
            triggerCelebration();
        }
    }, [step]);

    const getWhatsAppReplyLink = () => {
        if (!confession?.whatsappNumber) return null;
        const message = confession.whatsappReplyText || "Hii! I received your confession 💕";
        return `https://wa.me/${confession.whatsappNumber}?text=${encodeURIComponent(message)}`;
    };

    // Enhanced Loading Screen
    if (step === "loading") {
        return (
            <main className="min-h-[100dvh] w-full flex flex-col items-center justify-center gradient-mesh vignette-light">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center gap-6"
                >
                    {/* Animated heart with glow */}
                    <motion.div
                        className="loading-heart text-6xl relative"
                        style={{ filter: 'drop-shadow(0 0 20px rgba(244, 114, 182, 0.6))' }}
                    >
                        💖
                        <motion.div
                            className="absolute inset-0 text-6xl"
                            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                        >
                            💖
                        </motion.div>
                    </motion.div>

                    {/* Loading text with dots */}
                    <div className="flex items-center gap-1 text-rose-400 font-medium">
                        <span>Preparing something special</span>
                        <span className="loading-dots flex">
                            <span className="text-lg">.</span>
                            <span className="text-lg">.</span>
                            <span className="text-lg">.</span>
                        </span>
                    </div>

                    {/* Decorative sparkles */}
                    <motion.div
                        className="flex gap-4 text-2xl"
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        <span className="opacity-50">✨</span>
                        <span className="opacity-70">💕</span>
                        <span className="opacity-50">✨</span>
                    </motion.div>
                </motion.div>
            </main>
        );
    }

    // Enhanced Not Found Screen
    if (step === "not-found") {
        return (
            <main className="min-h-[100dvh] w-full flex flex-col items-center justify-center p-6 gradient-mesh text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="card-premium p-10 max-w-sm w-full"
                >
                    <motion.div
                        className="text-7xl mb-6"
                        animate={{ rotate: [-5, 5, -5] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        style={{ filter: 'grayscale(0.3)' }}
                    >
                        💔
                    </motion.div>
                    <h1 className="text-2xl font-dancing font-bold text-gradient-rose mb-3">
                        Confession Not Found
                    </h1>
                    <p className="text-gray-500 mb-8 text-sm leading-relaxed">
                        This link may have expired or the confession has been removed. Don&apos;t worry, create your own!
                    </p>
                    <motion.button
                        onClick={() => router.push("/")}
                        whileHover={{ scale: 1.03, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full px-6 py-4 rounded-2xl bg-gradient-to-r from-rose-500 to-pink-500 text-white font-bold shadow-lg flex items-center justify-center gap-2"
                        style={{
                            boxShadow: '0 10px 30px rgba(244, 63, 94, 0.3)'
                        }}
                    >
                        <Heart size={18} fill="currentColor" />
                        <span>Create Your Own</span>
                    </motion.button>
                </motion.div>

                {/* Floating decorations */}
                <FloatingStars />
            </main>
        );
    }

    // Enhanced Declined Screen
    if (step === "declined") {
        return (
            <main className="min-h-[100dvh] w-full flex flex-col items-center justify-center p-6 gradient-mesh text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="card-premium p-10 max-w-sm w-full"
                >
                    <motion.div
                        className="text-7xl mb-6"
                        animate={{ y: [0, -8, 0], rotate: [0, 5, -5, 0] }}
                        transition={{ duration: 3, repeat: Infinity }}
                    >
                        🌸
                    </motion.div>
                    <h1 className="text-2xl font-dancing font-bold text-gray-800 mb-3">
                        No worries at all!
                    </h1>
                    <p className="text-gray-500 mb-8 text-sm leading-relaxed">
                        Your choice is respected. Take care and remember you&apos;re wonderful! 💕
                    </p>
                    <motion.button
                        onClick={() => router.push("/")}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full px-6 py-4 rounded-2xl bg-white border-2 border-rose-200 text-rose-600 font-bold hover:bg-rose-50 transition-colors flex items-center justify-center gap-2"
                    >
                        <Sparkles size={18} />
                        <span>Visit HeartWhisper</span>
                    </motion.button>
                </motion.div>

                <FloatingHearts />
            </main>
        );
    }

    const whatsAppLink = getWhatsAppReplyLink();

    return (
        <main className="min-h-[100dvh] w-full flex flex-col items-center justify-center p-4 sm:p-8 gradient-mesh overflow-hidden text-center font-quicksand selection:bg-rose-200 touch-manipulation relative">
            {/* Hidden audio element */}
            {confession?.musicUrl && (
                <audio
                    ref={audioRef}
                    src={confession.musicUrl}
                    loop
                    preload="auto"
                />
            )}

            {/* Enhanced music control button */}
            {musicPlaying && (
                <motion.button
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    onClick={toggleMute}
                    className={`music-btn ${!isMuted ? 'playing' : ''}`}
                >
                    {isMuted ? (
                        <VolumeX size={20} className="text-gray-600" />
                    ) : (
                        <Volume2 size={20} className="text-rose-500" />
                    )}
                </motion.button>
            )}

            {/* Step Progress Indicator */}
            <StepIndicator currentStep={step} />

            {/* Background effects with better layering */}
            <div className="fixed inset-0 pointer-events-none">
                <FloatingHearts />
                <RainbowOrbs />
                <ShootingStars />
                <FloatingStars />
            </div>

            {/* Love particles on success */}
            {showParticles && <LoveParticles />}

            <AnimatePresence mode="wait">
                {/* INTRO STEP */}
                {step === "intro" && (
                    <BloomingFlower
                        onComplete={() => setStep("teaser")}
                        duration={2.5}
                    />
                )}

                {/* TEASER STEP */}
                {step === "teaser" && confession && (
                    <TeaserScreen
                        key="teaser"
                        senderInitials={confession.senderInitials}
                        onProceed={handleProceed}
                        onDecline={handleDecline}
                    />
                )}

                {/* ENVELOPE STEP */}
                {step === "envelope" && confession && (
                    <motion.div
                        key="envelope"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.1 }}
                        className="z-20 flex flex-col items-center px-4"
                    >
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-center mb-8"
                        >
                            <motion.div
                                className="text-4xl mb-4"
                                animate={{ scale: [1, 1.1, 1], rotate: [0, 3, -3, 0] }}
                                transition={{ duration: 2, repeat: Infinity }}
                            >
                                💌
                            </motion.div>
                            <h2 className="text-2xl sm:text-3xl font-dancing font-bold text-gradient-rose mb-2">
                                Tap the envelope to reveal
                            </h2>
                            <p className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-rose-400 text-sm font-medium">
                                A special message awaits you
                            </p>
                        </motion.div>

                        {/* Music indicator */}
                        {confession.musicUrl && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.5 }}
                                className="text-sm text-rose-400 mb-6 flex items-center gap-2 bg-rose-50/80 px-4 py-2 rounded-full"
                            >
                                <motion.div
                                    animate={{ scale: [1, 1.2, 1] }}
                                    transition={{ duration: 1, repeat: Infinity }}
                                >
                                    <Volume2 size={16} />
                                </motion.div>
                                <span>Music will play when opened</span>
                            </motion.div>
                        )}

                        <div className="transform scale-110 sm:scale-125">
                            <Envelope
                                onOpen={handleEnvelopeOpen}
                                onAnimationStart={playMusic}
                            />
                        </div>
                    </motion.div>
                )}

                {/* MESSAGE & SUCCESS STEPS */}
                {(step === "message" || step === "success") && confession && (
                    <motion.div
                        key="message-container"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="w-full flex flex-col items-center"
                    >
                        {/* Theme-specific view */}
                        {confession.displayTheme === 'elegant' && (
                            <ElegantView
                                confession={confession}
                                typedMessage={typedMessage}
                                isTyping={step === "message"}
                            />
                        )}
                        {confession.displayTheme === 'floral' && (
                            <FloralView
                                confession={confession}
                                typedMessage={typedMessage}
                                isTyping={step === "message"}
                            />
                        )}
                        {confession.displayTheme === 'vintage' && (
                            <VintageView
                                confession={confession}
                                typedMessage={typedMessage}
                                isTyping={step === "message"}
                            />
                        )}
                        {confession.displayTheme === 'futuristic' && (
                            <FuturisticView
                                confession={confession}
                                typedMessage={typedMessage}
                                isTyping={step === "message"}
                            />
                        )}

                        {/* WhatsApp Reply Button */}
                        {step === "success" && whatsAppLink && (
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.6, type: "spring", stiffness: 100 }}
                                className="mt-10 z-30"
                            >
                                <motion.a
                                    href={whatsAppLink}
                                    target="_blank"
                                    rel="noreferrer"
                                    whileHover={{ scale: 1.03, y: -3 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="inline-flex items-center gap-3 px-8 py-4 text-white rounded-2xl font-bold transition-all group overflow-hidden relative"
                                    style={{
                                        background: "linear-gradient(135deg, #25D366 0%, #128C7E 50%, #25D366 100%)",
                                        backgroundSize: "200% 200%",
                                        boxShadow: `
                                            0 15px 40px rgba(37, 211, 102, 0.35),
                                            0 5px 15px rgba(0, 0, 0, 0.1),
                                            inset 0 1px 0 rgba(255, 255, 255, 0.25)
                                        `
                                    }}
                                >
                                    {/* Shimmer effect */}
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
                            </motion.div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Enhanced Footer */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="absolute bottom-6 left-0 right-0 flex justify-center"
            >
                <div className="bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm border border-rose-100/50">
                    <p className="text-xs text-gray-400 flex items-center gap-1.5">
                        Made with <Heart size={12} fill="currentColor" className="text-rose-400" /> by HeartWhisper
                    </p>
                </div>
            </motion.div>
        </main>
    );
}
