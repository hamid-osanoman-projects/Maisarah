'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, FileText, Loader2 } from 'lucide-react';
import { Link } from '@/i18n/routing';
import { useLocale } from 'next-intl';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { finalizePayment } from '@/lib/actions/payment';

export default function PaymentSuccess() {
    const locale = useLocale();
    const searchParams = useSearchParams();
    const orderId = searchParams.get('orderId');
    const [verifying, setVerifying] = useState(true);

    useEffect(() => {
        const verify = async () => {
            if (orderId) {
                await finalizePayment(orderId);
            }
            setVerifying(false);
        };
        verify();
    }, [orderId]);

    return (
        <div className="min-h-screen bg-[#fcfaf7] flex items-center justify-center px-8">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-md w-full bg-white p-12 rounded-[3rem] shadow-2xl border border-gray-100 text-center relative overflow-hidden"
            >
                <div className="absolute top-0 left-0 w-full h-2 bg-green-500" />

                <div className="w-24 h-24 bg-green-50 rounded-3xl flex items-center justify-center text-green-500 mx-auto mb-8 rotate-3">
                    {verifying ? (
                        <Loader2 size={48} className="animate-spin" />
                    ) : (
                        <CheckCircle2 size={48} />
                    )}
                </div>

                <h1 className="text-4xl font-bold font-amiri text-gray-900 mb-4">
                    {verifying ? 'Verifying Payment...' : 'Payment Successful'}
                </h1>
                <p className="text-gray-500 font-cairo mb-10 leading-relaxed text-lg">
                    {verifying
                        ? 'Please wait while we secure your transaction details with Thawani Pay...'
                        : 'Your investment has been processed. Your project status has been automatically updated to reflect this settlement.'
                    }
                </p>

                <div className="space-y-4">
                    <Link
                        href="/portal/dashboard"
                        className="w-full bg-primary text-white font-black py-5 rounded-2xl hover:bg-primary/90 transition-all flex items-center justify-center gap-3 group shadow-xl shadow-primary/20"
                    >
                        Return to Dashboard
                        <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                <p className="mt-12 text-[10px] text-gray-400 font-black uppercase tracking-[0.3em]">
                    Maisarah Auditing Studio • Secure Gate
                </p>
            </motion.div>
        </div>
    );
}
