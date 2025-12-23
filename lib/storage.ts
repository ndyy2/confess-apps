// Storage utilities - supports both Supabase and localStorage
import type { Confession, ConfessionFormData, PhotoItem } from "@/types/confession";
import { supabase, isSupabaseConfigured, type SupabaseConfession } from "./supabase";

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

// Convert Supabase format to app format
function fromSupabase(data: SupabaseConfession): Confession {
    // Parse photos from JSON string
    let photos: PhotoItem[] | undefined;
    if (data.photos) {
        try {
            photos = JSON.parse(data.photos);
        } catch {
            photos = undefined;
        }
    }

    return {
        id: data.id,
        recipientName: data.recipient_name,
        senderInitials: data.sender_initials,
        message: data.message,
        quote: data.quote || undefined,
        theme: data.theme as 'blush' | 'lavender' | 'rose',
        displayTheme: data.display_theme as 'elegant' | 'floral' | 'vintage' | 'futuristic',
        musicUrl: data.music_url || undefined,
        musicType: data.music_type as 'preset' | 'custom' | undefined,
        whatsappNumber: data.whatsapp_number || undefined,
        whatsappReplyText: data.whatsapp_reply_text || undefined,
        photos,
        createdAt: new Date(data.created_at).getTime(),
        viewedAt: data.viewed_at ? new Date(data.viewed_at).getTime() : undefined,
    };
}

// Convert app format to Supabase format
function toSupabase(confession: Confession): Omit<SupabaseConfession, 'created_at' | 'viewed_at'> & { created_at?: string; viewed_at?: string } {
    return {
        id: confession.id,
        recipient_name: confession.recipientName,
        sender_initials: confession.senderInitials,
        message: confession.message,
        quote: confession.quote ?? null,
        theme: confession.theme,
        display_theme: confession.displayTheme,
        music_url: confession.musicUrl ?? null,
        music_type: confession.musicType ?? null,
        whatsapp_number: confession.whatsappNumber ?? null,
        whatsapp_reply_text: confession.whatsappReplyText ?? null,
        photos: confession.photos ? JSON.stringify(confession.photos) : null,
        created_at: new Date(confession.createdAt).toISOString(),
        viewed_at: confession.viewedAt ? new Date(confession.viewedAt).toISOString() : null,
    };
}

// ===== LOCALSTORAGE METHODS =====

function getAllConfessionsLocal(): Record<string, Confession> {
    if (typeof window === "undefined") return {};

    try {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : {};
    } catch {
        return {};
    }
}

function saveConfessionLocal(confession: Confession): void {
    const confessions = getAllConfessionsLocal();
    confessions[confession.id] = confession;

    if (typeof window !== "undefined") {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(confessions));
    }
}

function getConfessionLocal(id: string): Confession | null {
    const confessions = getAllConfessionsLocal();
    return confessions[id] || null;
}

function markAsViewedLocal(id: string): void {
    const confessions = getAllConfessionsLocal();
    if (confessions[id] && !confessions[id].viewedAt) {
        confessions[id].viewedAt = Date.now();
        if (typeof window !== "undefined") {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(confessions));
        }
    }
}

// ===== SUPABASE METHODS =====

async function saveConfessionSupabase(confession: Confession): Promise<void> {
    const { error } = await supabase
        .from('confessions')
        .insert([toSupabase(confession)]);

    if (error) {
        console.error('Supabase save error:', error);
        throw error;
    }
}

async function getConfessionSupabase(id: string): Promise<Confession | null> {
    const { data, error } = await supabase
        .from('confessions')
        .select('*')
        .eq('id', id)
        .single();

    if (error) {
        console.error('Supabase get error:', error);
        return null;
    }

    return data ? fromSupabase(data as SupabaseConfession) : null;
}

async function markAsViewedSupabase(id: string): Promise<void> {
    const { error } = await supabase
        .from('confessions')
        .update({ viewed_at: new Date().toISOString() })
        .eq('id', id)
        .is('viewed_at', null);

    if (error) {
        console.error('Supabase update error:', error);
    }
}

// ===== PUBLIC API (Auto-detects Supabase or localStorage) =====

export async function saveConfession(formData: ConfessionFormData): Promise<Confession> {
    const id = generateId();
    const confession: Confession = {
        id,
        recipientName: formData.recipientName,
        senderInitials: formData.senderInitials,
        message: formData.message,
        quote: formData.quote,
        theme: formData.theme,
        displayTheme: formData.displayTheme,
        musicUrl: formData.musicUrl,
        musicType: formData.musicType,
        whatsappNumber: formData.whatsappNumber,
        whatsappReplyText: formData.whatsappReplyText,
        photos: formData.photos,
        createdAt: Date.now(),
    };

    if (isSupabaseConfigured()) {
        try {
            await saveConfessionSupabase(confession);
        } catch (error) {
            console.warn('Supabase failed, falling back to localStorage:', error);
            saveConfessionLocal(confession);
        }
    } else {
        saveConfessionLocal(confession);
    }

    return confession;
}

export async function getConfession(id: string): Promise<Confession | null> {
    if (isSupabaseConfigured()) {
        try {
            return await getConfessionSupabase(id);
        } catch (error) {
            console.warn('Supabase failed, falling back to localStorage:', error);
            return getConfessionLocal(id);
        }
    } else {
        return getConfessionLocal(id);
    }
}

export async function markAsViewed(id: string): Promise<void> {
    if (isSupabaseConfigured()) {
        try {
            await markAsViewedSupabase(id);
        } catch (error) {
            console.warn('Supabase failed, falling back to localStorage:', error);
            markAsViewedLocal(id);
        }
    } else {
        markAsViewedLocal(id);
    }
}

// Delete confession (localStorage only for now)
export function deleteConfession(id: string): void {
    const confessions = getAllConfessionsLocal();
    delete confessions[id];
    if (typeof window !== "undefined") {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(confessions));
    }
}

// Generate shareable URL
export function getShareableUrl(id: string): string {
    if (typeof window === "undefined") return "";
    return `${window.location.origin}/c/${id}`;
}
