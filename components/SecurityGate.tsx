"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, Unlock, Eye, EyeOff, Heart } from "lucide-react";

interface SecurityGateProps {
    children: React.ReactNode;
}

// Default security code - can be changed by user
const DEFAULT_CODE = "1234";
const STORAGE_KEY = "heartwhisper_security_code";
const SESSION_KEY = "heartwhisper_authenticated";

export default function SecurityGate({ children }: SecurityGateProps) {
    // Use lazy initialization to check session storage
    const [isAuthenticated, setIsAuthenticated] = useState(() => {
        if (typeof window === "undefined") return false;
        return sessionStorage.getItem(SESSION_KEY) === "true";
    });
    const [isLoading, setIsLoading] = useState(() => {
        if (typeof window === "undefined") return true;
        return false; // If we can check sessionStorage, we're not loading
    });
    const [inputCode, setInputCode] = useState("");
    const [showCode, setShowCode] = useState(false);
    const [error, setError] = useState("");
    const [isSettingUp, setIsSettingUp] = useState(false);
    const [newCode, setNewCode] = useState("");
    const [confirmCode, setConfirmCode] = useState("");

    const getStoredCode = (): string => {
        if (typeof window === "undefined") return DEFAULT_CODE;
        return localStorage.getItem(STORAGE_KEY) || DEFAULT_CODE;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        const storedCode = getStoredCode();

        if (inputCode === storedCode) {
            setIsAuthenticated(true);
            sessionStorage.setItem(SESSION_KEY, "true");
        } else {
            setError("Kode salah! Coba lagi.");
            setInputCode("");
        }
    };

    const handleSetupCode = (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        if (newCode.length < 4) {
            setError("Kode minimal 4 karakter");
            return;
        }

        if (newCode !== confirmCode) {
            setError("Kode tidak cocok!");
            return;
        }

        localStorage.setItem(STORAGE_KEY, newCode);
        setIsAuthenticated(true);
        sessionStorage.setItem(SESSION_KEY, "true");
        setIsSettingUp(false);
    };

    if (isLoading) {
        return (
            <div className="min-h-[100dvh] w-full flex items-center justify-center gradient-mesh">
                <motion.div
                    animate={{ rotate: 360, scale: [1, 1.2, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="text-5xl"
                >
                    💖
                </motion.div>
            </div>
        );
    }

    if (isAuthenticated) {
        return <>{children}</>;
    }

    return (
        <main className="min-h-[100dvh] w-full flex flex-col items-center justify-center p-4 gradient-mesh overflow-hidden">
            <AnimatePresence mode="wait">
                {!isSettingUp ? (
                    // Login Screen
                    <motion.div
                        key="login"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="w-full max-w-sm"
                    >
                        <motion.div
                            className="text-center mb-8"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", delay: 0.2 }}
                        >
                            <motion.div
                                className="text-6xl mb-4"
                                animate={{ rotate: [0, 10, -10, 0] }}
                                transition={{ duration: 2, repeat: Infinity }}
                            >
                                🔐
                            </motion.div>
                            <h1 className="text-3xl font-dancing font-bold bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent">
                                HeartWhisper
                            </h1>
                            <p className="text-gray-500 mt-2">Masukkan kode keamanan</p>
                        </motion.div>

                        <motion.form
                            onSubmit={handleSubmit}
                            className="glass-strong p-8 rounded-3xl"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.3 }}
                        >
                            <div className="relative mb-6">
                                <Lock size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                                <input
                                    type={showCode ? "text" : "password"}
                                    value={inputCode}
                                    onChange={(e) => setInputCode(e.target.value)}
                                    placeholder="Kode keamanan..."
                                    className="w-full pl-12 pr-12 py-4 rounded-2xl bg-white/70 border-2 border-rose-100 focus:border-rose-300 focus:outline-none text-center text-xl tracking-widest font-mono"
                                    autoFocus
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowCode(!showCode)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                >
                                    {showCode ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>

                            {error && (
                                <motion.p
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="text-red-500 text-sm text-center mb-4"
                                >
                                    {error}
                                </motion.p>
                            )}

                            <motion.button
                                type="submit"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="w-full py-4 rounded-2xl bg-gradient-to-r from-rose-500 to-pink-500 text-white font-bold flex items-center justify-center gap-2 shadow-lg"
                            >
                                <Unlock size={20} />
                                Masuk
                            </motion.button>

                            <div className="mt-6 text-center">
                                <button
                                    type="button"
                                    onClick={() => setIsSettingUp(true)}
                                    className="text-sm text-gray-400 hover:text-rose-500 transition-colors"
                                >
                                    Ubah kode keamanan
                                </button>
                            </div>
                        </motion.form>

                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            className="text-center text-gray-400 text-xs mt-6 flex items-center justify-center gap-2"
                        >
                            <span>Default code:</span>
                            <code className="bg-gray-100 px-2 py-1 rounded">1234</code>
                        </motion.p>
                    </motion.div>
                ) : (
                    // Setup New Code Screen
                    <motion.div
                        key="setup"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="w-full max-w-sm"
                    >
                        <motion.div
                            className="text-center mb-8"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", delay: 0.2 }}
                        >
                            <motion.div
                                className="text-6xl mb-4"
                                animate={{ scale: [1, 1.1, 1] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                            >
                                🔑
                            </motion.div>
                            <h1 className="text-2xl font-dancing font-bold text-gray-800">
                                Buat Kode Baru
                            </h1>
                            <p className="text-gray-500 mt-2 text-sm">Minimal 4 karakter</p>
                        </motion.div>

                        <motion.form
                            onSubmit={handleSetupCode}
                            className="glass-strong p-8 rounded-3xl"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.3 }}
                        >
                            <div className="space-y-4 mb-6">
                                <div className="relative">
                                    <input
                                        type={showCode ? "text" : "password"}
                                        value={newCode}
                                        onChange={(e) => setNewCode(e.target.value)}
                                        placeholder="Kode baru..."
                                        className="w-full px-4 py-4 rounded-2xl bg-white/70 border-2 border-rose-100 focus:border-rose-300 focus:outline-none text-center text-xl tracking-widest font-mono"
                                        autoFocus
                                    />
                                </div>
                                <div className="relative">
                                    <input
                                        type={showCode ? "text" : "password"}
                                        value={confirmCode}
                                        onChange={(e) => setConfirmCode(e.target.value)}
                                        placeholder="Konfirmasi kode..."
                                        className="w-full px-4 py-4 rounded-2xl bg-white/70 border-2 border-rose-100 focus:border-rose-300 focus:outline-none text-center text-xl tracking-widest font-mono"
                                    />
                                </div>
                            </div>

                            <label className="flex items-center justify-center gap-2 mb-6 text-sm text-gray-500">
                                <input
                                    type="checkbox"
                                    checked={showCode}
                                    onChange={(e) => setShowCode(e.target.checked)}
                                    className="rounded border-gray-300"
                                />
                                Tampilkan kode
                            </label>

                            {error && (
                                <motion.p
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="text-red-500 text-sm text-center mb-4"
                                >
                                    {error}
                                </motion.p>
                            )}

                            <div className="flex gap-3">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setIsSettingUp(false);
                                        setNewCode("");
                                        setConfirmCode("");
                                        setError("");
                                    }}
                                    className="flex-1 py-4 rounded-2xl bg-gray-100 text-gray-600 font-bold"
                                >
                                    Batal
                                </button>
                                <motion.button
                                    type="submit"
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="flex-1 py-4 rounded-2xl bg-gradient-to-r from-rose-500 to-pink-500 text-white font-bold"
                                >
                                    Simpan
                                </motion.button>
                            </div>
                        </motion.form>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Footer */}
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="absolute bottom-6 text-xs text-gray-400 flex items-center gap-1"
            >
                Made with <Heart size={12} fill="currentColor" className="text-rose-400" /> by HeartWhisper
            </motion.p>
        </main>
    );
}
