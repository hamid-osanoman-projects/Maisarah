'use client';

import { motion } from 'framer-motion';
import { XCircle, RefreshCw, HelpCircle } from 'lucide-react';
import { Link } from '@/i18n/routing';

export default function PaymentCancel() {
    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center px-8">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-md w-full bg-white p-12 rounded-[40px] shadow-2xl border border-gray-100 text-center"
            >
                <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center text-red-500 mx-auto mb-8">
                    <XCircle size={40} />
                </div>

                <h1 className="text-3xl font-bold font-amiri text-gray-900 mb-4">Payment Cancelled</h1>
                <p className="text-gray-500 font-cairo mb-10 leading-relaxed">
                    The transaction was not completed. If you experienced any issues with Thawani Pay, please contact our support team.
                </p>

                <div className="space-y-4">
                    <Link
                        href="/portal/dashboard"
                        className="w-full bg-primary text-white font-bold py-4 rounded-2xl hover:bg-primary/90 transition-all flex items-center justify-center gap-2 group shadow-xl shadow-primary/20"
                    >
                        <RefreshCw size={18} />
                        Try Again from Dashboard
                    </Link>
                    <Link
                        href="/contact"
                        className="w-full bg-gray-50 text-gray-600 font-bold py-4 rounded-2xl hover:bg-gray-100 transition-all flex items-center justify-center gap-2"
                    >
                        <HelpCircle size={18} />
                        Contact Support
                    </Link>
                </div>

                <p className="mt-10 text-xs text-gray-400 font-bold uppercase tracking-widest">
                    Maisarah Auditing & Financial Consultancy
                </p>
            </motion.div>
        </div>
    );
}
