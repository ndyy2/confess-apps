// Local storage utilities for confessions
import type { Confession, ConfessionFormData } from "@/types/confession";

const STORAGE_KEY = "heartwhisper_confessions";

// Generate unique ID
function generateId(): string {
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let id = '';
    for (let i = 0; i < 8; i++) {
        id += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return id;
}

// Get all confessions from localStorage
export function getAllConfessions(): Record<string, Confession> {
    if (typeof window === "undefined") return {};

    try {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : {};
    } catch {
        return {};
    }
}

// Save confession to localStorage
export function saveConfession(formData: ConfessionFormData): Confession {
    const id = generateId();
    const confession: Confession = {
        id,
        recipientName: formData.recipientName,
        senderInitials: formData.senderInitials,
        message: formData.message,
        quote: formData.quote,
        theme: formData.theme,
        musicUrl: formData.musicUrl,
        musicType: formData.musicType,
        whatsappNumber: formData.whatsappNumber,
        whatsappReplyText: formData.whatsappReplyText,
        createdAt: Date.now(),
    };

    const confessions = getAllConfessions();
    confessions[id] = confession;

    if (typeof window !== "undefined") {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(confessions));
    }

    return confession;
}

// Get confession by ID
export function getConfession(id: string): Confession | null {
    const confessions = getAllConfessions();
    return confessions[id] || null;
}

// Mark confession as viewed
export function markAsViewed(id: string): void {
    const confessions = getAllConfessions();
    if (confessions[id] && !confessions[id].viewedAt) {
        confessions[id].viewedAt = Date.now();
        if (typeof window !== "undefined") {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(confessions));
        }
    }
}

// Delete confession
export function deleteConfession(id: string): void {
    const confessions = getAllConfessions();
    delete confessions[id];
    if (typeof window !== "undefined") {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(confessions));
    }
}

// Generate shareable URL
export function getShareableUrl(id: string): string {
    if (typeof window === "undefined") return "";
    return `${window.location.origin}/confess/${id}`;
}
