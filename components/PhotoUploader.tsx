"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ImagePlus, Check, Loader2 } from "lucide-react";
import type { PhotoItem, PhotoFrame } from "@/types/confession";
import { PHOTO_FRAMES } from "@/types/confession";

interface PhotoUploaderProps {
    photos: PhotoItem[];
    onChange: (photos: PhotoItem[]) => void;
    maxPhotos?: number;
    confessionId: string;
}

// Photo frame preview component
const FramedPhoto = ({ url, frame, size = "md" }: { url: string; frame: PhotoFrame; size?: "sm" | "md" | "lg" }) => {
    const sizes = {
        sm: "w-16 h-16",
        md: "w-24 h-24",
        lg: "w-32 h-32",
    };

    const frameStyles: Record<PhotoFrame, string> = {
        heart: "clip-path-heart",
        sticker: "rotate-3 shadow-xl rounded-lg border-4 border-white",
        polaroid: "bg-white p-1 pb-6 shadow-lg rounded-sm",
        rounded: "rounded-3xl shadow-md",
        flower: "clip-path-flower",
    };

    return (
        <div className={`relative ${sizes[size]} ${frameStyles[frame]} overflow-hidden`}>
            <img
                src={url}
                alt="Uploaded"
                className={`w-full h-full object-cover ${frame === 'polaroid' ? 'rounded-sm' : ''}`}
            />
        </div>
    );
};

export default function PhotoUploader({ photos, onChange, maxPhotos = 5, confessionId }: PhotoUploaderProps) {
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
    const [isUploading, setIsUploading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (!files || photos.length >= maxPhotos) return;

        setIsUploading(true);

        const uploadPromises = Array.from(files).slice(0, maxPhotos - photos.length).map(async (file) => {
            if (file.size > 2 * 1024 * 1024) {
                alert("File terlalu besar. Maksimal 2MB per foto.");
                return null;
            }

            const formData = new FormData();
            formData.append('file', file);
            formData.append('type', 'image');
            formData.append('confessionId', confessionId);

            try {
                const response = await fetch('/api/upload', {
                    method: 'POST',
                    body: formData,
                });

                const data = await response.json();

                if (!response.ok) {
                    alert(data.error || 'Gagal upload foto');
                    return null;
                }

                return { url: data.url, frame: "rounded" as PhotoFrame };
            } catch (error) {
                console.error('Upload error:', error);
                alert('Gagal upload foto');
                return null;
            }
        });

        const results = await Promise.all(uploadPromises);
        const newPhotos = results.filter((p): p is PhotoItem => p !== null);

        if (newPhotos.length > 0) {
            onChange([...photos, ...newPhotos]);
        }

        setIsUploading(false);

        // Reset input
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    const handleRemove = (index: number) => {
        const newPhotos = photos.filter((_, i) => i !== index);
        onChange(newPhotos);
        setSelectedIndex(null);
    };

    const handleFrameChange = (index: number, frame: PhotoFrame) => {
        const newPhotos = [...photos];
        newPhotos[index] = { ...newPhotos[index], frame };
        onChange(newPhotos);
    };

    return (
        <div className="space-y-4">
            {/* Photo Grid */}
            <div className="flex flex-wrap gap-3">
                {photos.map((photo, index) => (
                    <motion.div
                        key={index}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        className="relative group"
                        onClick={() => setSelectedIndex(selectedIndex === index ? null : index)}
                    >
                        <div className={`cursor-pointer transition-all ${selectedIndex === index ? "ring-2 ring-rose-400 ring-offset-2" : ""
                            }`}>
                            <FramedPhoto url={photo.url} frame={photo.frame} size="md" />
                        </div>

                        {/* Remove button */}
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                handleRemove(index);
                            }}
                            className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md"
                        >
                            <X size={14} />
                        </button>
                    </motion.div>
                ))}

                {/* Add Photo Button */}
                {photos.length < maxPhotos && (
                    <motion.button
                        type="button"
                        whileHover={{ scale: isUploading ? 1 : 1.05 }}
                        whileTap={{ scale: isUploading ? 1 : 0.95 }}
                        onClick={() => !isUploading && fileInputRef.current?.click()}
                        disabled={isUploading}
                        className={`w-24 h-24 rounded-2xl border-2 border-dashed border-rose-200 bg-rose-50/50 flex flex-col items-center justify-center gap-1 text-rose-400 transition-all ${isUploading ? 'opacity-70 cursor-wait' : 'hover:border-rose-300 hover:bg-rose-100/50'}`}
                    >
                        {isUploading ? (
                            <Loader2 size={24} className="animate-spin" />
                        ) : (
                            <ImagePlus size={24} />
                        )}
                        <span className="text-xs">{isUploading ? 'Uploading...' : `${photos.length}/${maxPhotos}`}</span>
                    </motion.button>
                )}
            </div>

            {/* Hidden file input */}
            <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={handleFileSelect}
                className="hidden"
            />

            {/* Frame Selector - shows when photo is selected */}
            <AnimatePresence>
                {selectedIndex !== null && photos[selectedIndex] && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                    >
                        <p className="text-sm text-gray-500 mb-2">Pilih frame untuk foto ini:</p>
                        <div className="flex flex-wrap gap-2">
                            {Object.values(PHOTO_FRAMES).map((frameConfig) => (
                                <motion.button
                                    key={frameConfig.id}
                                    type="button"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => handleFrameChange(selectedIndex, frameConfig.id as PhotoFrame)}
                                    className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm transition-all ${photos[selectedIndex].frame === frameConfig.id
                                        ? "bg-rose-500 text-white shadow-md"
                                        : "bg-white/70 border border-rose-200 text-gray-700 hover:bg-rose-50"
                                        }`}
                                >
                                    <span>{frameConfig.icon}</span>
                                    <span>{frameConfig.name}</span>
                                    {photos[selectedIndex].frame === frameConfig.id && (
                                        <Check size={14} />
                                    )}
                                </motion.button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Help text */}
            {photos.length === 0 && (
                <p className="text-xs text-gray-400 text-center">
                    Tambahkan foto untuk membuat confession lebih personal ✨
                </p>
            )}
        </div>
    );
}
