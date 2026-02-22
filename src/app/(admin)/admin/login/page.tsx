'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ShieldCheck, Mail, Lock, ChevronRight } from 'lucide-react';

export default function AdminLogin() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const { data: authData, error: authError } = await supabase.auth.signInWithPassword({ email, password });

        if (authError) {
            setError(authError.message);
        } else {
            // Check Role - STRICT ADMIN CHECK
            const { data: profile } = await supabase
                .from('profiles')
                .select('role')
                .eq('id', authData.user.id)
                .single();

            if (profile?.role === 'admin') {
                router.push('/admin');
            } else {
                await supabase.auth.signOut();
                setError("Unauthorized Access: Administrator credentials required.");
            }
        }
        setLoading(false);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#fdfaf6] relative overflow-hidden">
            {/* Professional Background Accents */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -mr-64 -mt-64" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -ml-64 -mb-64" />

            <div className="max-w-md w-full px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-white p-12 rounded-[2rem] shadow-2xl shadow-black/5 border border-gray-100"
                >
                    <div className="flex flex-col items-center mb-10">
                        <div className="w-20 h-20 bg-primary rounded-2xl flex items-center justify-center text-white text-4xl font-bold shadow-2xl shadow-primary/30 mb-6">
                            M
                        </div>
                        <h1 className="text-3xl font-bold font-amiri text-gray-900 text-center uppercase tracking-wider">
                            Admin <span className="text-primary">Studio</span>
                        </h1>
                        <p className="text-gray-400 text-sm mt-2 font-cairo">Maisarah Auditing & Financial Consultancy</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-6">
                        <div>
                            <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Staff Identity</label>
                            <div className="relative">
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-gray-50 border-gray-100 rounded-xl px-4 py-4 pl-12 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium text-gray-800"
                                    placeholder="admin@maisarah.om"
                                    required
                                />
                                <Mail className="absolute left-4 top-4 text-gray-300" size={20} />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Security Key</label>
                            <div className="relative">
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full bg-gray-50 border-gray-100 rounded-xl px-4 py-4 pl-12 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium text-gray-800"
                                    placeholder="••••••••"
                                    required
                                />
                                <Lock className="absolute left-4 top-4 text-gray-300" size={20} />
                            </div>
                        </div>

                        {error && (
                            <motion.div
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="flex items-start gap-3 p-4 bg-red-50 rounded-xl border border-red-100"
                            >
                                <ShieldCheck className="text-red-600 shrink-0" size={18} />
                                <p className="text-red-700 text-xs font-bold leading-relaxed">{error}</p>
                            </motion.div>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-primary text-white font-black py-5 rounded-2xl hover:bg-primary/95 transition-all flex items-center justify-center gap-3 shadow-xl shadow-primary/20 active:scale-95 group"
                        >
                            {loading ? (
                                <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                            ) : (
                                <>
                                    Authorize Access
                                    <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-12 text-center">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-50 text-[10px] text-gray-400 font-black uppercase tracking-[0.2em] border border-gray-100">
                            <ShieldCheck size={12} className="text-primary" />
                            Internal Security System
                        </div>
                    </div>
                </motion.div>

                <p className="text-center mt-8 text-gray-400 text-[10px] font-black uppercase tracking-[0.3em]">
                    © 2026 MAISARAH INFRASTRUCTURE
                </p>
            </div>
        </div>
    );
}
