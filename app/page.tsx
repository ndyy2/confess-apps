"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Heart, Sparkles, Star, MessageCircleHeart, Send, PartyPopper, CheckCircle2 } from "lucide-react";
import Envelope from "@/components/Envelope";
import RunningButton from "@/components/RunningButton";
import ShootingStars from "@/components/ShootingStars";
import RainbowOrbs from "@/components/RainbowOrbs";
import LoveParticles from "@/components/LoveParticles";
import { data } from "@/config/content";

// Animated sparkle component
const Sparkle = ({ delay, x, y }: { delay: number; x: number; y: number }) => (
  <motion.div
    className="absolute text-2xl pointer-events-none"
    initial={{ opacity: 0, scale: 0, x, y }}
    animate={{
      opacity: [0, 1, 0],
      scale: [0, 1.2, 0],
      rotate: [0, 180]
    }}
    transition={{
      duration: 3,
      delay,
      repeat: Infinity,
      repeatDelay: 2
    }}
  >
    ✨
  </motion.div>
);

// Enhanced floating hearts background component
const FloatingHearts = () => {
  const hearts = useMemo(() =>
    Array.from({ length: 12 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      scale: Math.random() * 0.4 + 0.2, // Slightly smaller/subtle
      duration: Math.random() * 15 + 20, // Slower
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
          style={{
            left: `${heart.x}%`,
            scale: heart.scale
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

// Playful bouncing decoration - Made more subtle
const BouncingEmoji = ({ emoji, className }: { emoji: string; className: string }) => (
  <motion.div
    className={`absolute text-3xl sm:text-4xl pointer-events-none opacity-80 ${className}`}
    animate={{
      y: [0, -10, 0],
      rotate: [-5, 5, -5]
    }}
    transition={{
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut"
    }}
  >
    {emoji}
  </motion.div>
);

// Decorative floating stars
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

export default function Home() {
  const [step, setStep] = useState<"landing" | "reveal" | "message" | "choice" | "success">("landing");
  const [typedMessage, setTypedMessage] = useState("");
  const [showParticles, setShowParticles] = useState(false);
  const FULL_MESSAGE = data.message;

  // Typewriter effect
  useEffect(() => {
    if (step === "message") {
      let i = 0;
      const timer = setInterval(() => {
        setTypedMessage(FULL_MESSAGE.slice(0, i + 1));
        i++;
        if (i === FULL_MESSAGE.length) {
          clearInterval(timer);
          setTimeout(() => setStep("choice"), 800);
        }
      }, 45);
      return () => clearInterval(timer);
    }
  }, [step]);

  const handleOpen = () => {
    setStep("message");
  };

  const handleYes = () => {
    setStep("success");
    setShowParticles(true);

    // Massive confetti celebration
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
        colors: colors
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  };

  return (
    <main className="min-h-[100dvh] w-full flex flex-col items-center justify-center p-4 sm:p-8 gradient-mesh overflow-hidden text-center font-quicksand selection:bg-rose-200 touch-manipulation relative">
      {/* Background effects layer */}
      <FloatingHearts />
      <RainbowOrbs />
      <ShootingStars />
      <FloatingStars />

      {/* Decorative sparkles */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <Sparkle delay={0} x={-100} y={-50} />
        <Sparkle delay={1} x={150} y={100} />
        <Sparkle delay={2.5} x={180} y={-150} />
      </div>

      {/* Love particles on success */}
      {showParticles && <LoveParticles />}

      <AnimatePresence mode="wait">

        {/* LANDING STEP */}
        {step === "landing" && (
          <motion.div
            key="landing"
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.05, y: -30, filter: "blur(5px)" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="z-10 relative flex flex-col items-center justify-center w-full max-w-lg"
          >
            {/* Decorative emojis around title */}
            <BouncingEmoji emoji="💕" className="-top-12 -left-4 sm:-left-12" />
            <BouncingEmoji emoji="✨" className="-bottom-8 -right-4 sm:-right-8 delay-700" />

            <motion.div
              className="glass-pink px-10 py-5 rounded-full mb-10 sm:mb-14"
              style={{
                boxShadow: `
                  0 10px 40px rgba(244, 114, 182, 0.25),
                  0 4px 15px rgba(0, 0, 0, 0.05),
                  inset 0 1px 0 rgba(255, 255, 255, 0.6)
                `
              }}
              animate={{
                boxShadow: [
                  "0 10px 40px rgba(244, 114, 182, 0.25), 0 4px 15px rgba(0, 0, 0, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.6)",
                  "0 15px 50px rgba(244, 114, 182, 0.35), 0 6px 20px rgba(0, 0, 0, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.7)",
                  "0 10px 40px rgba(244, 114, 182, 0.25), 0 4px 15px rgba(0, 0, 0, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.6)"
                ]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <motion.h1
                className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 bg-clip-text text-transparent font-dancing tracking-wide"
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
                }}
                style={{ backgroundSize: "200% 200%" }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                For: {data.nickname}
              </motion.h1>
            </motion.div>

            <div className="scale-110 sm:scale-125 transform transition-transform duration-500">
              <Envelope onOpen={handleOpen} />
            </div>

            <motion.div
              className="mt-12 sm:mt-16 glass px-6 py-2 rounded-full cursor-pointer hover:bg-white/40 transition-colors"
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              onClick={handleOpen}
            >
              <p className="text-rose-500 font-semibold tracking-wider text-sm sm:text-base uppercase">
                Tap to Open
              </p>
            </motion.div>
          </motion.div>
        )}

        {/* MESSAGE / CHOICE STEPS */}
        {(step === "message" || step === "choice") && (
          <motion.div
            key="content"
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 20,
              mass: 1,
              delay: 0.1
            }}
            className="w-full max-w-lg sm:max-w-2xl mx-4 glass-strong p-8 sm:p-12 rounded-[2rem] z-20 relative overflow-hidden will-change-transform"
            style={{
              boxShadow: `
                0 25px 60px rgba(244, 114, 182, 0.2),
                0 10px 30px rgba(0, 0, 0, 0.08),
                inset 0 1px 0 rgba(255, 255, 255, 0.8)
              `,
              border: "1px solid rgba(255, 255, 255, 0.5)"
            }}
          >
            {/* Shimmer overlay - cleaner */}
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

            {/* Decorative corners - Subtle */}
            <div className="absolute top-4 left-4 text-2xl opacity-40">🌸</div>
            <div className="absolute top-4 right-4 text-2xl opacity-40">🌸</div>
            <div className="absolute bottom-4 left-4 text-2xl opacity-40">💕</div>
            <div className="absolute bottom-4 right-4 text-2xl opacity-40">💕</div>

            {/* Decorative tape - more realistic */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-32 h-8 bg-rose-200/50 rotate-1 backdrop-blur-sm shadow-sm" />

            <div className="min-h-[160px] sm:min-h-[200px] flex flex-col justify-center relative z-10 py-6">
              <p className="text-2xl sm:text-3xl text-gray-800 leading-relaxed font-dancing font-medium tracking-wide">
                {typedMessage}
                <motion.span
                  className="text-rose-400 ml-1 inline-block w-0.5 h-6 align-middle bg-rose-400"
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.7, repeat: Infinity }}
                />
              </p>
            </div>

            {step === "choice" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="mt-8 sm:mt-12 relative z-10"
              >
                <div className="w-full h-px bg-gradient-to-r from-transparent via-rose-200 to-transparent mb-8" />

                <h3 className="mb-8 text-xl sm:text-2xl text-rose-600 font-bold font-quicksand">{data.subMessage}</h3>

                <div className="flex flex-col gap-5 sm:gap-6 justify-center items-center relative min-h-[140px]">
                  <motion.button
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    animate={{
                      boxShadow: [
                        "0 8px 25px rgba(244, 63, 94, 0.35), 0 4px 10px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.3)",
                        "0 12px 35px rgba(244, 63, 94, 0.45), 0 6px 15px rgba(0, 0, 0, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.35)",
                        "0 8px 25px rgba(244, 63, 94, 0.35), 0 4px 10px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.3)"
                      ]
                    }}
                    transition={{ duration: 2.5, repeat: Infinity }}
                    onClick={handleYes}
                    className="group relative px-12 py-4 text-white rounded-full font-bold text-xl tracking-wide overflow-hidden"
                    style={{
                      background: "linear-gradient(135deg, #f43f5e 0%, #ec4899 50%, #f43f5e 100%)",
                      backgroundSize: "200% 200%",
                      border: "1px solid rgba(255, 255, 255, 0.2)"
                    }}
                  >
                    {/* Shimmer effect */}
                    <motion.div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background: "linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.4) 50%, transparent 65%)"
                      }}
                      animate={{ x: ["-100%", "200%"] }}
                      transition={{ duration: 2, repeat: Infinity, repeatDelay: 2 }}
                    />
                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                    <span className="relative flex items-center gap-3">
                      Mau Banget!
                      <motion.span
                        animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.1, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 1 }}
                      >
                        🥰
                      </motion.span>
                    </span>
                  </motion.button>

                  <div className="relative h-12 w-full flex justify-center">
                    <RunningButton />
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* SUCCESS STEP */}
        {step === "success" && (
          <motion.div
            key="success"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="w-full max-w-lg mx-4 z-50 text-center relative"
          >
            {/* Animated background rings */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10">
              {[1, 2, 3].map((ring) => (
                <motion.div
                  key={ring}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2"
                  style={{
                    width: `${ring * 150}px`,
                    height: `${ring * 150}px`,
                    borderColor: `rgba(244, 114, 182, ${0.3 - ring * 0.08})`
                  }}
                  animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.3, 0.5, 0.3]
                  }}
                  transition={{
                    duration: 3,
                    delay: ring * 0.3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              ))}
            </div>

            {/* Glowing background */}
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full -z-10"
              style={{
                background: "radial-gradient(circle, rgba(244, 114, 182, 0.4) 0%, rgba(251, 113, 133, 0.2) 40%, transparent 70%)",
                filter: "blur(60px)"
              }}
              animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.6, 0.4] }}
              transition={{ duration: 4, repeat: Infinity }}
            />

            {/* Floating celebration emojis */}
            {/* <div className="absolute inset-0 pointer-events-none overflow-visible">
              {["🎉", "💕", "✨", "🎊", "💖", "🌟"].map((emoji, i) => (
                <motion.div
                  key={i}
                  className="absolute text-3xl"
                  style={{
                    left: `${15 + i * 14}%`,
                    top: "50%"
                  }}
                  initial={{ y: 0, opacity: 0, scale: 0 }}
                  animate={{
                    y: [-20, -80, -20],
                    opacity: [0, 1, 0.8, 1, 0],
                    scale: [0, 1.2, 1, 1.1, 0],
                    rotate: [-10, 10, -5, 5, 0]
                  }}
                  transition={{
                    duration: 4,
                    delay: 0.5 + i * 0.2,
                    repeat: Infinity,
                    repeatDelay: 2
                  }}
                >
                  {emoji}
                </motion.div>
              ))}
            </div> */}

            {/* Main heart with enhanced effects */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
              className="relative inline-block mb-6"
            >
              {/* Glow rings */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <div className="w-40 h-40 rounded-full border-2 border-dashed border-rose-200/50" />
              </motion.div>

              <motion.div
                animate={{
                  rotate: [0, 5, -5, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-7xl sm:text-8xl relative"
              >
                💖
                {/* Glow effect */}
                <motion.div
                  className="absolute inset-0 blur-2xl opacity-60"
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  💖
                </motion.div>
              </motion.div>

              {/* Orbiting mini hearts */}
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="absolute text-xl"
                  style={{
                    top: "50%",
                    left: "50%"
                  }}
                  animate={{
                    x: [
                      Math.cos(i * (2 * Math.PI / 3)) * 60,
                      Math.cos(i * (2 * Math.PI / 3) + Math.PI) * 60,
                      Math.cos(i * (2 * Math.PI / 3)) * 60
                    ],
                    y: [
                      Math.sin(i * (2 * Math.PI / 3)) * 60,
                      Math.sin(i * (2 * Math.PI / 3) + Math.PI) * 60,
                      Math.sin(i * (2 * Math.PI / 3)) * 60
                    ]
                  }}
                  transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                >
                  {["💕", "✨", "🌟"][i]}
                </motion.div>
              ))}
            </motion.div>

            {/* Celebration text with stagger animation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mb-8"
            >
              <motion.h2
                className="text-4xl sm:text-5xl font-bold font-dancing leading-tight pb-2"
                style={{
                  background: "linear-gradient(135deg, #f43f5e, #ec4899, #a855f7, #ec4899, #f43f5e)",
                  backgroundSize: "300% 300%",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text"
                }}
                animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                {data.celebrationText}
              </motion.h2>

              {/* Sparkle line under text */}
              <motion.div
                className="h-1 mx-auto mt-3 rounded-full"
                style={{
                  background: "linear-gradient(90deg, transparent, #f472b6, #a855f7, #f472b6, transparent)"
                }}
                initial={{ width: 0 }}
                animate={{ width: "60%" }}
                transition={{ delay: 0.6, duration: 0.8 }}
              />
            </motion.div>

            {/* Info cards with stagger */}
            <motion.div
              className="space-y-4"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.15, delayChildren: 0.6 }
                }
              }}
            >
              {/* Status badge */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 20, scale: 0.9 },
                  visible: { opacity: 1, y: 0, scale: 1 }
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium"
                style={{
                  background: "linear-gradient(135deg, rgba(34, 197, 94, 0.2), rgba(16, 185, 129, 0.1))",
                  border: "1px solid rgba(34, 197, 94, 0.3)"
                }}
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="text-green-500"
                >
                  <CheckCircle2 size={18} strokeWidth={2.5} />
                </motion.div>
                <span className="text-green-700">Jawaban kamu sudah tercatat!</span>
              </motion.div>

              {/* Main CTA card */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 20, scale: 0.95 },
                  visible: { opacity: 1, y: 0, scale: 1 }
                }}
                className="glass-strong p-6 rounded-3xl"
                style={{
                  boxShadow: `
                    0 20px 50px rgba(244, 114, 182, 0.15),
                    0 8px 25px rgba(0, 0, 0, 0.06),
                    inset 0 1px 0 rgba(255, 255, 255, 0.9)
                  `,
                  border: "1px solid rgba(255, 255, 255, 0.5)"
                }}
              >
                <p className="mb-5 text-gray-600 font-medium flex items-center justify-center gap-2">
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-rose-400"
                  >
                    <MessageCircleHeart size={22} />
                  </motion.div>
                  <span>Kirim jawaban langsung ke dia</span>
                  <motion.div
                    animate={{ y: [0, -3, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="text-rose-400"
                  >
                    <Sparkles size={18} />
                  </motion.div>
                </p>

                <motion.a
                  href={`https://wa.me/${data.whatsappNumber}?text=Hai!%20Aku%20mau%20kok%20jadi%20pasanganmu!%20%F0%9F%92%96`}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.03, y: -3 }}
                  whileTap={{ scale: 0.98 }}
                  className="relative inline-flex items-center gap-3 px-8 py-4 text-white rounded-2xl font-bold transition-all w-full justify-center group overflow-hidden"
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
                    <MessageCircleHeart size={24} />
                  </motion.div>
                  <span className="relative text-lg">Kirim via WhatsApp</span>
                  <motion.div
                    className="relative"
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    <Send size={18} />
                  </motion.div>
                </motion.a>
              </motion.div>

              {/* Fun footer message */}
              <motion.p
                variants={{
                  hidden: { opacity: 0 },
                  visible: { opacity: 1 }
                }}
                className="text-sm text-gray-400 mt-4 flex items-center justify-center gap-2"
              >
                <span>Made with</span>
                <motion.div
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="text-rose-500"
                >
                  <Heart size={16} fill="currentColor" />
                </motion.div>
                <span>for you</span>
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="text-amber-400"
                >
                  <Star size={14} fill="currentColor" />
                </motion.div>
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}
