"use client";

import { motion } from "framer-motion";
import { FaHeart, FaPenFancy } from "react-icons/fa";
import { GiWaxSeal, GiScrollQuill } from "react-icons/gi";
import { BsEnvelopePaperHeart } from "react-icons/bs";
import type { Confession } from "@/types/confession";
import PhotoGallery from "@/components/PhotoGallery";

interface VintageViewProps {
    confession: Confession;
    typedMessage: string;
    isTyping: boolean;
}

// Enhanced animated wax seal
const WaxSeal = () => (
    <motion.div
        className="absolute -top-10 left-1/2 -translate-x-1/2 z-20"
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 180, damping: 15, delay: 0.35 }}
    >
        <div className="relative">
            <motion.div
                className="w-24 h-24 rounded-full flex items-center justify-center"
                style={{
                    background: 'linear-gradient(145deg, #dc2626 0%, #991b1b 45%, #7f1d1d 100%)',
                    boxShadow: `
                        0 8px 25px rgba(127, 29, 29, 0.5),
                        0 4px 10px rgba(0, 0, 0, 0.3),
                        inset 0 3px 6px rgba(255, 255, 255, 0.25),
                        inset 0 -2px 4px rgba(0, 0, 0, 0.2)
                    `,
                }}
                animate={{ rotate: [0, 3, -3, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
                <GiWaxSeal className="text-4xl text-red-200/70" style={{ filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.3))' }} />
            </motion.div>
            {/* Wax drips */}
            <div
                className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-10 h-5 rounded-b-full"
                style={{ background: 'linear-gradient(180deg, #991b1b, #7f1d1d)' }}
            />
            <div
                className="absolute -bottom-1 left-1/4 w-3 h-3 rounded-full"
                style={{ background: '#7f1d1d' }}
            />
        </div>
    </motion.div>
);

// Enhanced corner decorations
const VintageCorner = ({ position }: { position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' }) => {
    const corners = {
        'top-left': 'top-4 left-4 border-t-2 border-l-2',
        'top-right': 'top-4 right-4 border-t-2 border-r-2',
        'bottom-left': 'bottom-4 left-4 border-b-2 border-l-2',
        'bottom-right': 'bottom-4 right-4 border-b-2 border-r-2',
    };

    return (
        <div className={`absolute w-20 h-20 ${corners[position]} border-amber-600/35 rounded`}>
            <motion.div
                className="absolute inset-0 flex items-center justify-center text-amber-600/25 text-lg"
                animate={{ opacity: [0.25, 0.5, 0.25] }}
                transition={{ duration: 4, repeat: Infinity }}
            >
                ❦
            </motion.div>
        </div>
    );
};

export default function VintageView({ confession, typedMessage, isTyping }: VintageViewProps) {
    return (
        <motion.div
            initial={{ opacity: 0, rotateY: -10, scale: 0.95 }}
            animate={{ opacity: 1, rotateY: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 70, damping: 16 }}
            className="w-full max-w-2xl mx-4"
            style={{ perspective: "1500px" }}
        >
            {/* Premium Vintage Letter */}
            <div
                className="relative p-12 sm:p-16 rounded-md overflow-hidden paper-texture"
                style={{
                    background: 'linear-gradient(175deg, #fffdf0 0%, #fdf6e0 30%, #f5e6c8 70%, #ede0b8 100%)',
                    boxShadow: `
                        0 25px 70px rgba(139, 69, 19, 0.22),
                        0 8px 25px rgba(0, 0, 0, 0.12),
                        inset 0 0 120px rgba(139, 69, 19, 0.04),
                        inset 0 1px 0 rgba(255, 255, 255, 0.5)
                    `,
                    border: '4px solid',
                    borderImage: 'linear-gradient(135deg, #d4af37 0%, #8b4513 50%, #d4af37 100%) 1',
                }}
            >
                <WaxSeal />

                {/* Corner decorations */}
                <VintageCorner position="top-left" />
                <VintageCorner position="top-right" />
                <VintageCorner position="bottom-left" />
                <VintageCorner position="bottom-right" />

                {/* Aged paper edges effect */}
                <div className="absolute inset-0 pointer-events-none opacity-25">
                    <div className="absolute top-0 left-0 w-full h-6 bg-gradient-to-b from-amber-900/25 to-transparent" />
                    <div className="absolute bottom-0 left-0 w-full h-6 bg-gradient-to-t from-amber-900/25 to-transparent" />
                    <div className="absolute top-0 left-0 w-6 h-full bg-gradient-to-r from-amber-900/25 to-transparent" />
                    <div className="absolute top-0 right-0 w-6 h-full bg-gradient-to-l from-amber-900/25 to-transparent" />
                </div>

                {/* Coffee stain effect (subtle) */}
                <div
                    className="absolute top-1/4 right-8 w-12 h-12 rounded-full opacity-[0.04]"
                    style={{
                        background: 'radial-gradient(circle, #8b4513 0%, transparent 70%)',
                    }}
                />

                <div className="relative z-10 mt-10">
                    {/* Recipient Name */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.55 }}
                        className="text-center mb-8"
                    >
                        <p className="text-xs uppercase tracking-[0.25em] text-amber-700/60 mb-3 flex items-center justify-center gap-3">
                            <GiScrollQuill className="text-amber-600/70 text-lg" />
                            <span className="font-serif">My Dearest</span>
                            <GiScrollQuill className="text-amber-600/70 text-lg transform scale-x-[-1]" />
                        </p>
                        <h2 className="text-4xl sm:text-5xl font-script text-amber-900" style={{ textShadow: '0 1px 2px rgba(139, 69, 19, 0.1)' }}>
                            {confession.recipientName}
                        </h2>
                    </motion.div>

                    {/* Decorative divider */}
                    <div className="flex items-center justify-center my-8">
                        <div className="h-px bg-gradient-to-r from-transparent via-amber-600/60 to-transparent flex-1 max-w-[120px]" />
                        <motion.div
                            className="mx-5 text-amber-600/70"
                            animate={{ rotate: [0, 360] }}
                            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                        >
                            <FaPenFancy size={16} />
                        </motion.div>
                        <div className="h-px bg-gradient-to-r from-transparent via-amber-600/60 to-transparent flex-1 max-w-[120px]" />
                    </div>

                    {/* Quote */}
                    {confession.quote && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.75 }}
                            className="text-center mb-10 px-6"
                        >
                            <p className="text-amber-700/70 italic text-sm font-serif tracking-wide">&quot;{confession.quote}&quot;</p>
                        </motion.div>
                    )}

                    {/* Message */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.95 }}
                        className="min-h-[200px] sm:min-h-[250px] flex items-center justify-center py-6 px-4"
                    >
                        <p className="text-xl sm:text-2xl text-amber-900 leading-[2] text-center font-script">
                            {isTyping ? typedMessage : confession.message}
                            {isTyping && (
                                <motion.span
                                    className="inline-block w-0.5 h-7 bg-amber-800 ml-1 align-middle"
                                    animate={{ opacity: [1, 0] }}
                                    transition={{ duration: 0.75, repeat: Infinity }}
                                />
                            )}
                        </p>
                    </motion.div>

                    {/* Decorative divider */}
                    <div className="flex items-center justify-center my-8">
                        <div className="h-px bg-gradient-to-r from-transparent via-amber-600/50 to-transparent flex-1 max-w-[100px]" />
                        <motion.span
                            className="mx-4 text-amber-600/60"
                            animate={{ scale: [1, 1.1, 1] }}
                            transition={{ duration: 3, repeat: Infinity }}
                        >
                            ✦
                        </motion.span>
                        <div className="h-px bg-gradient-to-r from-transparent via-amber-600/50 to-transparent flex-1 max-w-[100px]" />
                    </div>

                    {/* Photo Gallery */}
                    {confession.photos && confession.photos.length > 0 && (
                        <motion.div
                            initial={{ opacity: 0, y: 25 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1.05 }}
                            className="my-8"
                        >
                            <PhotoGallery photos={confession.photos} theme="vintage" />
                        </motion.div>
                    )}

                    {/* Sender */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.15 }}
                        className="text-center mt-8"
                    >
                        <div className="flex items-center justify-center gap-4 text-amber-700">
                            <BsEnvelopePaperHeart className="text-xl" />
                            <span className="text-sm font-serif italic tracking-wide">Yours faithfully, {confession.senderInitials}</span>
                            <motion.div
                                animate={{ scale: [1, 1.25, 1] }}
                                transition={{ duration: 1.8, repeat: Infinity }}
                            >
                                <FaHeart className="text-red-700/60" style={{ filter: 'drop-shadow(0 1px 2px rgba(127, 29, 29, 0.3))' }} />
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </motion.div>
    );
}
