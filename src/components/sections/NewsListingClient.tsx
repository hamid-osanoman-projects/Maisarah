'use client';

import { Link } from '@/i18n/routing';
import { motion, Variants } from 'framer-motion';
import { Calendar, ArrowRight, Rss, Clock, Inbox } from 'lucide-react';

interface NewsItem {
    title: string;
    slug: string;
    publishedAt: string;
    summary: string;
    category: string;
}

interface NewsListingClientProps {
    news: NewsItem[];
}

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            duration: 0.4
        }
    }
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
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

export default function NewsListingClient({ news }: NewsListingClientProps) {
    return (
        <div className="min-h-screen bg-[#fcfcfc] selection:bg-primary selection:text-white">
            {/* High-Impact Header */}
            <section className="relative pt-48 pb-32 px-8 bg-primary overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent pointer-events-none" />
                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="flex flex-col items-center text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, ease: "circOut" }}
                            className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-white text-[10px] font-black uppercase tracking-[0.2em] mb-8"
                        >
                            <Rss size={14} className="text-white fill-white/20" />
                            Official Briefing Center
                        </motion.div>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.1, ease: "circOut" }}
                            className="text-7xl md:text-9xl font-bold font-sans text-white mb-8 leading-tight tracking-tight"
                        >
                            Intelligence <span className="text-white/40">&</span> Updates
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2, ease: "circOut" }}
                            className="text-xl md:text-2xl text-white/70 max-w-2xl font-cairo leading-relaxed"
                        >
                            Monitoring the Sultanate's regulatory shift and high-level corporate auditing trends.
                        </motion.p>
                    </div>
                </div>
            </section>

            {/* Premium Archive Grid */}
            <section className="py-32 px-8">
                <div className="max-w-7xl mx-auto">
                    {news.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-center py-40 bg-white rounded-[4rem] border-2 border-dashed border-gray-100"
                        >
                            <Inbox size={64} className="mx-auto text-gray-200 mb-6" />
                            <p className="text-gray-400 font-bold uppercase tracking-widest text-xs italic">Awaiting Official Releases...</p>
                        </motion.div>
                    ) : (
                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
                        >
                            {news.map((item) => (
                                <motion.div key={item.slug} variants={itemVariants}>
                                    <Link
                                        href={`/news/${item.slug}`}
                                        className="group bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500 flex flex-col h-full relative overflow-hidden"
                                    >
                                        <div className="absolute top-0 left-0 w-1.5 h-full bg-primary origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-500" />

                                        <div className="flex justify-between items-start mb-10">
                                            <div className="px-3 py-1 rounded-full bg-gray-50 text-[10px] font-black uppercase tracking-widest text-gray-400 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                                                {item.category?.replace('-', ' ') || 'Insight'}
                                            </div>
                                            <div className="flex items-center gap-1.5 text-gray-400 italic">
                                                <Calendar size={12} />
                                                <span className="text-[10px] font-bold">
                                                    {new Date(item.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                                </span>
                                            </div>
                                        </div>

                                        <h2 className="text-3xl font-bold text-gray-900 group-hover:text-primary leading-tight mb-6 transition-all duration-300">
                                            {item.title}
                                        </h2>

                                        <p className="text-gray-500 text-sm leading-relaxed mb-10 line-clamp-3 font-cairo opacity-70 group-hover:opacity-100 transition-opacity">
                                            {item.summary}
                                        </p>

                                        <div className="mt-auto pt-8 border-t border-gray-50 flex items-center justify-between">
                                            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-primary">
                                                Full Article
                                                <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
                                            </div>
                                            <div className="flex items-center gap-1.5 text-gray-300">
                                                <Clock size={12} />
                                                <span className="text-[10px] font-bold">5 MIN READ</span>
                                            </div>
                                        </div>
                                    </Link>
                                </motion.div>
                            ))}
                        </motion.div>
                    )}
                </div>
            </section>

            {/* CTA Section - Subscription */}
            <section className="pb-32 px-8">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="bg-gray-900 rounded-[4rem] p-16 md:p-24 relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-[100px] -mr-32 -mt-32" />
                        <div className="relative z-10 max-w-2xl">
                            <h2 className="text-5xl md:text-7xl font-bold font-serif text-white mb-8">Stay ahead of the <span className="text-primary italic">curve</span>.</h2>
                            <p className="text-white/60 text-lg font-cairo mb-12">Join 500+ Omani executives who receive our weekly regulatory briefings directly in their inbox.</p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <input
                                    className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-white/20 outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all font-bold"
                                    placeholder="Enter corporate email..."
                                />
                                <button className="bg-primary text-white font-black px-10 py-4 rounded-2xl shadow-xl shadow-primary/20 hover:scale-105 transition-transform active:scale-95">
                                    SUBSCRIBE
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
