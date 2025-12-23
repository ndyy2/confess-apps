"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { Heart, Sparkles, Send, Eye, Music, Upload, Phone, MessageSquare, X, Palette, ImagePlus, Loader2 } from "lucide-react";
import type { ConfessionFormData, PhotoItem } from "@/types/confession";
import { MUSIC_PRESETS, DISPLAY_THEMES } from "@/types/confession";
import PhotoUploader from "@/components/PhotoUploader";

// Generate unique ID for confession
function generateId(): string {
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let id = '';
    for (let i = 0; i < 8; i++) {
        id += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return id;
}

interface ConfessionFormProps {
    onSubmit: (data: ConfessionFormData, confessionId: string) => void;
    onPreview: (data: ConfessionFormData) => void;
    isLoading?: boolean;
}

export default function ConfessionForm({ onSubmit, onPreview, isLoading }: ConfessionFormProps) {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [formData, setFormData] = useState<ConfessionFormData>({
        recipientName: "",
        senderInitials: "",
        message: "",
        quote: "",
        theme: "blush",
        displayTheme: "elegant",
        musicUrl: "",
        musicType: "preset",
        whatsappNumber: "",
        whatsappReplyText: "",
        photos: [],
    });
    const [errors, setErrors] = useState<Partial<Record<keyof ConfessionFormData, string>>>({});
    const [customMusicName, setCustomMusicName] = useState<string>("");
    const [musicMode, setMusicMode] = useState<"preset" | "upload">("preset");
    const [isMusicUploading, setIsMusicUploading] = useState(false);

    // Generate a unique confession ID for file uploads (stable across renders)
    const confessionId = useMemo(() => generateId(), []);

    const MAX_MESSAGE_LENGTH = 500;
    const MAX_QUOTE_LENGTH = 150;

    const validateForm = (): boolean => {
        const newErrors: typeof errors = {};

        if (!formData.recipientName.trim()) {
            newErrors.recipientName = "Who's the lucky one? 💕";
        }
        if (!formData.senderInitials.trim()) {
            newErrors.senderInitials = "Add your initials! 💌";
        } else if (formData.senderInitials.length > 4) {
            newErrors.senderInitials = "Keep it short & sweet! 🌸";
        }
        if (!formData.message.trim()) {
            newErrors.message = "Pour your heart out! 💖";
        } else if (formData.message.length < 10) {
            newErrors.message = "A bit more heart, please! 💝";
        }

        // Validate WA number if reply text is set
        if (formData.whatsappReplyText && !formData.whatsappNumber) {
            newErrors.whatsappNumber = "Add your WhatsApp number! 📱";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validateForm()) {
            onSubmit(formData, confessionId);
        }
    };

    const handlePreview = () => {
        if (formData.recipientName && formData.message) {
            onPreview(formData);
        }
    };

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            // Check file type
            if (!file.type.match(/audio\/(mp3|mpeg|wav|x-wav)/)) {
                alert("Please upload an MP3 or WAV file");
                return;
            }
            // Check file size (max 5MB)
            if (file.size > 5 * 1024 * 1024) {
                alert("File size must be less than 5MB");
                return;
            }

            setIsMusicUploading(true);
            setCustomMusicName(file.name);

            try {
                const formDataUpload = new FormData();
                formDataUpload.append('file', file);
                formDataUpload.append('type', 'music');
                formDataUpload.append('confessionId', confessionId);

                const response = await fetch('/api/upload', {
                    method: 'POST',
                    body: formDataUpload,
                });

                const data = await response.json();

                if (!response.ok) {
                    alert(data.error || 'Gagal upload musik');
                    setCustomMusicName('');
                    return;
                }

                setFormData({
                    ...formData,
                    musicUrl: data.url,
                    musicType: "custom"
                });
            } catch (error) {
                console.error('Upload error:', error);
                alert('Gagal upload musik');
                setCustomMusicName('');
            } finally {
                setIsMusicUploading(false);
            }
        }
    };

    const clearCustomMusic = () => {
        setFormData({ ...formData, musicUrl: "", musicType: "preset" });
        setCustomMusicName("");
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    const selectPresetMusic = (url: string) => {
        setFormData({ ...formData, musicUrl: url, musicType: "preset" });
        setCustomMusicName("");
        setMusicMode("preset");
    };

    const inputClasses = `
    w-full px-5 py-4 rounded-2xl
    bg-white/70 backdrop-blur-sm
    border-2 border-transparent
    focus:border-rose-300 focus:ring-4 focus:ring-rose-100
    transition-all duration-300
    text-gray-800 placeholder-gray-400
    font-medium
  `;

    const labelClasses = "block text-sm font-semibold text-rose-600 mb-2 flex items-center gap-2";

    return (
        <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-lg mx-auto space-y-6"
        >
            {/* Recipient Name */}
            <div>
                <label className={labelClasses}>
                    <Heart size={16} fill="currentColor" />
                    <span>Their Name</span>
                </label>
                <input
                    type="text"
                    value={formData.recipientName}
                    onChange={(e) => setFormData({ ...formData, recipientName: e.target.value })}
                    placeholder="Who holds your heart?"
                    className={`${inputClasses} ${errors.recipientName ? 'border-rose-400 animate-wiggle' : ''}`}
                />
                {errors.recipientName && (
                    <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-rose-500 text-sm mt-2 flex items-center gap-1"
                    >
                        {errors.recipientName}
                    </motion.p>
                )}
            </div>

            {/* Sender Initials */}
            <div>
                <label className={labelClasses}>
                    <Sparkles size={16} />
                    <span>Your Initials</span>
                </label>
                <input
                    type="text"
                    value={formData.senderInitials}
                    onChange={(e) => setFormData({ ...formData, senderInitials: e.target.value.toUpperCase() })}
                    placeholder="e.g. JD"
                    maxLength={4}
                    className={`${inputClasses} uppercase tracking-widest text-center max-w-[120px] ${errors.senderInitials ? 'border-rose-400 animate-wiggle' : ''}`}
                />
                {errors.senderInitials && (
                    <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-rose-500 text-sm mt-2"
                    >
                        {errors.senderInitials}
                    </motion.p>
                )}
            </div>

            {/* Message */}
            <div>
                <label className={labelClasses}>
                    <Send size={16} />
                    <span>Your Message</span>
                    <span className="ml-auto text-xs text-gray-400 font-normal">
                        {formData.message.length}/{MAX_MESSAGE_LENGTH}
                    </span>
                </label>
                <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value.slice(0, MAX_MESSAGE_LENGTH) })}
                    placeholder="Whisper your heart's secret..."
                    rows={4}
                    className={`${inputClasses} resize-none ${errors.message ? 'border-rose-400 animate-wiggle' : ''}`}
                />
                {errors.message && (
                    <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-rose-500 text-sm mt-2"
                    >
                        {errors.message}
                    </motion.p>
                )}
            </div>

            {/* Optional Quote */}
            <div>
                <label className={labelClasses}>
                    <span className="text-lg">&quot;</span>
                    <span>Optional Quote</span>
                    <span className="text-xs text-gray-400 font-normal">(Optional)</span>
                </label>
                <input
                    type="text"
                    value={formData.quote}
                    onChange={(e) => setFormData({ ...formData, quote: e.target.value.slice(0, MAX_QUOTE_LENGTH) })}
                    placeholder="A romantic quote to set the mood..."
                    className={inputClasses}
                />
            </div>

            {/* Photo Upload */}
            <div>
                <label className={labelClasses}>
                    <ImagePlus size={16} />
                    <span>Photos</span>
                    <span className="text-xs text-gray-400 font-normal">(Optional, max 5)</span>
                </label>
                <div className="bg-white/30 rounded-2xl p-4">
                    <PhotoUploader
                        photos={formData.photos || []}
                        onChange={(photos: PhotoItem[]) => setFormData({ ...formData, photos })}
                        maxPhotos={5}
                        confessionId={confessionId}
                    />
                </div>
            </div>

            {/* Music Selection */}
            <div>
                <label className={labelClasses}>
                    <Music size={16} />
                    <span>Background Music</span>
                    <span className="text-xs text-gray-400 font-normal">(Optional)</span>
                </label>

                {/* Music Mode Toggle */}
                <div className="flex gap-2 mb-3">
                    <button
                        type="button"
                        onClick={() => setMusicMode("preset")}
                        className={`flex-1 py-2 px-4 rounded-xl text-sm font-medium transition-all ${musicMode === "preset"
                            ? "bg-rose-500 text-white"
                            : "bg-white/50 text-gray-600 hover:bg-white/80"
                            }`}
                    >
                        🎵 Template
                    </button>
                    <button
                        type="button"
                        onClick={() => setMusicMode("upload")}
                        className={`flex-1 py-2 px-4 rounded-xl text-sm font-medium transition-all ${musicMode === "upload"
                            ? "bg-rose-500 text-white"
                            : "bg-white/50 text-gray-600 hover:bg-white/80"
                            }`}
                    >
                        📤 Upload File
                    </button>
                </div>

                {/* Preset Music Options */}
                {musicMode === "preset" && (
                    <div className="grid grid-cols-2 gap-3">
                        {MUSIC_PRESETS.map((preset) => (
                            <button
                                key={preset.id}
                                type="button"
                                onClick={() => selectPresetMusic(preset.url)}
                                className={`
                  py-3 px-4 rounded-xl font-medium text-sm
                  transition-all duration-300
                  ${formData.musicUrl === preset.url && formData.musicType === "preset"
                                        ? 'bg-gradient-to-r from-rose-400 to-pink-400 text-white shadow-lg scale-[1.02]'
                                        : 'bg-white/50 text-gray-600 hover:bg-white/80'
                                    }
                `}
                            >
                                {preset.label}
                            </button>
                        ))}
                    </div>
                )}

                {/* Upload Music */}
                {musicMode === "upload" && (
                    <div className="space-y-3">
                        {customMusicName ? (
                            <div className="flex items-center gap-3 p-4 bg-rose-50/50 rounded-xl">
                                {isMusicUploading ? (
                                    <Loader2 size={20} className="text-rose-500 animate-spin" />
                                ) : (
                                    <Music size={20} className="text-rose-500" />
                                )}
                                <span className="flex-1 text-sm text-gray-700 truncate">
                                    {isMusicUploading ? `Uploading ${customMusicName}...` : customMusicName}
                                </span>
                                {!isMusicUploading && (
                                    <button
                                        type="button"
                                        onClick={clearCustomMusic}
                                        className="p-1 rounded-full hover:bg-rose-100 transition-colors"
                                    >
                                        <X size={18} className="text-gray-500" />
                                    </button>
                                )}
                            </div>
                        ) : (
                            <label className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-rose-200 rounded-xl cursor-pointer hover:border-rose-400 hover:bg-rose-50/30 transition-all">
                                <Upload size={28} className="text-rose-400 mb-2" />
                                <span className="text-sm text-gray-600 font-medium">Click to upload MP3 or WAV</span>
                                <span className="text-xs text-gray-400 mt-1">Max 5MB</span>
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept="audio/mp3,audio/mpeg,audio/wav"
                                    onChange={handleFileUpload}
                                    className="hidden"
                                />
                            </label>
                        )}
                    </div>
                )}

                {formData.musicUrl && (
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-xs text-rose-400 mt-2 flex items-center gap-1"
                    >
                        🎵 Music will play when envelope opens
                    </motion.p>
                )}
            </div>

            {/* WhatsApp Reply Settings */}
            <div className="space-y-4 p-4 bg-green-50/50 rounded-2xl border border-green-200/50">
                <label className={`${labelClasses} text-green-600`}>
                    <Phone size={16} />
                    <span>WhatsApp Reply Button</span>
                    <span className="text-xs text-gray-400 font-normal">(Optional)</span>
                </label>

                <div>
                    <label className="block text-xs text-gray-500 mb-1">Your WhatsApp Number</label>
                    <input
                        type="tel"
                        value={formData.whatsappNumber}
                        onChange={(e) => setFormData({ ...formData, whatsappNumber: e.target.value.replace(/\D/g, '') })}
                        placeholder="e.g. 6281234567890"
                        className={`${inputClasses} ${errors.whatsappNumber ? 'border-green-400 animate-wiggle' : ''}`}
                    />
                    <p className="text-xs text-gray-400 mt-1">Include country code without + (e.g. 62 for Indonesia)</p>
                    {errors.whatsappNumber && (
                        <motion.p
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-green-600 text-sm mt-2"
                        >
                            {errors.whatsappNumber}
                        </motion.p>
                    )}
                </div>

                <div>
                    <label className="block text-xs text-gray-500 mb-1 flex items-center gap-1">
                        <MessageSquare size={12} />
                        Reply Message Template
                    </label>
                    <textarea
                        value={formData.whatsappReplyText}
                        onChange={(e) => setFormData({ ...formData, whatsappReplyText: e.target.value })}
                        placeholder="e.g. Hii! Aku terima perasaanmu 💕 Kapan kita bisa ketemu?"
                        rows={2}
                        className={`${inputClasses} resize-none text-sm`}
                    />
                    <p className="text-xs text-gray-400 mt-1">This message will be pre-filled when they click reply</p>
                </div>
            </div>

            {/* Display Theme Selection */}
            <div>
                <label className={labelClasses}>
                    <Palette size={16} />
                    <span>Display Style</span>
                </label>
                <p className="text-xs text-gray-500 mb-3">Choose how your confession will be presented</p>
                <div className="grid grid-cols-2 gap-3">
                    {(Object.keys(DISPLAY_THEMES) as Array<keyof typeof DISPLAY_THEMES>).map((themeKey) => {
                        const theme = DISPLAY_THEMES[themeKey];
                        return (
                            <button
                                key={theme.id}
                                type="button"
                                onClick={() => setFormData({ ...formData, displayTheme: theme.id })}
                                className={`
                                    p-4 rounded-xl text-left transition-all duration-300
                                    ${formData.displayTheme === theme.id
                                        ? 'bg-gradient-to-br from-purple-500 to-pink-500 text-white shadow-lg scale-[1.02]'
                                        : 'bg-white/50 text-gray-700 hover:bg-white/80 border-2 border-gray-200'
                                    }
                                `}
                            >
                                <div className="text-2xl mb-2">{theme.icon}</div>
                                <div className="font-bold text-sm mb-1">{theme.name}</div>
                                <div className={`text-xs ${formData.displayTheme === theme.id ? 'text-white/80' : 'text-gray-500'}`}>
                                    {theme.description}
                                </div>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Theme Selection */}
            <div>
                <label className={labelClasses}>
                    <span>🎨</span>
                    <span>Color Theme</span>
                </label>
                <div className="flex gap-3">
                    {(['blush', 'lavender', 'rose'] as const).map((theme) => (
                        <button
                            key={theme}
                            type="button"
                            onClick={() => setFormData({ ...formData, theme })}
                            className={`
                flex-1 py-3 px-4 rounded-xl font-medium capitalize
                transition-all duration-300
                ${formData.theme === theme
                                    ? 'bg-gradient-to-r from-rose-400 to-pink-400 text-white shadow-lg scale-105'
                                    : 'bg-white/50 text-gray-600 hover:bg-white/80'
                                }
              `}
                        >
                            {theme === 'blush' && '🌸'}
                            {theme === 'lavender' && '💜'}
                            {theme === 'rose' && '🌹'}
                            <span className="ml-1">{theme}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-4">
                <motion.button
                    type="button"
                    onClick={handlePreview}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 py-4 px-6 rounded-2xl font-bold text-rose-600 bg-white/70 border-2 border-rose-200 hover:border-rose-300 transition-all flex items-center justify-center gap-2"
                >
                    <Eye size={20} />
                    Preview
                </motion.button>

                <motion.button
                    type="submit"
                    disabled={isLoading}
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-[2] py-4 px-8 rounded-2xl font-bold text-white bg-gradient-to-r from-rose-500 via-pink-500 to-rose-500 bg-[length:200%_200%] animate-gradient shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                    {isLoading ? (
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        >
                            <Heart size={20} />
                        </motion.div>
                    ) : (
                        <>
                            <Sparkles size={20} />
                            Generate Link
                        </>
                    )}
                </motion.button>
            </div>
        </motion.form>
    );
}
