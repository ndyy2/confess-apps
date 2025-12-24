import { createClient } from '@supabase/supabase-js'

// Supabase configuration
// For development, you can use placeholder values
// For production, set these in .env.local:
// NEXT_PUBLIC_SUPABASE_URL=your-project-url
// NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-key'

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
        persistSession: false, // We don't need auth sessions for this app
    },
    db: {
        schema: 'public',
    },
})

// Database types
export interface SupabaseConfession {
    id: string
    recipient_name: string
    sender_initials: string
    message: string
    quote: string | null
    theme: string
    display_theme: string
    music_url: string | null
    music_type: string | null
    whatsapp_number: string | null
    whatsapp_reply_text: string | null
    photos: string | null  // JSON string of PhotoItem[]
    created_at: string
    viewed_at: string | null
}

// Helper to check if Supabase is configured
export const isSupabaseConfigured = () => {
    return supabaseUrl !== 'https://placeholder.supabase.co' &&
        supabaseAnonKey !== 'placeholder-key'
}

// Storage bucket name for confessions
export const STORAGE_BUCKET = 'confessions'

// Upload file to Supabase Storage
export async function uploadToStorage(
    path: string,
    file: Buffer,
    contentType: string
): Promise<{ url: string | null; error: string | null }> {
    if (!isSupabaseConfigured()) {
        return { url: null, error: 'Supabase not configured' }
    }

    try {
        const { data, error } = await supabase.storage
            .from(STORAGE_BUCKET)
            .upload(path, file, {
                contentType,
                upsert: true, // Overwrite if exists
            })

        if (error) {
            console.error('Storage upload error:', error)
            return { url: null, error: error.message }
        }

        // Get public URL
        const { data: urlData } = supabase.storage
            .from(STORAGE_BUCKET)
            .getPublicUrl(data.path)

        return { url: urlData.publicUrl, error: null }
    } catch (error) {
        console.error('Storage upload exception:', error)
        return { url: null, error: 'Failed to upload file' }
    }
}

// Get public URL for a file in storage
export function getStorageUrl(path: string): string {
    const { data } = supabase.storage
        .from(STORAGE_BUCKET)
        .getPublicUrl(path)
    return data.publicUrl
}
