"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import type { ConfessionFormData, DisplayTheme } from "@/types/confession";

// Import theme components
import ElegantView from "@/components/themes/ElegantView";
import FloralView from "@/components/themes/FloralView";
import VintageView from "@/components/themes/VintageView";
import FuturisticView from "@/components/themes/FuturisticView";

interface ConfessionPreviewProps {
    data: ConfessionFormData | null;
    isOpen: boolean;
    onClose: () => void;
}

// Convert form data to confession-like object for theme components
const formDataToConfession = (data: ConfessionFormData) => ({
    id: "preview",
    recipientName: data.recipientName,
    senderInitials: data.senderInitials,
    message: data.message,
    quote: data.quote,
    theme: data.theme,
    displayTheme: data.displayTheme,
    createdAt: Date.now(),
});

// Theme background styles
const themeBackgrounds: Record<DisplayTheme, string> = {
    elegant: "bg-gradient-to-br from-gray-50 via-white to-gray-100",
    floral: "bg-gradient-to-br from-pink-50 via-rose-50 to-pink-100",
    vintage: "bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-100",
    futuristic: "bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900",
};

export default function ConfessionPreview({ data, isOpen, onClose }: ConfessionPreviewProps) {
    if (!data) return null;

    const confession = formDataToConfession(data);
    const displayTheme = data.displayTheme || "elegant";
    const bgClass = themeBackgrounds[displayTheme];

    // Render the appropriate theme component
    const renderThemeView = () => {
        const props = {
            confession,
            typedMessage: data.message,
            isTyping: false,
        };

        switch (displayTheme) {
            case "floral":
                return <FloralView {...props} />;
            case "vintage":
                return <VintageView {...props} />;
            case "futuristic":
                return <FuturisticView {...props} />;
            case "elegant":
            default:
                return <ElegantView {...props} />;
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className={`fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 ${bgClass} overflow-y-auto`}
                    onClick={onClose}
                >
                    {/* Close button - fixed position */}
                    <motion.button
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ delay: 0.2 }}
                        onClick={onClose}
                        className={`fixed top-4 right-4 z-60 p-3 rounded-full transition-all shadow-lg ${displayTheme === "futuristic"
                                ? "bg-slate-800/80 hover:bg-slate-700 text-cyan-400 border border-cyan-500/30"
                                : "bg-white/90 hover:bg-white text-gray-600 border border-gray-200"
                            }`}
                    >
                        <X size={24} />
                    </motion.button>

                    {/* Preview Label */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ delay: 0.1 }}
                        className={`fixed top-4 left-1/2 -translate-x-1/2 z-60 px-5 py-2 rounded-full text-sm font-bold uppercase tracking-wider shadow-lg ${displayTheme === "futuristic"
                                ? "bg-gradient-to-r from-cyan-500 to-purple-500 text-white"
                                : displayTheme === "vintage"
                                    ? "bg-amber-600 text-white"
                                    : displayTheme === "floral"
                                        ? "bg-gradient-to-r from-pink-400 to-rose-400 text-white"
                                        : "bg-gray-800 text-white"
                            }`}
                    >
                        ✨ Preview Mode
                    </motion.div>

                    {/* Theme Content Container */}
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0, y: 30 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 30 }}
                        transition={{ type: "spring", damping: 25, stiffness: 200, delay: 0.1 }}
                        className="w-full max-w-3xl flex items-center justify-center min-h-[80vh] py-16"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {renderThemeView()}
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
