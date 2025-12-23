# Supabase Setup Instructions

## Step 1: Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Sign up or log in
3. Click "New Project"
4. Fill in:
   - Project name: `heartwhisper` (or any name)
   - Database password: (save this securely)
   - Region: Choose closest to your users
5. Wait for project to be created (~2 minutes)

## Step 2: Create Database Table

1. In your Supabase dashboard, go to **SQL Editor**
2. Click "New Query"
3. Paste this SQL:

```sql
CREATE TABLE confessions (
  id TEXT PRIMARY KEY,
  recipient_name TEXT NOT NULL,
  sender_initials TEXT NOT NULL,
  message TEXT NOT NULL,
  quote TEXT,
  theme TEXT DEFAULT 'blush',
  display_theme TEXT DEFAULT 'elegant',
  music_url TEXT,
  music_type TEXT,
  whatsapp_number TEXT,
  whatsapp_reply_text TEXT,
  photos JSONB,  -- Array of photo items: [{url, frame}]
  created_at TIMESTAMP DEFAULT NOW(),
  viewed_at TIMESTAMP
);

-- Create index for faster lookups
CREATE INDEX idx_confessions_id ON confessions(id);
CREATE INDEX idx_confessions_created_at ON confessions(created_at DESC);
```

4. Click "Run" to execute

## Step 3: Get API Credentials

1. Go to **Project Settings** (gear icon)
2. Click **API** in the sidebar
3. Copy these values:
   - **Project URL** (looks like: `https://xxxxx.supabase.co`)
   - **anon public** key (long string)

## Step 4: Add to Environment Variables

1. In your project root, create `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=your-project-url-here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

2. Restart your dev server:

```bash
npm run dev
```

## Step 5: Enable Row Level Security (Optional but Recommended)

In SQL Editor, run:

```sql
-- Enable RLS
ALTER TABLE confessions ENABLE ROW LEVEL SECURITY;

-- Allow anyone to read confessions
CREATE POLICY "Anyone can read confessions"
ON confessions FOR SELECT
USING (true);

-- Allow anyone to insert confessions
CREATE POLICY "Anyone can create confessions"
ON confessions FOR INSERT
WITH CHECK (true);

-- Allow anyone to update viewed_at
CREATE POLICY "Anyone can update viewed_at"
ON confessions FOR UPDATE
USING (true)
WITH CHECK (true);
```

## Step 6: Create Storage Bucket (For File Uploads)

1. Go to **Storage** in the sidebar
2. Click **New Bucket**
3. Fill in:
   - **Name**: `confessions`
   - **Public bucket**: ✅ Enabled (required for files to be accessible)
4. Click **Create bucket**

### Set Storage Policy

In SQL Editor, run:

```sql
-- Enable public access to the confessions bucket
INSERT INTO storage.buckets (id, name, public)
VALUES ('confessions', 'confessions', true)
ON CONFLICT (id) DO UPDATE SET public = true;

-- Allow anyone to upload files
CREATE POLICY "Allow public uploads"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'confessions');

-- Allow anyone to read/download files
CREATE POLICY "Allow public access"
ON storage.objects FOR SELECT
USING (bucket_id = 'confessions');
```

## Verification

After setup, the app will automatically use Supabase instead of localStorage!

**File uploads**: When Supabase is configured, images and music will be stored in Supabase Storage. If not configured, files are saved locally.

## Migration (For Existing Tables)

If you already have the table and need to add the photos column, run:

```sql
-- Add photos column to existing table
ALTER TABLE confessions ADD COLUMN IF NOT EXISTS photos JSONB;
```
