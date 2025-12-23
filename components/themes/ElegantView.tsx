"use client";

import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import type { Confession } from "@/types/confession";

interface ElegantViewProps {
    confession: Confession;
    typedMessage: string;
    isTyping: boolean;
}

export default function ElegantView({ confession, typedMessage, isTyping }: ElegantViewProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-2xl mx-4"
        >
            {/* Minimalist Card */}
            <div
                className="bg-white/95 backdrop-blur-sm p-12 sm:p-16 rounded-lg relative overflow-hidden"
                style={{
                    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                    border: '1px solid rgba(0, 0, 0, 0.05)',
                }}
            >
                {/* Subtle corner accent */}
                <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-gray-200" />
                <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-gray-200" />

                {/* Recipient Name */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-center mb-8"
                >
                    <p className="text-sm uppercase tracking-widest text-gray-400 mb-2">For</p>
                    <h2 className="text-3xl sm:text-4xl font-serif text-gray-900">
                        {confession.recipientName}
                    </h2>
                </motion.div>

                {/* Quote */}
                {confession.quote && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="text-center mb-8 pb-8 border-b border-gray-200"
                    >
                        <p className="text-gray-500 italic text-sm">"{confession.quote}"</p>
                    </motion.div>
                )}

                {/* Message */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="min-h-[200px] flex items-center justify-center"
                >
                    <p className="text-xl sm:text-2xl text-gray-800 leading-relaxed text-center font-serif">
                        {isTyping ? typedMessage : confession.message}
                        {isTyping && (
                            <motion.span
                                className="inline-block w-0.5 h-6 bg-gray-800 ml-1 align-middle"
                                animate={{ opacity: [1, 0] }}
                                transition={{ duration: 0.7, repeat: Infinity }}
                            />
                        )}
                    </p>
                </motion.div>

                {/* Sender */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="text-center mt-12 pt-8 border-t border-gray-200"
                >
                    <div className="flex items-center justify-center gap-2 text-gray-500">
                        <Heart size={14} fill="currentColor" className="text-gray-400" />
                        <span className="text-sm tracking-wide">From: {confession.senderInitials}</span>
                        <Sparkles size={14} className="text-gray-400" />
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}
