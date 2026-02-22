'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Lock, Mail, ChevronRight, UserPlus } from 'lucide-react';

export default function PortalLogin() {
    const t = useTranslations('Portal');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();
    const locale = useLocale();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const { data: authData, error: authError } = await supabase.auth.signInWithPassword({ email, password });

        if (authError) {
            setError(authError.message);
        } else {
            // Check Role
            const { data: profile } = await supabase
                .from('profiles')
                .select('role')
                .eq('id', authData.user.id)
                .single();

            if (profile?.role === 'client') {
                router.push(`/${locale}/portal/dashboard`);
            } else {
                await supabase.auth.signOut();
                setError("Access Denied: This portal is for clients only.");
            }
        }
        setLoading(false);
    };

    return (
        <div className="min-h-screen pt-40 pb-20 px-8 bg-gray-50">
            <div className="max-w-md mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white p-10 rounded-3xl shadow-2xl shadow-primary/5 border border-gray-100"
                >
                    <div className="flex justify-center mb-8">
                        <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-white text-3xl font-bold shadow-xl shadow-primary/20">
                            M
                        </div>
                    </div>

                    <h1 className="text-3xl font-bold font-amiri text-center mb-2">{t('login')}</h1>
                    <p className="text-gray-500 text-center mb-8">{t('secure')}</p>

                    <form onSubmit={handleLogin} className="space-y-6">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">{t('email')}</label>
                            <div className="relative">
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-gray-50 border-gray-200 rounded-xl px-4 py-3 pl-11 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                    placeholder="name@company.om"
                                    required
                                />
                                <Mail className="absolute left-4 top-3.5 text-gray-400" size={18} />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">{t('password')}</label>
                            <div className="relative">
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full bg-gray-50 border-gray-200 rounded-xl px-4 py-3 pl-11 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                    placeholder="••••••••"
                                    required
                                />
                                <Lock className="absolute left-4 top-3.5 text-gray-400" size={18} />
                            </div>
                        </div>

                        {error && (
                            <p className="text-red-600 text-sm bg-red-50 p-3 rounded-lg border border-red-100">{error}</p>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-primary text-white font-bold py-4 rounded-xl hover:bg-primary/90 transition-all flex items-center justify-center gap-2 group shadow-lg shadow-primary/20"
                        >
                            {loading ? '...' : t('signIn')}
                            <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </form>

                    <div className="mt-10 pt-8 border-t border-gray-100 text-center">
                        <p className="text-gray-500 text-sm mb-4">{t('noAccount')}</p>
                        <button className="text-primary font-bold flex items-center gap-2 mx-auto hover:underline">
                            <UserPlus size={18} />
                            {t('contactAdmin')}
                        </button>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
