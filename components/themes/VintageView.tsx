"use client";

import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import type { Confession } from "@/types/confession";

interface VintageViewProps {
    confession: Confession;
    typedMessage: string;
    isTyping: boolean;
}

export default function VintageView({ confession, typedMessage, isTyping }: VintageViewProps) {
    return (
        <motion.div
            initial={{ opacity: 0, rotateY: -5 }}
            animate={{ opacity: 1, rotateY: 0 }}
            transition={{ type: "spring", stiffness: 100 }}
            className="w-full max-w-2xl mx-4"
            style={{ perspective: "1000px" }}
        >
            {/* Vintage Letter/Scroll */}
            <div
                className="relative p-12 sm:p-16 rounded-sm overflow-hidden"
                style={{
                    background: 'linear-gradient(180deg, #fffacd 0%, #f5e6d3 100%)',
                    boxShadow: `
            0 10px 40px rgba(139, 69, 19, 0.3),
            inset 0 0 100px rgba(139, 69, 19, 0.05)
          `,
                    border: '3px solid #8b4513',
                    borderImage: 'linear-gradient(45deg, #8b4513, #d4af37, #8b4513) 1',
                }}
            >
                {/* Paper texture overlay */}
                <div
                    className="absolute inset-0 opacity-20 pointer-events-none"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                    }}
                />

                {/* Wax seal decoration */}
                <motion.div
                    className="absolute -top-6 left-1/2 -translate-x-1/2 z-20"
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", delay: 0.3 }}
                >
                    <div className="relative w-16 h-16 bg-gradient-to-br from-red-700 to-red-900 rounded-full flex items-center justify-center shadow-lg border-2 border-red-800">
                        <span className="text-2xl">💌</span>
                    </div>
                </motion.div>

                {/* Decorative corners */}
                <div className="absolute top-2 left-2 w-12 h-12 border-t-2 border-l-2 border-amber-600 opacity-40" />
                <div className="absolute top-2 right-2 w-12 h-12 border-t-2 border-r-2 border-amber-600 opacity-40" />
                <div className="absolute bottom-2 left-2 w-12 h-12 border-b-2 border-l-2 border-amber-600 opacity-40" />
                <div className="absolute bottom-2 right-2 w-12 h-12 border-b-2 border-r-2 border-amber-600 opacity-40" />

                <div className="relative z-10">
                    {/* Recipient Name */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="text-center mb-8"
                    >
                        <p className="text-xs uppercase tracking-widest text-amber-700 mb-2 font-serif">Dearest</p>
                        <h2 className="text-4xl sm:text-5xl font-script text-amber-900">
                            {confession.recipientName}
                        </h2>
                    </motion.div>

                    {/* Decorative line */}
                    <div className="flex items-center justify-center mb-6">
                        <div className="h-px bg-amber-600 flex-1 max-w-[100px]" />
                        <span className="mx-4 text-amber-600">❦</span>
                        <div className="h-px bg-amber-600 flex-1 max-w-[100px]" />
                    </div>

                    {/* Quote */}
                    {confession.quote && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.6 }}
                            className="text-center mb-8 pb-6 border-b border-amber-400/30"
                        >
                            <p className="text-amber-700 italic text-sm font-serif">"{confession.quote}"</p>
                        </motion.div>
                    )}

                    {/* Message */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                        className="min-h-[200px] flex items-center justify-center my-8"
                    >
                        <p className="text-xl sm:text-2xl text-amber-900 leading-relaxed text-center font-script">
                            {isTyping ? typedMessage : confession.message}
                            {isTyping && (
                                <motion.span
                                    className="inline-block w-0.5 h-6 bg-amber-900 ml-1 align-middle"
                                    animate={{ opacity: [1, 0] }}
                                    transition={{ duration: 0.7, repeat: Infinity }}
                                />
                            )}
                        </p>
                    </motion.div>

                    {/* Decorative line */}
                    <div className="flex items-center justify-center my-6">
                        <div className="h-px bg-amber-600 flex-1 max-w-[100px]" />
                        <span className="mx-4 text-amber-600">✦</span>
                        <div className="h-px bg-amber-600 flex-1 max-w-[100px]" />
                    </div>

                    {/* Sender */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1 }}
                        className="text-center mt-8"
                    >
                        <div className="flex items-center justify-center gap-2 text-amber-700">
                            <Heart size={14} fill="currentColor" />
                            <span className="text-sm font-serif">Yours truly, {confession.senderInitials}</span>
                            <Sparkles size={14} className="text-amber-500" />
                        </div>
                    </motion.div>
                </div>
            </div>
        </motion.div>
    );
}
