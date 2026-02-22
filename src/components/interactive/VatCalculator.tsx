'use client';

import { useState, useEffect } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { motion } from 'framer-motion';
import { Calculator, Download, ReceiptText, RefreshCcw } from 'lucide-react';
import { PDFDownloadLink } from '@react-pdf/renderer';
import { VatQuotePdf } from './VatQuotePdf';

export default function VatCalculator() {
    const [amount, setAmount] = useState<string>('');
    const [isClient, setIsClient] = useState(false);
    const t = useTranslations('Calculator');
    const locale = useLocale();

    useEffect(() => {
        setIsClient(true);
    }, []);

    const numAmount = parseFloat(amount) || 0;
    const vat = numAmount * 0.05;
    const total = numAmount + vat;

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-12 rounded-[3.5rem] shadow-[0_40px_80px_rgba(0,0,0,0.08)] w-full max-w-lg border border-gray-50 overflow-hidden relative"
        >
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl -mr-16 -mt-16" />

            <div className="flex items-center gap-4 mb-12">
                <div className="w-14 h-14 bg-primary text-white rounded-2xl flex items-center justify-center shadow-2xl shadow-primary/30">
                    <Calculator size={28} />
                </div>
                <div>
                    <h2 className="text-3xl font-bold font-sans tracking-tight text-gray-950">{t('title')}</h2>
                    <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mt-1">Sultanate Standard (5%)</p>
                </div>
            </div>

            <div className="space-y-10">
                <div className="space-y-3">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex justify-between">
                        {t('label')}
                        <span className="text-primary italic">Precision Entry</span>
                    </label>
                    <div className="relative group">
                        <input
                            type="number"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            placeholder="0.000"
                            className="w-full bg-gray-50 border-2 border-transparent rounded-[2rem] px-8 py-6 text-gray-950 outline-none focus:bg-white focus:border-primary/20 focus:ring-[15px] focus:ring-primary/5 transition-all text-4xl font-black font-sans tracking-tighter"
                        />
                        <div className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-300 font-black text-xs">OMR</div>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6">
                    <div className="bg-gray-50/50 p-8 rounded-[2.5rem] border border-gray-100/50 flex flex-col justify-center">
                        <span className="text-[10px] font-black text-gray-400 block uppercase tracking-widest mb-2 italic">{t('vat')}</span>
                        <div className="flex items-baseline gap-2">
                            <span className="text-4xl font-black text-primary font-sans tracking-tighter">
                                {vat.toLocaleString(undefined, { minimumFractionDigits: 3, maximumFractionDigits: 3 })}
                            </span>
                            <span className="text-xs font-bold text-primary">OMR</span>
                        </div>
                    </div>

                    <div className="bg-gray-950 p-10 rounded-[2.5rem] shadow-2xl shadow-black/20 flex flex-col justify-center relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full translate-x-1/2 -translate-y-1/2 group-hover:scale-150 transition-transform duration-700" />
                        <span className="text-[10px] font-black text-white/40 block uppercase tracking-widest mb-2 relative z-10">{t('total')}</span>
                        <div className="flex items-baseline gap-3 relative z-10">
                            <span className="text-5xl font-black text-white font-sans tracking-tight">
                                {total.toLocaleString(undefined, { minimumFractionDigits: 3, maximumFractionDigits: 3 })}
                            </span>
                            <span className="text-sm font-bold text-white/60 uppercase tracking-widest font-sans">OMR</span>
                        </div>
                    </div>
                </div>

                <div className="flex gap-4 pt-4">
                    <button
                        onClick={() => setAmount('')}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-4 bg-gray-100 text-gray-500 font-bold rounded-2xl hover:bg-gray-200 transition-all"
                    >
                        <RefreshCcw size={18} />
                    </button>

                    {isClient && amount && (
                        <PDFDownloadLink
                            document={<VatQuotePdf amount={numAmount} vat={vat} total={total} locale={locale} />}
                            fileName={`Maisarah_VAT_Quote_${amount}.pdf`}
                            className="flex-[3] flex items-center justify-center gap-2 px-4 py-4 bg-primary text-white font-bold rounded-2xl hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
                        >
                            {/* @ts-ignore */}
                            {({ loading }) => (
                                <>
                                    <Download size={18} />
                                    {loading ? '...' : t('download')}
                                </>
                            )}
                        </PDFDownloadLink>
                    )}

                    {!amount && (
                        <button
                            disabled
                            className="flex-[3] flex items-center justify-center gap-2 px-4 py-4 bg-gray-100 text-gray-300 font-bold rounded-2xl cursor-not-allowed"
                        >
                            <Download size={18} />
                            {t('download')}
                        </button>
                    )}
                </div>
            </div>
        </motion.div>
    );
}
