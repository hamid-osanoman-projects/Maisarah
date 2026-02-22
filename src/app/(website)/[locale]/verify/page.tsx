'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Search, AlertCircle, CheckCircle2, FileText, Calendar, Building2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useTranslations } from 'next-intl';

export default function VerifyCertificate() {
    const t = useTranslations('Verify');
    const [certId, setCertId] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<any>(null);
    const [error, setError] = useState('');

    const handleVerify = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!certId) return;

        setLoading(true);
        setError('');
        setResult(null);

        try {
            // In a real production system, the PDF would include a hidden metadata field 
            // or the filename would contain the verification hash.
            // For this implementation, we search by a substring of the ID or the filename.
            const { data, error } = await supabase
                .from('documents')
                .select('*, projects(name, type), profiles(company_name)')
                .ilike('file_name', `%${certId}%`) // Simple search logic for demo
                .limit(1)
                .single();

            if (error || !data) {
                throw new Error(t('failed'));
            }

            setResult(data);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 pt-32 pb-20 px-8">
            <div className="max-w-3xl mx-auto">
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
                        <ShieldCheck size={18} />
                        <span className="text-xs font-black uppercase tracking-widest">{t('subtitle')}</span>
                    </div>
                    <h1 className="text-5xl font-bold font-amiri text-gray-900 mb-4">{t('title')}</h1>
                    <p className="text-gray-500 font-cairo text-lg">
                        {t('description')}
                    </p>
                </div>

                <div className="bg-white p-2 rounded-[32px] shadow-2xl border border-gray-100 mb-12">
                    <form onSubmit={handleVerify} className="flex flex-col md:flex-row gap-2">
                        <div className="relative flex-1">
                            <input
                                type="text"
                                placeholder={t('placeholder')}
                                className="w-full bg-transparent px-8 py-5 text-lg font-bold outline-none placeholder:text-gray-300"
                                value={certId}
                                onChange={(e) => setCertId(e.target.value)}
                            />
                            <Search className="absolute right-6 top-6 text-gray-300 pointer-events-none" />
                        </div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="bg-primary text-white font-black px-12 py-5 rounded-[24px] hover:bg-primary/90 transition-all shadow-xl shadow-primary/20 disabled:opacity-50"
                        >
                            {loading ? '...' : t('button')}
                        </button>
                    </form>
                </div>

                <AnimatePresence mode="wait">
                    {error && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="bg-red-50 border border-red-100 p-8 rounded-[32px] flex items-center gap-6 text-red-600"
                        >
                            <div className="bg-red-100 p-4 rounded-2xl">
                                <AlertCircle size={32} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold font-amiri">{t('failed')}</h3>
                                <p className="font-cairo opacity-80">{error}</p>
                            </div>
                        </motion.div>
                    )}

                    {result && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="bg-white border border-green-100 p-10 rounded-[40px] shadow-xl relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-green-50 rounded-full translate-x-1/2 -translate-y-1/2 -z-0" />

                            <div className="relative z-10">
                                <div className="flex items-center gap-4 text-green-600 mb-8">
                                    <CheckCircle2 size={40} />
                                    <div>
                                        <h3 className="text-2xl font-bold font-amiri italic">{t('verified')}</h3>
                                        <p className="text-xs uppercase font-black tracking-widest opacity-60">{t('registryEntry')} {result.id.split('-')[0].toUpperCase()}</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-8 border-y border-gray-50">
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-3 text-gray-400">
                                            <Building2 size={16} />
                                            <span className="text-[10px] uppercase font-black tracking-widest">{t('issuedTo')}</span>
                                        </div>
                                        <p className="text-xl font-bold text-gray-900">{result.profiles.company_name}</p>
                                    </div>

                                    <div className="space-y-4">
                                        <div className="flex items-center gap-3 text-gray-400">
                                            <FileText size={16} />
                                            <span className="text-[10px] uppercase font-black tracking-widest">{t('docType')}</span>
                                        </div>
                                        <p className="text-xl font-bold text-gray-900">{result.file_name}</p>
                                    </div>

                                    <div className="space-y-4">
                                        <div className="flex items-center gap-3 text-gray-400">
                                            <Calendar size={16} />
                                            <span className="text-[10px] uppercase font-black tracking-widest">{t('issueDate')}</span>
                                        </div>
                                        <p className="text-xl font-bold text-gray-900">{new Date(result.created_at).toLocaleDateString('en-OM', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                                    </div>

                                    <div className="space-y-4">
                                        <div className="flex items-center gap-3 text-gray-400">
                                            <ShieldCheck size={16} />
                                            <span className="text-[10px] uppercase font-black tracking-widest">{t('integrityHash')}</span>
                                        </div>
                                        <p className="text-xs font-mono font-bold text-primary truncate max-w-[200px]">{result.id}</p>
                                    </div>
                                </div>

                                <div className="mt-8 flex justify-center">
                                    <p className="text-[10px] text-gray-300 font-bold uppercase tracking-[0.3em]">Official Digital Record • Sultanate of Oman</p>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
