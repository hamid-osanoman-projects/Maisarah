'use client';

import { motion } from 'framer-motion';
import { PortableText } from '@portabletext/react';
import * as LucideIcons from 'lucide-react';
import { Link } from '@/i18n/routing';
import { MessageCircle, UserPlus, ArrowLeft, CheckCircle2, ShieldCheck, Globe, Zap } from 'lucide-react';

interface ServiceDetailClientProps {
    data: any;
    locale: string;
}

export default function ServiceDetailClient({ data, locale }: ServiceDetailClientProps) {
    const IconComponent = (LucideIcons as any)[data.icon || 'Shield'] || LucideIcons.Shield;

    const whatsappNumber = "+96800000000"; // Replace with actual number
    const whatsappMessage = encodeURIComponent(`Hello Maisarah Team, I would like to know more about the ${data.title} service.`);
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

    return (
        <div className="min-h-screen bg-[#fcfcfc] selection:bg-primary selection:text-white pb-32">

            {/* Immersive Header Block */}
            <section className="relative pt-60 pb-32 px-8 bg-primary overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent pointer-events-none" />
                <div className="max-w-7xl mx-auto relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <Link href="/services" className="inline-flex items-center gap-2 text-white/50 font-black uppercase tracking-[0.3em] text-[10px] mb-12 hover:text-white transition-colors group">
                            <ArrowLeft size={14} className="group-hover:-translate-x-2 transition-transform" />
                            Back to Intelligence Catalog
                        </Link>
                    </motion.div>

                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12">
                        <div className="max-w-4xl">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6, delay: 0.1 }}
                                className="flex items-center gap-6 mb-10"
                            >
                                <div className="w-24 h-24 bg-white/10 backdrop-blur-md text-white rounded-[2.5rem] flex items-center justify-center border border-white/20 shadow-2xl">
                                    <IconComponent size={44} />
                                </div>
                                <div className="px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white text-[10px] font-black uppercase tracking-widest">
                                    Active Regulatory Domain
                                </div>
                            </motion.div>

                            <motion.h1
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.7, delay: 0.2, type: 'spring' }}
                                className="text-7xl md:text-9xl font-bold font-sans text-white leading-[0.9] tracking-tighter"
                            >
                                {data.title}
                            </motion.h1>
                        </div>
                    </div>
                </div>
            </section>

            <div className="max-w-7xl mx-auto px-8 -mt-12 relative z-20">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

                    {/* Primary Intelligence Content */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="lg:col-span-7 bg-white p-12 md:p-20 rounded-[4rem] shadow-[0_40px_100px_rgba(0,0,0,0.05)] border border-gray-50"
                    >
                        <div className="prose prose-2xl prose-gray max-w-none mb-20 font-cairo leading-relaxed selection:bg-primary/10">
                            <PortableText value={data.description} />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-12 border-t border-gray-100">
                            {[
                                { title: locale === 'en' ? 'Quality Assurance' : 'ضمان الجودة', desc: locale === 'en' ? 'Adhering to ISAs.' : 'الالتزام بالمعايير الدولية.', icon: <ShieldCheck className="text-primary" /> },
                                { title: locale === 'en' ? 'Local Compliance' : 'الامتثال المحلي', desc: locale === 'en' ? 'Omani Law Experts.' : 'خبراء في القانون العماني.', icon: <Globe className="text-primary" /> },
                            ].map((feat, i) => (
                                <div key={i} className="p-10 rounded-[2.5rem] bg-gray-50/50 border border-gray-100 group hover:bg-white hover:border-primary/20 transition-all duration-500">
                                    <div className="mb-6">{feat.icon}</div>
                                    <h3 className="text-xl font-bold text-gray-950 mb-2">{feat.title}</h3>
                                    <p className="text-sm text-gray-500 font-cairo leading-relaxed opacity-70 group-hover:opacity-100 transition-opacity">{feat.desc}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Engagement Sidebar */}
                    <div className="lg:col-span-5">
                        <div className="sticky top-32 space-y-10">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.6, delay: 0.4 }}
                                className="p-12 bg-white rounded-[4rem] border border-gray-50 shadow-[0_40px_80px_rgba(0,0,0,0.08)] space-y-12 relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -mr-16 -mt-16" />

                                <div className="relative z-10">
                                    <span className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mb-4 block">Secure Engagement</span>
                                    <h3 className="text-4xl font-bold text-gray-950 mb-6 tracking-tight">Deploy Strategy.</h3>
                                    <p className="text-gray-500 text-lg font-cairo leading-relaxed opacity-80">
                                        Engage our certified structural consultants immediately to secure your firm's regulatory compliance for 2026.
                                    </p>
                                </div>

                                <div className="space-y-4 relative z-10">
                                    <Link
                                        href="/portal/register"
                                        className="w-full bg-primary text-white font-black py-7 rounded-[2rem] flex items-center justify-center gap-4 hover:bg-primary border-transparent hover:scale-[1.02] active:scale-[0.98] transition-all shadow-2xl shadow-primary/30 text-lg tracking-tight"
                                    >
                                        <UserPlus size={22} />
                                        ONBOARD NOW
                                    </Link>

                                    <a
                                        href={whatsappLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-full bg-white border-2 border-primary/10 text-primary font-black py-7 rounded-[2rem] flex items-center justify-center gap-4 hover:bg-primary/5 hover:border-primary/20 transition-all text-lg tracking-tight"
                                    >
                                        <MessageCircle size={22} />
                                        CONSULT VIA WHATSAPP
                                    </a>
                                </div>

                                <div className="pt-10 border-t border-gray-50 flex items-center justify-between relative z-10">
                                    <div className="flex -space-x-3">
                                        {[1, 2, 3, 4].map(i => (
                                            <div key={i} className="w-10 h-10 rounded-full border-4 border-white bg-gray-100 overflow-hidden shadow-sm">
                                                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 42}`} alt="Consultant" />
                                            </div>
                                        ))}
                                    </div>
                                    <div className="text-right">
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-tight">
                                            Institutional<br />
                                            <span className="text-primary italic">Assessment Active</span>
                                        </p>
                                    </div>
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6, delay: 0.5 }}
                                className="p-12 bg-gray-950 rounded-[4rem] text-white overflow-hidden relative group"
                            >
                                <div className="absolute top-0 right-0 w-40 h-40 bg-primary/20 rounded-full translate-x-1/2 -translate-y-1/2 blur-2xl group-hover:scale-150 transition-transform duration-700" />
                                <div className="relative z-10">
                                    <Zap className="text-primary mb-6" size={32} />
                                    <h4 className="text-2xl font-bold mb-4 tracking-tight">Need a Structural Quote?</h4>
                                    <p className="text-white/40 text-sm mb-8 leading-relaxed font-cairo">Our senior partners provide priority assessments for corporate conglomerate clients upon request.</p>
                                    <Link href="/contact" className="inline-flex items-center gap-2 text-sm font-black text-white hover:text-primary transition-colors border-b-2 border-white/10 pb-1">
                                        Contact Partnership Office
                                    </Link>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
