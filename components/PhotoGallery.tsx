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
    // Heart clip path - more natural heart shape
    const heartClipPath = "path('M 50 90 C 20 70 0 50 0 30 C 0 10 15 0 35 0 C 45 0 50 10 50 15 C 50 10 55 0 65 0 C 85 0 100 10 100 30 C 100 50 80 70 50 90 Z')";

    // Flower clip path (8 petals)
    const flowerClipPath = "polygon(50% 0%, 63% 12%, 80% 10%, 80% 27%, 100% 35%, 88% 50%, 100% 65%, 80% 73%, 80% 90%, 63% 88%, 50% 100%, 37% 88%, 20% 90%, 20% 73%, 0% 65%, 12% 50%, 0% 35%, 20% 27%, 20% 10%, 37% 12%)";

    const getFrameStyle = (frame: PhotoFrame) => {
        switch (frame) {
            case "heart":
                return {
                    clipPath: heartClipPath,
                    className: "w-28 h-28 sm:w-36 sm:h-36",
                };
            case "flower":
                return {
                    clipPath: flowerClipPath,
                    className: "w-28 h-28 sm:w-36 sm:h-36",
                };
            case "polaroid":
                return {
                    clipPath: undefined,
                    className: "w-26 h-34 sm:w-32 sm:h-40",
                    wrapper: "bg-white p-2 pb-10 shadow-xl rounded-sm",
                };
            case "sticker":
                return {
                    clipPath: undefined,
                    className: "w-26 h-26 sm:w-32 sm:h-32 rounded-2xl",
                    rotation: (index % 2 === 0 ? 8 : -8),
                };
            case "rounded":
            default:
                return {
                    clipPath: undefined,
                    className: "w-26 h-26 sm:w-32 sm:h-32 rounded-3xl shadow-lg",
                };
        }
    };

    const frameStyle = getFrameStyle(photo.frame);
    const baseRotation = frameStyle.rotation || 0;

    // Random floating position based on index (seeded random for consistency)
    const randomX = seededRandom(index + 100) * 40 - 20; // -20 to 20
    const randomY = seededRandom(index + 200) * 25 - 12; // -12 to 12
    const floatDuration = 4 + seededRandom(index + 300) * 3; // 4-7 seconds
    const floatDelay = seededRandom(index + 400) * 1.5; // 0-1.5 seconds delay

    // Theme-specific styling with enhanced shadows
    const themeStyles = {
        elegant: {
            shadow: "0 8px 30px rgba(0, 0, 0, 0.12), 0 4px 12px rgba(0, 0, 0, 0.06)",
            hoverShadow: "0 16px 50px rgba(0, 0, 0, 0.18), 0 8px 20px rgba(0, 0, 0, 0.08)",
            border: "2px solid rgba(255, 255, 255, 0.8)",
            filter: undefined as string | undefined,
        },
        floral: {
            shadow: "0 8px 30px rgba(244, 114, 182, 0.25), 0 4px 12px rgba(0, 0, 0, 0.08)",
            hoverShadow: "0 16px 50px rgba(244, 114, 182, 0.35), 0 8px 20px rgba(0, 0, 0, 0.1)",
            border: "3px solid rgba(255, 182, 193, 0.6)",
            filter: undefined as string | undefined,
        },
        vintage: {
            shadow: "0 8px 30px rgba(139, 69, 19, 0.2), 0 4px 12px rgba(0, 0, 0, 0.08)",
            hoverShadow: "0 16px 50px rgba(139, 69, 19, 0.3), 0 8px 20px rgba(0, 0, 0, 0.1)",
            border: "3px solid rgba(212, 175, 55, 0.5)",
            filter: "sepia(0.15)",
        },
        futuristic: {
            shadow: "0 8px 30px rgba(0, 191, 255, 0.3), 0 0 20px rgba(147, 112, 219, 0.2)",
            hoverShadow: "0 16px 50px rgba(0, 191, 255, 0.45), 0 0 30px rgba(147, 112, 219, 0.3)",
            border: "2px solid rgba(0, 191, 255, 0.4)",
            filter: undefined as string | undefined,
        },
    };

    const currentTheme = themeStyles[theme as keyof typeof themeStyles] || themeStyles.elegant;

    return (
        <motion.div
            initial={{ scale: 0, rotate: -15, opacity: 0 }}
            animate={{
                scale: 1,
                rotate: baseRotation,
                opacity: 1,
                x: [0, randomX, -randomX * 0.6, randomX * 0.8, 0],
                y: [0, randomY, -randomY * 0.8, randomY * 0.6, 0],
            }}
            transition={{
                scale: { type: "spring", stiffness: 180, damping: 18, delay: index * 0.12 },
                rotate: { type: "spring", stiffness: 180, damping: 18, delay: index * 0.12 },
                opacity: { duration: 0.4, delay: index * 0.12 },
                x: { duration: floatDuration, repeat: Infinity, ease: "easeInOut", delay: floatDelay },
                y: { duration: floatDuration * 0.85, repeat: Infinity, ease: "easeInOut", delay: floatDelay },
            }}
            whileHover={{
                scale: 1.18,
                rotate: 0,
                zIndex: 20,
                transition: { type: "spring", stiffness: 300, damping: 15 }
            }}
            className="relative cursor-pointer photo-frame-glow"
            style={{
                boxShadow: currentTheme.shadow,
                border: currentTheme.border,
                borderRadius: photo.frame === "polaroid" ? "4px" : photo.frame === "rounded" || photo.frame === "sticker" ? "1.5rem" : undefined,
                filter: currentTheme.filter,
            }}
        >
            {/* Polaroid wrapper */}
            {photo.frame === "polaroid" ? (
                <div className="bg-white p-2 pb-10 shadow-xl rounded-sm transform hover:shadow-2xl transition-all duration-300">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={photo.url}
                        alt={`Photo ${index + 1}`}
                        className="w-28 h-28 sm:w-32 sm:h-32 object-cover rounded-sm"
                    />
                    {/* Polaroid caption area */}
                    <div className="absolute bottom-3 left-0 right-0 text-center">
                        <motion.span
                            className="text-sm text-gray-400"
                            animate={{ scale: [1, 1.15, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        >
                            💕
                        </motion.span>
                    </div>
                </div>
            ) : (
                <div
                    className={`${frameStyle.className} overflow-hidden bg-gradient-to-br from-white/5 to-white/10`}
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
                    className="absolute -top-3 -right-3 text-2xl"
                    animate={{
                        scale: [1, 1.35, 1],
                        rotate: [0, 15, -15, 0]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                    style={{ filter: 'drop-shadow(0 2px 4px rgba(244, 114, 182, 0.4))' }}
                >
                    💕
                </motion.span>
            )}
            {photo.frame === "flower" && (
                <motion.span
                    className="absolute -bottom-3 -right-3 text-2xl"
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    style={{ filter: 'drop-shadow(0 2px 4px rgba(236, 72, 153, 0.4))' }}
                >
                    🌸
                </motion.span>
            )}
            {photo.frame === "sticker" && (
                <>
                    <motion.span
                        className="absolute -top-2 -left-2 text-lg"
                        animate={{ scale: [0.8, 1.2, 0.8], rotate: [0, 15, 0] }}
                        transition={{ duration: 1.8, repeat: Infinity }}
                    >
                        ✨
                    </motion.span>
                    <motion.span
                        className="absolute -bottom-2 -right-2 text-lg"
                        animate={{ scale: [1.2, 0.8, 1.2], rotate: [0, -15, 0] }}
                        transition={{ duration: 1.8, repeat: Infinity, delay: 0.9 }}
                    >
                        ✨
                    </motion.span>
                </>
            )}
            {photo.frame === "rounded" && (
                <motion.div
                    className="absolute inset-0 rounded-3xl pointer-events-none"
                    style={{
                        background: 'linear-gradient(135deg, rgba(255,255,255,0.3) 0%, transparent 50%)',
                    }}
                />
            )}
        </motion.div>
    );
};

export default function PhotoGallery({ photos, theme = "elegant" }: PhotoGalleryProps) {
    if (!photos || photos.length === 0) return null;

    return (
        <motion.div
            className="w-full py-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
        >
            {/* Gallery container with better spacing */}
            <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-10 min-h-[140px] px-4">
                {photos.map((photo, index) => (
                    <FramedPhoto
                        key={index}
                        photo={photo}
                        index={index}
                        theme={theme}
                    />
                ))}
            </div>

            {/* Decorative bottom element */}
            {photos.length > 0 && (
                <motion.div
                    className="flex justify-center mt-6"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                >
                    <div className="flex items-center gap-2 text-xs text-gray-400">
                        <span>✨</span>
                        <span>{photos.length} {photos.length === 1 ? 'photo' : 'photos'}</span>
                        <span>✨</span>
                    </div>
                </motion.div>
            )}
        </motion.div>
    );
}
