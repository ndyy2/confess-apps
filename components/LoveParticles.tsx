"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface Particle {
    id: number;
    x: number;
    y: number;
    emoji: string;
    scale: number;
    rotation: number;
    duration: number;
}

const EMOJIS = ["💖", "💕", "✨", "⭐", "🌟", "💗", "💓", "🎀", "🦋", "🌸"];

export default function LoveParticles() {
    const [particles, setParticles] = useState<Particle[]>([]);

    useEffect(() => {
        const createParticle = () => {
            const newParticle: Particle = {
                id: Date.now() + Math.random(),
                x: Math.random() * 100,
                y: 100 + Math.random() * 20,
                emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
                scale: Math.random() * 0.6 + 0.4,
                rotation: Math.random() * 360,
                duration: Math.random() * 3 + 4
            };
            setParticles(prev => [...prev, newParticle]);

            // Remove particle after animation
            setTimeout(() => {
                setParticles(prev => prev.filter(p => p.id !== newParticle.id));
            }, newParticle.duration * 1000);
        };

        // Create particles rapidly at start
        for (let i = 0; i < 20; i++) {
            setTimeout(createParticle, i * 100);
        }

        // Continue creating particles
        const interval = setInterval(createParticle, 200);

        // Stop after 5 seconds
        setTimeout(() => clearInterval(interval), 5000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-40">
            {particles.map((particle) => (
                <motion.div
                    key={particle.id}
                    className="absolute text-2xl"
                    style={{
                        left: `${particle.x}%`,
                        top: `${particle.y}%`,
                        scale: particle.scale
                    }}
                    initial={{
                        y: 0,
                        opacity: 1,
                        rotate: particle.rotation
                    }}
                    animate={{
                        y: -(window.innerHeight * 1.2),
                        opacity: [1, 1, 0],
                        rotate: particle.rotation + (particle.id % 2 === 0 ? 180 : -180),
                        x: ((particle.id % 10) / 10 - 0.5) * 200
                    }}
                    transition={{
                        duration: particle.duration,
                        ease: "easeOut"
                    }}
                >
                    {particle.emoji}
                </motion.div>
            ))}
        </div>
    );
}
