"use client";

import { motion } from "framer-motion";
import { FaHeart, FaFeatherAlt, FaPenFancy, FaStamp } from "react-icons/fa";
import { GiWaxSeal, GiScrollQuill, GiOldKing } from "react-icons/gi";
import { BsEnvelopePaperHeart } from "react-icons/bs";
import type { Confession } from "@/types/confession";
import PhotoGallery from "@/components/PhotoGallery";

interface VintageViewProps {
    confession: Confession;
    typedMessage: string;
    isTyping: boolean;
}

// Animated wax seal
const WaxSeal = () => (
    <motion.div
        className="absolute -top-8 left-1/2 -translate-x-1/2 z-20"
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.3 }}
    >
        <div className="relative">
            <div
                className="w-20 h-20 rounded-full flex items-center justify-center wax-seal-shadow"
                style={{
                    background: 'linear-gradient(135deg, #c41e3a 0%, #8b0000 50%, #c41e3a 100%)',
                }}
            >
                <motion.div
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                    <GiWaxSeal className="text-4xl text-red-200/80" />
                </motion.div>
            </div>
            {/* Wax drips */}
            <div
                className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-8 h-4 rounded-b-full"
                style={{ background: 'linear-gradient(180deg, #8b0000, #5c0000)' }}
            />
        </div>
    </motion.div>
);

// Corner decorations
const VintageCorner = ({ position }: { position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' }) => {
    const corners = {
        'top-left': 'top-3 left-3 border-t-2 border-l-2',
        'top-right': 'top-3 right-3 border-t-2 border-r-2',
        'bottom-left': 'bottom-3 left-3 border-b-2 border-l-2',
        'bottom-right': 'bottom-3 right-3 border-b-2 border-r-2',
    };

    return (
        <div className={`absolute w-16 h-16 ${corners[position]} border-amber-600/40`}>
            <motion.div
                className="absolute inset-0 flex items-center justify-center text-amber-600/30"
                animate={{ opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 3, repeat: Infinity }}
            >
                ❦
            </motion.div>
        </div>
    );
};

export default function VintageView({ confession, typedMessage, isTyping }: VintageViewProps) {
    return (
        <motion.div
            initial={{ opacity: 0, rotateY: -8, scale: 0.95 }}
            animate={{ opacity: 1, rotateY: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 80, damping: 18 }}
            className="w-full max-w-2xl mx-4"
            style={{ perspective: "1200px" }}
        >
            {/* Vintage Letter/Scroll */}
            <div
                className="relative p-10 sm:p-14 rounded-sm overflow-hidden paper-texture"
                style={{
                    background: 'linear-gradient(180deg, #fffacd 0%, #f5e6c8 50%, #ede0b8 100%)',
                    boxShadow: `
            0 15px 50px rgba(139, 69, 19, 0.25),
            0 5px 20px rgba(0, 0, 0, 0.15),
            inset 0 0 100px rgba(139, 69, 19, 0.05)
          `,
                    border: '3px solid #8b4513',
                }}
            >
                <WaxSeal />

                {/* Corner decorations */}
                <VintageCorner position="top-left" />
                <VintageCorner position="top-right" />
                <VintageCorner position="bottom-left" />
                <VintageCorner position="bottom-right" />

                {/* Aged paper edges effect */}
                <div className="absolute inset-0 pointer-events-none opacity-30">
                    <div className="absolute top-0 left-0 w-full h-4 bg-gradient-to-b from-amber-900/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 w-full h-4 bg-gradient-to-t from-amber-900/20 to-transparent" />
                    <div className="absolute top-0 left-0 w-4 h-full bg-gradient-to-r from-amber-900/20 to-transparent" />
                    <div className="absolute top-0 right-0 w-4 h-full bg-gradient-to-l from-amber-900/20 to-transparent" />
                </div>

                <div className="relative z-10 mt-8">
                    {/* Recipient Name */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="text-center mb-6"
                    >
                        <p className="text-xs uppercase tracking-[0.2em] text-amber-700/70 mb-2 flex items-center justify-center gap-2">
                            <GiScrollQuill className="text-amber-600" />
                            <span>My Dearest</span>
                            <GiScrollQuill className="text-amber-600 transform scale-x-[-1]" />
                        </p>
                        <h2 className="text-4xl sm:text-5xl font-script text-amber-900">
                            {confession.recipientName}
                        </h2>
                    </motion.div>

                    {/* Decorative divider */}
                    <div className="flex items-center justify-center my-6">
                        <div className="h-px bg-gradient-to-r from-transparent via-amber-600 to-transparent flex-1 max-w-[100px]" />
                        <motion.div
                            className="mx-4 text-amber-600"
                            animate={{ rotate: [0, 360] }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        >
                            <FaPenFancy />
                        </motion.div>
                        <div className="h-px bg-gradient-to-r from-transparent via-amber-600 to-transparent flex-1 max-w-[100px]" />
                    </div>

                    {/* Quote */}
                    {confession.quote && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.7 }}
                            className="text-center mb-8 px-4"
                        >
                            <p className="text-amber-700/80 italic text-sm font-serif">"{confession.quote}"</p>
                        </motion.div>
                    )}

                    {/* Message */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.9 }}
                        className="min-h-[180px] sm:min-h-[220px] flex items-center justify-center py-4 px-2"
                    >
                        <p className="text-xl sm:text-2xl text-amber-900 leading-relaxed text-center font-script">
                            {isTyping ? typedMessage : confession.message}
                            {isTyping && (
                                <motion.span
                                    className="inline-block w-0.5 h-6 bg-amber-800 ml-1 align-middle"
                                    animate={{ opacity: [1, 0] }}
                                    transition={{ duration: 0.7, repeat: Infinity }}
                                />
                            )}
                        </p>
                    </motion.div>

                    {/* Decorative divider */}
                    <div className="flex items-center justify-center my-6">
                        <div className="h-px bg-gradient-to-r from-transparent via-amber-600 to-transparent flex-1 max-w-[80px]" />
                        <span className="mx-3 text-amber-600">✦</span>
                        <div className="h-px bg-gradient-to-r from-transparent via-amber-600 to-transparent flex-1 max-w-[80px]" />
                    </div>

                    {/* Photo Gallery */}
                    {confession.photos && confession.photos.length > 0 && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1 }}
                            className="my-6"
                        >
                            <PhotoGallery photos={confession.photos} theme="vintage" />
                        </motion.div>
                    )}

                    {/* Sender */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.1 }}
                        className="text-center"
                    >
                        <div className="flex items-center justify-center gap-3 text-amber-700">
                            <BsEnvelopePaperHeart className="text-lg" />
                            <span className="text-sm font-serif italic">Yours faithfully, {confession.senderInitials}</span>
                            <motion.div
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                            >
                                <FaHeart className="text-red-700/70" />
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </motion.div>
    );
}
