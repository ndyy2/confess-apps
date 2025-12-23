"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles, X } from "lucide-react";
import type { ConfessionFormData } from "@/types/confession";

interface ConfessionPreviewProps {
    data: ConfessionFormData | null;
    isOpen: boolean;
    onClose: () => void;
}

export default function ConfessionPreview({ data, isOpen, onClose }: ConfessionPreviewProps) {
    if (!data) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
                    onClick={onClose}
                >
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0, y: 50 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.8, opacity: 0, y: 50 }}
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                        className="relative w-full max-w-md glass-strong p-8 rounded-3xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Close button */}
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 p-2 rounded-full bg-white/50 hover:bg-white/80 transition-colors"
                        >
                            <X size={20} className="text-gray-600" />
                        </button>

                        {/* Preview Label */}
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-rose-400 text-white text-xs font-bold rounded-full uppercase tracking-wider">
                            Preview
                        </div>

                        {/* Decorative corners */}
                        <div className="absolute top-6 left-6 text-2xl opacity-40">🌸</div>
                        <div className="absolute top-6 right-10 text-2xl opacity-40">🌸</div>

                        {/* Content */}
                        <div className="pt-4 text-center">
                            {/* Recipient name with heartbeat */}
                            <motion.h2
                                className="text-3xl font-dancing font-bold text-rose-600 mb-4"
                                animate={{ scale: [1, 1.02, 1] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                            >
                                For: {data.recipientName}
                            </motion.h2>

                            {/* Optional quote */}
                            {data.quote && (
                                <motion.p
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="text-gray-500 italic mb-6 text-sm"
                                >
                                    "{data.quote}"
                                </motion.p>
                            )}

                            {/* Message */}
                            <div className="glass-pink p-6 rounded-2xl mb-6">
                                <p className="text-xl font-dancing text-gray-800 leading-relaxed">
                                    {data.message}
                                </p>
                            </div>

                            {/* Sender */}
                            <div className="flex items-center justify-center gap-2 text-gray-500">
                                <Heart size={14} fill="currentColor" className="text-rose-400" />
                                <span className="text-sm">From: {data.senderInitials}</span>
                                <Sparkles size={14} className="text-amber-400" />
                            </div>
                        </div>

                        {/* Bottom decoration */}
                        <div className="absolute bottom-6 left-6 text-2xl opacity-40">💕</div>
                        <div className="absolute bottom-6 right-6 text-2xl opacity-40">💕</div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
