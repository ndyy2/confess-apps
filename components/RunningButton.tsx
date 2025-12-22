"use client";
import { motion, AnimatePresence, useAnimation } from "framer-motion";
import { useState, useRef, useCallback, useEffect } from "react";

interface TrailParticle {
    id: number;
    x: number;
    y: number;
    emoji: string;
}

export default function RunningButton() {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [rotation, setRotation] = useState(0);
    const [runCount, setRunCount] = useState(0);
    const [isHidden, setIsHidden] = useState(false);
    const [trails, setTrails] = useState<TrailParticle[]>([]);
    const buttonRef = useRef<HTMLButtonElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const controls = useAnimation();

    // Reset loop to ensure it doesn't get lost
    useEffect(() => {
        const checkBounds = () => {
            if (Math.abs(position.x) > 400 || Math.abs(position.y) > 400) {
                setPosition({ x: 0, y: 0 }); // Reset if too far
            }
        };
        const interval = setInterval(checkBounds, 2000);
        return () => clearInterval(interval);
    }, [position]);

    const getMessage = () => {
        if (isHidden) return "👻";
        const messages = [
            "Ga Mau", "Gak kena wle 😜", "Jauh banget! 🤣", "Kejar aku! 🏃", "Lambat.. 🐢",
            "Misi numpang lewat 💨", "Eits, gak dapet 🙊", "Coba lagi! 🔥",
            "Jangan nyerah! 💪", "Ups kepleset.. eh boong 🤭", "Disini! 👇"
        ];
        return messages[runCount % messages.length];
    };

    const moveButton = useCallback((e: any) => {
        if (isHidden) return;

        // 20% Chance to trigger "Ghost Mode" (Disappear)
        if (Math.random() < 0.2) {
            setIsHidden(true);
            setRunCount(prev => prev + 1);

            // Reappear logic
            setTimeout(() => {
                setPosition({ x: 0, y: 0 });
                setIsHidden(false);
            }, 1000);
            return;
        }

        // --- SMART EVASION LOGIC ---
        // Calculate vector from mouse/touch to button center to move OPPOSITE
        let clientX, clientY;
        if (e.type === 'touchstart' || e.type === 'touchmove') {
            clientX = e.touches[0].clientX;
            clientY = e.touches[0].clientY;
        } else {
            clientX = e.clientX;
            clientY = e.clientY;
        }

        // Get button center (approximate relative to closest positioned  parent)
        // Since we are using translate x/y, we calculate delta from "current visual position"
        // But for simplicity in this constrained component, we just jump "away" from relative event

        // Simpler approach: Random Jump but biased AWAY from cursor is hard without knowing button absolute rect.
        // So we stick to : Large Random Jump + Rotation for chaos.

        // Improve: Larger Range + Boundary Check
        const range = 130;
        const minMove = 50;

        // Random direction but verify it's far enough
        const getRandomDelta = () => {
            const val = (Math.random() - 0.5) * range;
            return Math.abs(val) < minMove ? (val < 0 ? -minMove : minMove) : val;
        };

        const deltaX = getRandomDelta();
        const deltaY = getRandomDelta();

        // Calculate new position relative to center (0,0)
        // We limit it to stay somewhat visible (max +/- 180px from center container)
        // If next move goes out of bounds, flip the sign
        let nextX = position.x + deltaX;
        let nextY = position.y + deltaY;

        const BOUND = 160; // Max pixels from center
        if (nextX > BOUND || nextX < -BOUND) nextX = position.x - deltaX;
        if (nextY > BOUND || nextY < -BOUND) nextY = position.y - deltaY;

        // Apply
        setPosition({ x: nextX, y: nextY });
        setRotation((Math.random() - 0.5) * 45);

        // Add visual flair (trails)
        const newTrail: TrailParticle = {
            id: Date.now(),
            x: position.x, // leave trail at OLD pos
            y: position.y,
            emoji: ["💨", "✨", "🔥"][Math.floor(Math.random() * 3)]
        };
        setTrails(prev => [...prev.slice(-4), newTrail]);
        setTimeout(() => setTrails(prev => prev.filter(p => p.id !== newTrail.id)), 600);

        setRunCount(prev => prev + 1);

    }, [position, isHidden]);

    return (
        <div className="relative flex items-center justify-center w-full h-full" ref={containerRef}>
            {/* Trails */}
            <AnimatePresence>
                {trails.map(trail => (
                    <motion.div
                        key={trail.id}
                        className="absolute text-2xl pointer-events-none z-0"
                        initial={{ x: trail.x, y: trail.y, opacity: 0.9, scale: 1.2 }}
                        animate={{ opacity: 0, scale: 0, y: trail.y - 50, rotate: 360 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                    >
                        {trail.emoji}
                    </motion.div>
                ))}
            </AnimatePresence>

            {/* Glow effect behind button */}
            <motion.div
                className="absolute rounded-full pointer-events-none"
                style={{
                    width: "180px",
                    height: "60px",
                    background: "radial-gradient(ellipse at center, rgba(156, 163, 175, 0.2) 0%, transparent 70%)",
                    filter: "blur(10px)"
                }}
                animate={{
                    x: position.x,
                    y: position.y,
                    opacity: isHidden ? 0 : 0.6
                }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
            />

            <motion.button
                ref={buttonRef}
                onMouseEnter={moveButton}
                onTouchStart={moveButton}
                onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    moveButton(e);
                }}

                animate={{
                    x: position.x,
                    y: position.y,
                    rotate: rotation,
                    scale: isHidden ? 0 : 1,
                }}
                transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 15,
                    scale: { duration: 0.2 }
                }}

                className={`
                    relative z-50 px-8 py-3 rounded-full font-bold
                    transition-all duration-200 select-none
                    ${isHidden
                        ? 'bg-transparent border-transparent shadow-none'
                        : 'bg-gradient-to-br from-white to-gray-50 text-gray-700 hover:from-gray-50 hover:to-white'
                    }
                `}
                style={{
                    WebkitTapHighlightColor: "transparent",
                    cursor: isHidden ? "default" : "pointer",
                    boxShadow: isHidden ? "none" : `
                        0 4px 15px rgba(0, 0, 0, 0.1),
                        0 2px 5px rgba(0, 0, 0, 0.08),
                        inset 0 1px 0 rgba(255, 255, 255, 0.9),
                        inset 0 -1px 0 rgba(0, 0, 0, 0.05)
                    `,
                    border: isHidden ? "none" : "2px solid rgba(229, 231, 235, 0.8)"
                }}
            >
                {/* Shimmer effect */}
                {!isHidden && (
                    <motion.div
                        className="absolute inset-0 rounded-full overflow-hidden pointer-events-none"
                        initial={false}
                    >
                        <motion.div
                            className="absolute inset-0"
                            style={{
                                background: "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.6) 50%, transparent 60%)"
                            }}
                            animate={{ x: ["-100%", "200%"] }}
                            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                        />
                    </motion.div>
                )}

                {/* Content */}
                <span className="relative flex items-center gap-2 text-lg font-semibold">
                    {getMessage()}
                </span>
            </motion.button>
        </div>
    );
}
