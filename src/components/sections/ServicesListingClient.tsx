'use client';

import { Link } from '@/i18n/routing';
import { motion, Variants } from 'framer-motion';
import { ArrowRight, Sparkles, Inbox, ShieldCheck, TrendingUp, BarChart3 } from 'lucide-react';
import * as LucideIcons from 'lucide-react';

interface Service {
    title: string;
    slug: string;
    icon: string;
    description: string;
}

interface ServicesListingClientProps {
    services: Service[];
}

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.08,
            duration: 0.4
        }
    }
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            type: 'spring',
            stiffness: 260,
            damping: 20
        }
    }
};

export default function ServicesListingClient({ services }: ServicesListingClientProps) {
    return (
        <div className="min-h-screen bg-[#fcfcfc] selection:bg-primary selection:text-white">

            {/* High-Impact Brand Header */}
            <section className="relative pt-56 pb-32 px-8 bg-primary overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent pointer-events-none" />
                <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-white/5 rounded-full blur-[100px]" />

                <div className="max-w-7xl mx-auto relative z-10">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, ease: "circOut" }}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-white text-[10px] font-black uppercase tracking-[0.3em] mb-12"
                    >
                        <ShieldCheck size={14} className="text-white fill-white/20" />
                        Sovereign Capabilities Catalog
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1, ease: "circOut" }}
                        className="text-7xl md:text-[8rem] font-bold font-sans text-white mb-12 leading-[0.9] tracking-tighter"
                    >
                        Institutional <br />
                        <span className="text-white/40 italic">Excellence</span>.
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2, ease: "circOut" }}
                        className="text-xl md:text-2xl text-white/70 max-w-2xl font-cairo leading-relaxed"
                    >
                        Precision-driven auditing and strategic consultancy frameworks engineered for the Sultanate's 2026 economic trajectory.
                    </motion.p>
                </div>
            </section>

            {/* Premium Grid Section */}
            <section className="py-40 px-8">
                <div className="max-w-7xl mx-auto">
                    {services.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-center py-40 bg-white rounded-[4rem] border-2 border-dashed border-gray-100"
                        >
                            <Inbox size={64} className="mx-auto text-gray-200 mb-6" />
                            <p className="text-gray-400 font-bold uppercase tracking-widest text-xs italic">Catalog Synchronizing with Sanity CMS...</p>
                        </motion.div>
                    ) : (
                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-100px" }}
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12"
                        >
                            {services.map((s) => {
                                const IconComponent = (LucideIcons as any)[s.icon || 'Shield'] || LucideIcons.Shield;
                                return (
                                    <motion.div key={s.slug} variants={itemVariants}>
                                        <Link
                                            href={`/services/${s.slug}`}
                                            className="group p-12 bg-white rounded-[4rem] border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500 flex flex-col h-full relative overflow-hidden"
                                        >
                                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full translate-x-1/2 -translate-y-1/2 group-hover:scale-150 transition-transform duration-700" />

                                            <div className="w-20 h-20 bg-primary/5 text-primary rounded-3xl flex items-center justify-center mb-12 group-hover:bg-primary group-hover:text-white transition-all duration-500 group-hover:rotate-6 shadow-sm relative z-10">
                                                <IconComponent size={36} />
                                            </div>

                                            <h2 className="text-4xl font-bold mb-6 text-gray-950 group-hover:text-primary transition-colors tracking-tight leading-tight">
                                                {s.title}
                                            </h2>

                                            <p className="text-gray-500 text-sm leading-relaxed mb-12 line-clamp-3 font-cairo opacity-70 group-hover:opacity-100 transition-opacity">
                                                {s.description || 'Professional consultancy services tailored specifically for the Omani market, ensuring 100% compliance with local and international standards.'}
                                            </p>

                                            <div className="mt-auto flex items-center gap-2 text-primary font-black uppercase tracking-[0.2em] text-[10px] group-hover:gap-4 transition-all">
                                                Full Capability Blueprint
                                                <ArrowRight size={14} />
                                            </div>
                                        </Link>
                                    </motion.div>
                                );
                            })}
                        </motion.div>
                    )}
                </div>
            </section>

            {/* Insights Banner */}
            <section className="pb-40 px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="bg-gray-950 rounded-[5rem] p-16 md:p-24 flex flex-col lg:flex-row items-center justify-between gap-16 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px] -ml-48 -mt-48" />
                        <div className="relative z-10 max-w-xl">
                            <h2 className="text-5xl md:text-7xl font-bold font-sans text-white mb-8 tracking-tighter leading-tight">Need custom <span className="text-primary italic">advisory</span>?</h2>
                            <p className="text-white/50 text-xl font-cairo leading-relaxed">Our senior partners provide priority structural assessments for conglomerate entities.</p>
                        </div>
                        <div className="relative z-10 shrink-0">
                            <Link href="/contact" className="px-12 py-6 bg-primary text-white font-black rounded-[2.5rem] hover:scale-105 transition-transform text-xl shadow-2xl shadow-primary/20 flex items-center gap-3 active:scale-95 leading-none">
                                SECURE PARTNERSHIP
                                <ArrowRight size={24} />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
