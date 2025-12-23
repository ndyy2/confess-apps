// Confession data types
export type DisplayTheme = 'elegant' | 'floral' | 'vintage' | 'futuristic'

export interface Confession {
    id: string;
    recipientName: string;
    senderInitials: string;
    message: string;
    quote?: string;
    theme: 'blush' | 'lavender' | 'rose';
    displayTheme: DisplayTheme;
    musicUrl?: string;
    musicType?: 'preset' | 'custom';
    whatsappNumber?: string;
    whatsappReplyText?: string;
    createdAt: number;
    viewedAt?: number;
}

export interface ConfessionFormData {
    recipientName: string;
    senderInitials: string;
    message: string;
    quote?: string;
    theme: 'blush' | 'lavender' | 'rose';
    displayTheme: DisplayTheme;
    musicUrl?: string;
    musicType?: 'preset' | 'custom';
    whatsappNumber?: string;
    whatsappReplyText?: string;
}

export const THEME_COLORS = {
    blush: {
        primary: '#FFB6C1',
        secondary: '#001F3F',
        gradient: 'from-rose-100 via-pink-50 to-rose-100',
    },
    lavender: {
        primary: '#E6E6FA',
        secondary: '#4B0082',
        gradient: 'from-purple-100 via-lavender-50 to-purple-100',
    },
    rose: {
        primary: '#FF007F',
        secondary: '#800020',
        gradient: 'from-rose-200 via-pink-100 to-rose-200',
    },
} as const;

// Preset romantic music options
export const MUSIC_PRESETS = [
    { id: 'none', label: 'No Music', url: '' },
    { id: 'romantic', label: '🎵 Romantic Piano', url: '/music/romantic.mp3' },
    { id: 'sweet', label: '🎶 Sweet Melody', url: '/music/sweet.mp3' },
    { id: 'dreamy', label: '✨ Dreamy Vibes', url: '/music/dreamy.mp3' },
] as const;

// Display theme configurations
export const DISPLAY_THEMES = {
    elegant: {
        id: 'elegant',
        name: 'Elegant Minimalist',
        description: 'Clean, sophisticated, timeless',
        icon: '✨',
        preview: '/previews/elegant.png',
    },
    floral: {
        id: 'floral',
        name: 'Dreamy Floral',
        description: 'Whimsical, romantic, nature-inspired',
        icon: '🌸',
        preview: '/previews/floral.png',
    },
    vintage: {
        id: 'vintage',
        name: 'Vintage Nostalgic',
        description: 'Retro, warm, storytelling',
        icon: '📜',
        preview: '/previews/vintage.png',
    },
    futuristic: {
        id: 'futuristic',
        name: 'Modern Futuristic',
        description: 'Bold, tech-inspired, dynamic',
        icon: '🚀',
        preview: '/previews/futuristic.png',
    },
} as const;
