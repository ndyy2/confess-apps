"use client";
import { motion } from "framer-motion";
import { useEffect, useState, useMemo } from "react";

interface Star {
    id: number;
    left: number;
    top: number;
    delay: number;
    duration: number;
    size: number;
}

export default function ShootingStars() {
    const [stars, setStars] = useState<Star[]>([]);

    // Generate new shooting stars periodically
    useEffect(() => {
        const createStar = () => {
            const newStar: Star = {
                id: Date.now() + Math.random(),
                left: Math.random() * 80 + 10,
                top: Math.random() * 30,
                delay: 0,
                duration: Math.random() * 1 + 1.5,
                size: Math.random() * 2 + 1
            };
            setStars(prev => [...prev, newStar]);

            // Remove star after animation
            setTimeout(() => {
                setStars(prev => prev.filter(s => s.id !== newStar.id));
            }, newStar.duration * 1000 + 500);
        };

        // Create initial stars
        for (let i = 0; i < 2; i++) {
            setTimeout(createStar, i * 1500);
        }

        // Create new stars periodically
        const interval = setInterval(createStar, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
            {stars.map((star) => (
                <motion.div
                    key={star.id}
                    className="absolute"
                    style={{
                        left: `${star.left}%`,
                        top: `${star.top}%`,
                    }}
                    initial={{ x: 0, y: 0, opacity: 1 }}
                    animate={{
                        x: 250 * star.size,
                        y: 250 * star.size,
                        opacity: 0
                    }}
                    transition={{
                        duration: star.duration,
                        ease: "easeIn",
                        delay: star.delay
                    }}
                >
                    {/* Star head */}
                    <div
                        className="bg-white rounded-full shadow-lg"
                        style={{
                            width: `${star.size * 4}px`,
                            height: `${star.size * 4}px`,
                            boxShadow: `0 0 ${star.size * 6}px ${star.size * 3}px rgba(255, 255, 255, 0.8), 
                                       0 0 ${star.size * 12}px ${star.size * 6}px rgba(255, 182, 193, 0.5)`
                        }}
                    />
                    {/* Trail */}
                    <div
                        className="absolute top-1/2 right-full -translate-y-1/2"
                        style={{
                            width: `${star.size * 40}px`,
                            height: `${star.size * 2}px`,
                            background: `linear-gradient(to left, rgba(255, 255, 255, 0.9), rgba(255, 182, 193, 0.5), transparent)`,
                            borderRadius: "9999px"
                        }}
                    />
                </motion.div>
            ))}
        </div>
    );
}
