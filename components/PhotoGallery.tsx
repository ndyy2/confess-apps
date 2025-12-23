"use client";

import { motion } from "framer-motion";
import type { PhotoItem, PhotoFrame } from "@/types/confession";

interface PhotoGalleryProps {
    photos: PhotoItem[];
    theme?: "elegant" | "floral" | "vintage" | "futuristic";
}

// Seeded pseudo-random for deterministic values
const seededRandom = (seed: number) => {
    const x = Math.sin(seed * 12.9898) * 43758.5453;
    return x - Math.floor(x);
};

// Frame styles with CSS clip-paths and styling
const FramedPhoto = ({
    photo,
    index,
    theme = "elegant"
}: {
    photo: PhotoItem;
    index: number;
    theme?: string;
}) => {
    // Heart clip path
    const heartClipPath = "polygon(50% 0%, 61% 11%, 75% 5%, 85% 20%, 100% 35%, 95% 55%, 75% 75%, 50% 100%, 25% 75%, 5% 55%, 0% 35%, 15% 20%, 25% 5%, 39% 11%)";

    // Flower clip path (8 petals)
    const flowerClipPath = "polygon(50% 0%, 63% 12%, 80% 10%, 80% 27%, 100% 35%, 88% 50%, 100% 65%, 80% 73%, 80% 90%, 63% 88%, 50% 100%, 37% 88%, 20% 90%, 20% 73%, 0% 65%, 12% 50%, 0% 35%, 20% 27%, 20% 10%, 37% 12%)";

    const getFrameStyle = (frame: PhotoFrame) => {
        switch (frame) {
            case "heart":
                return {
                    clipPath: heartClipPath,
                    className: "w-28 h-28 sm:w-32 sm:h-32",
                };
            case "flower":
                return {
                    clipPath: flowerClipPath,
                    className: "w-28 h-28 sm:w-32 sm:h-32",
                };
            case "polaroid":
                return {
                    clipPath: undefined,
                    className: "w-24 h-32 sm:w-28 sm:h-36",
                    wrapper: "bg-white p-2 pb-8 shadow-xl rounded-sm",
                };
            case "sticker":
                return {
                    clipPath: undefined,
                    className: "w-24 h-24 sm:w-28 sm:h-28 rounded-xl",
                    rotation: (index % 2 === 0 ? 6 : -6),
                };
            case "rounded":
            default:
                return {
                    clipPath: undefined,
                    className: "w-24 h-24 sm:w-28 sm:h-28 rounded-3xl shadow-lg",
                };
        }
    };

    const frameStyle = getFrameStyle(photo.frame);
    const baseRotation = frameStyle.rotation || 0;

    // Random floating position based on index (seeded random for consistency)
    const randomX = seededRandom(index + 100) * 30 - 15; // -15 to 15
    const randomY = seededRandom(index + 200) * 20 - 10; // -10 to 10
    const floatDuration = 3 + seededRandom(index + 300) * 2; // 3-5 seconds
    const floatDelay = seededRandom(index + 400) * 2; // 0-2 seconds delay

    // Theme-specific styling
    const themeStyles = {
        elegant: "shadow-lg",
        floral: "shadow-pink-200/50 shadow-lg",
        vintage: "sepia-[0.2] shadow-amber-200/50 shadow-lg border-2 border-amber-100",
        futuristic: "shadow-cyan-500/30 shadow-lg border border-cyan-400/30",
    };

    return (
        <motion.div
            initial={{ scale: 0, rotate: -10, x: 0, y: 0 }}
            animate={{
                scale: 1,
                rotate: baseRotation,
                x: [0, randomX, -randomX * 0.5, randomX * 0.7, 0],
                y: [0, randomY, -randomY * 0.7, randomY * 0.5, 0],
            }}
            transition={{
                scale: { type: "spring", stiffness: 200, damping: 15, delay: index * 0.15 },
                rotate: { type: "spring", stiffness: 200, damping: 15, delay: index * 0.15 },
                x: { duration: floatDuration, repeat: Infinity, ease: "easeInOut", delay: floatDelay },
                y: { duration: floatDuration * 0.8, repeat: Infinity, ease: "easeInOut", delay: floatDelay },
            }}
            whileHover={{ scale: 1.15, rotate: 0, zIndex: 10 }}
            className={`relative cursor-pointer ${themeStyles[theme as keyof typeof themeStyles] || themeStyles.elegant}`}
        >
            {/* Polaroid wrapper */}
            {photo.frame === "polaroid" ? (
                <div className="bg-white p-2 pb-8 shadow-xl rounded-sm transform hover:shadow-2xl transition-shadow">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={photo.url}
                        alt={`Photo ${index + 1}`}
                        className="w-24 h-24 sm:w-28 sm:h-28 object-cover"
                    />
                    {/* Polaroid caption area */}
                    <div className="absolute bottom-2 left-0 right-0 text-center">
                        <span className="text-xs text-gray-400 font-handwriting">💕</span>
                    </div>
                </div>
            ) : (
                <div
                    className={`${frameStyle.className} overflow-hidden`}
                    style={frameStyle.clipPath ? { clipPath: frameStyle.clipPath } : undefined}
                >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={photo.url}
                        alt={`Photo ${index + 1}`}
                        className="w-full h-full object-cover"
                    />
                </div>
            )}

            {/* Decorative elements based on frame */}
            {photo.frame === "heart" && (
                <motion.span
                    className="absolute -top-2 -right-2 text-xl"
                    animate={{ scale: [1, 1.3, 1], rotate: [0, 15, -15, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                >
                    💕
                </motion.span>
            )}
            {photo.frame === "flower" && (
                <motion.span
                    className="absolute -bottom-2 -right-2 text-xl"
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                >
                    🌸
                </motion.span>
            )}
            {photo.frame === "sticker" && (
                <motion.span
                    className="absolute -top-1 -left-1 text-sm"
                    animate={{ scale: [0.8, 1.1, 0.8] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                >
                    ✨
                </motion.span>
            )}
        </motion.div>
    );
};

export default function PhotoGallery({ photos, theme = "elegant" }: PhotoGalleryProps) {
    if (!photos || photos.length === 0) return null;

    return (
        <div className="w-full py-4">
            <div className="flex flex-wrap justify-center items-center gap-6 min-h-[120px]">
                {photos.map((photo, index) => (
                    <FramedPhoto
                        key={index}
                        photo={photo}
                        index={index}
                        theme={theme}
                    />
                ))}
            </div>
        </div>
    );
}

