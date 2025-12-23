"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Heart, Sparkles, Copy, Check, ExternalLink } from "lucide-react";
import ConfessionForm from "@/components/ConfessionForm";
import ConfessionPreview from "@/components/ConfessionPreview";
import ShootingStars from "@/components/ShootingStars";
import RainbowOrbs from "@/components/RainbowOrbs";
import SecurityGate from "@/components/SecurityGate";
import { saveConfession, getShareableUrl } from "@/lib/storage";
import type { ConfessionFormData } from "@/types/confession";

// Floating hearts background
const FloatingHearts = () => {
  // Seeded pseudo-random for deterministic values
  const seededRandom = (seed: number) => {
    const x = Math.sin(seed * 12.9898) * 43758.5453;
    return x - Math.floor(x);
  };

  const hearts = useMemo(() =>
    Array.from({ length: 10 }).map((_, i) => ({
      id: i,
      x: seededRandom(i + 1) * 100,
      scale: seededRandom(i + 10) * 0.3 + 0.2,
      duration: seededRandom(i + 20) * 15 + 20,
      delay: seededRandom(i + 30) * 10,
      emoji: ["❤️", "💖", "💕", "🌸", "🤍"][i % 5],
    })), []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute text-2xl opacity-20 will-change-transform"
          style={{ left: `${heart.x}%`, scale: heart.scale }}
          initial={{ top: "110%" }}
          animate={{ top: "-10%" }}
          transition={{
            duration: heart.duration,
            repeat: Infinity,
            delay: heart.delay,
            ease: "linear"
          }}
        >
          {heart.emoji}
        </motion.div>
      ))}
    </div>
  );
};

export default function CreatorPage() {
  const [previewData, setPreviewData] = useState<ConfessionFormData | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [generatedUrl, setGeneratedUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (data: ConfessionFormData, confessionId: string) => {
    setIsLoading(true);

    try {
      const confession = await saveConfession(data, confessionId);
      const url = getShareableUrl(confession.id);
      setGeneratedUrl(url);
    } catch (error) {
      console.error('Failed to save confession:', error);
      alert('Failed to create confession. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePreview = (data: ConfessionFormData) => {
    setPreviewData(data);
    setShowPreview(true);
  };

  const copyToClipboard = async () => {
    if (!generatedUrl) return;

    try {
      await navigator.clipboard.writeText(generatedUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  return (
    <SecurityGate>
      <main className="min-h-[100dvh] w-full flex flex-col items-center justify-center p-4 sm:p-8 gradient-mesh overflow-hidden font-quicksand selection:bg-rose-200 relative">
        {/* Background effects */}
        <FloatingHearts />
        <RainbowOrbs />
        <ShootingStars />

        {/* Main content */}
        <div className="relative z-10 w-full max-w-lg mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-10"
          >
            <motion.div
              className="inline-block mb-4"
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <span className="text-5xl">💝</span>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl font-dancing font-bold bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 bg-clip-text text-transparent mb-3">
              HeartWhisper
            </h1>

            <p className="text-gray-500 font-medium">
              Create a personal confession link to share with that special someone
            </p>
          </motion.div>

          {/* Success Card with URL */}
          {generatedUrl ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="glass-strong p-8 rounded-3xl text-center"
            >
              {/* Celebration emoji */}
              <motion.div
                className="text-6xl mb-4"
                animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                🎉
              </motion.div>

              <h2 className="text-2xl font-dancing font-bold text-gray-800 mb-2">
                Your Confession is Ready!
              </h2>

              <p className="text-gray-500 mb-6">
                Share this magical link with your special someone
              </p>

              {/* URL display */}
              <div className="bg-rose-50/50 rounded-2xl p-4 mb-6">
                <p className="text-sm text-rose-600 font-mono break-all">
                  {generatedUrl}
                </p>
              </div>

              {/* Action buttons */}
              <div className="flex gap-3">
                <motion.button
                  onClick={copyToClipboard}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex-1 py-3 px-6 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${copied
                    ? 'bg-green-500 text-white'
                    : 'bg-gradient-to-r from-rose-500 to-pink-500 text-white'
                    }`}
                >
                  {copied ? <Check size={20} /> : <Copy size={20} />}
                  {copied ? 'Copied!' : 'Copy Link'}
                </motion.button>

                <motion.a
                  href={generatedUrl}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="py-3 px-6 rounded-xl font-bold bg-white/70 border-2 border-rose-200 text-rose-600 flex items-center justify-center gap-2"
                >
                  <ExternalLink size={20} />
                  Preview
                </motion.a>
              </div>

              {/* Create another */}
              <button
                onClick={() => setGeneratedUrl(null)}
                className="mt-6 text-gray-400 hover:text-gray-600 text-sm font-medium transition-colors"
              >
                Create another confession →
              </button>
            </motion.div>
          ) : (
            // Form Card
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-strong p-8 rounded-3xl"
              style={{
                boxShadow: `
                0 25px 60px rgba(244, 114, 182, 0.15),
                0 10px 30px rgba(0, 0, 0, 0.06),
                inset 0 1px 0 rgba(255, 255, 255, 0.9)
              `,
              }}
            >
              <ConfessionForm
                onSubmit={handleSubmit}
                onPreview={handlePreview}
                isLoading={isLoading}
              />
            </motion.div>
          )}

          {/* Footer */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-center text-gray-400 text-sm mt-8 flex items-center justify-center gap-2"
          >
            <span>Made with</span>
            <Heart size={14} fill="currentColor" className="text-rose-400" />
            <span>for romantics everywhere</span>
            <Sparkles size={14} className="text-amber-400" />
          </motion.p>
        </div>

        {/* Preview Modal */}
        <ConfessionPreview
          data={previewData}
          isOpen={showPreview}
          onClose={() => setShowPreview(false)}
        />
      </main>
    </SecurityGate>
  );
}
