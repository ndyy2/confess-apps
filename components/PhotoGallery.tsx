"use client";

import { motion } from "framer-motion";
import type { PhotoItem, PhotoFrame } from "@/types/confession";

interface PhotoGalleryProps {
    photos: PhotoItem[];
    theme?: "elegant" | "floral" | "vintage" | "futuristic";
}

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
    const rotation = frameStyle.rotation || 0;

    // Theme-specific styling
    const themeStyles = {
        elegant: "shadow-lg",
        floral: "shadow-pink-200/50 shadow-lg",
        vintage: "sepia-[0.2] shadow-amber-200/50 shadow-lg border-2 border-amber-100",
        futuristic: "shadow-cyan-500/30 shadow-lg border border-cyan-400/30",
    };

    return (
        <motion.div
            initial={{ scale: 0, rotate: -10 }}
            animate={{ scale: 1, rotate: rotation }}
            transition={{
                type: "spring",
                stiffness: 200,
                damping: 15,
                delay: index * 0.15
            }}
            whileHover={{ scale: 1.1, rotate: 0, zIndex: 10 }}
            className={`relative ${themeStyles[theme as keyof typeof themeStyles] || themeStyles.elegant}`}
        >
            {/* Polaroid wrapper */}
            {photo.frame === "polaroid" ? (
                <div className="bg-white p-2 pb-8 shadow-xl rounded-sm transform hover:shadow-2xl transition-shadow">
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
                    className="absolute -top-1 -right-1 text-lg"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                >
                    💕
                </motion.span>
            )}
            {photo.frame === "flower" && (
                <motion.span
                    className="absolute -bottom-1 -right-1 text-lg"
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                >
                    🌸
                </motion.span>
            )}
        </motion.div>
    );
};

export default function PhotoGallery({ photos, theme = "elegant" }: PhotoGalleryProps) {
    if (!photos || photos.length === 0) return null;

    return (
        <div className="w-full">
            <div className="flex flex-wrap justify-center gap-4 py-4">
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
