import { NextRequest, NextResponse } from 'next/server';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';
import { uploadToStorage, isSupabaseConfigured } from '@/lib/supabase';

// Generate unique ID for confession if not provided
function generateId(): string {
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let id = '';
    for (let i = 0; i < 8; i++) {
        id += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return id;
}

// Generate unique filename to prevent overwrites
function generateFilename(originalName: string): string {
    const ext = path.extname(originalName);
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(2, 8);
    return `${timestamp}_${random}${ext}`;
}

// Save file to local filesystem (fallback)
async function saveToLocal(
    confessionId: string,
    type: string,
    filename: string,
    buffer: Buffer
): Promise<string> {
    const uploadDir = path.join(process.cwd(), 'public', 'confess', confessionId, type);
    await mkdir(uploadDir, { recursive: true });

    const filePath = path.join(uploadDir, filename);
    await writeFile(filePath, buffer);

    return `/confess/${confessionId}/${type}/${filename}`;
}

export async function POST(request: NextRequest) {
    try {
        const formData = await request.formData();
        const file = formData.get('file') as File | null;
        const type = formData.get('type') as string | null; // 'image' or 'music'
        let confessionId = formData.get('confessionId') as string | null;

        // Validation
        if (!file) {
            return NextResponse.json(
                { error: 'No file provided' },
                { status: 400 }
            );
        }

        if (!type || !['image', 'music'].includes(type)) {
            return NextResponse.json(
                { error: 'Invalid type. Must be "image" or "music"' },
                { status: 400 }
            );
        }

        // Validate file type
        if (type === 'image') {
            if (!file.type.startsWith('image/')) {
                return NextResponse.json(
                    { error: 'Invalid file type. Must be an image' },
                    { status: 400 }
                );
            }
            // Max 2MB for images
            if (file.size > 2 * 1024 * 1024) {
                return NextResponse.json(
                    { error: 'Image file too large. Maximum is 2MB' },
                    { status: 400 }
                );
            }
        } else if (type === 'music') {
            if (!file.type.match(/audio\/(mp3|mpeg|wav|x-wav)/)) {
                return NextResponse.json(
                    { error: 'Invalid file type. Must be MP3 or WAV' },
                    { status: 400 }
                );
            }
            // Max 5MB for music
            if (file.size > 5 * 1024 * 1024) {
                return NextResponse.json(
                    { error: 'Music file too large. Maximum is 5MB' },
                    { status: 400 }
                );
            }
        }

        // Generate confession ID if not provided
        if (!confessionId) {
            confessionId = generateId();
        }

        // Generate unique filename
        const filename = generateFilename(file.name);

        // Get file buffer
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);

        let publicUrl: string;
        let storageType: 'supabase' | 'local' = 'local';

        // Try Supabase Storage first
        if (isSupabaseConfigured()) {
            const storagePath = `${confessionId}/${type}/${filename}`;
            const { url, error } = await uploadToStorage(storagePath, buffer, file.type);

            if (url && !error) {
                publicUrl = url;
                storageType = 'supabase';
            } else {
                // Fall back to local storage
                console.warn('Supabase upload failed, falling back to local:', error);
                publicUrl = await saveToLocal(confessionId, type, filename, buffer);
            }
        } else {
            // Supabase not configured, use local storage
            publicUrl = await saveToLocal(confessionId, type, filename, buffer);
        }

        return NextResponse.json({
            success: true,
            url: publicUrl,
            confessionId,
            filename,
            storageType,
        });

    } catch (error) {
        console.error('Upload error:', error);
        return NextResponse.json(
            { error: 'Failed to upload file' },
            { status: 500 }
        );
    }
}
