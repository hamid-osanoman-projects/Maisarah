'use client';

import { motion } from 'framer-motion';
import { Target, ShieldCheck, Zap, ArrowRight, Award, Users2, Landmark } from 'lucide-react';

export default function AboutClient() {
    return (
        <div className="min-h-screen bg-[#fcfcfc] selection:bg-primary selection:text-white">

            {/* The Visionary Header */}
            <section className="relative pt-60 pb-32 px-8 bg-primary overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent pointer-events-none" />
                <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/5 rounded-full blur-[100px]" />

                <div className="max-w-7xl mx-auto relative z-10">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-white text-[10px] font-black uppercase tracking-[0.3em] mb-12"
                    >
                        <Landmark size={14} className="text-white fill-white/20" />
                        Heritage & Excellence
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.1, type: 'spring' }}
                        className="text-7xl md:text-[8rem] font-bold font-sans text-white mb-12 leading-[0.9] tracking-tighter"
                    >
                        Foundation <br />
                        <span className="text-white/40 italic">of Trust</span>.
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-xl md:text-3xl text-white/70 max-w-3xl font-cairo leading-relaxed"
                    >
                        Maisarah is a premier auditory powerhouse based in Muscat, where global standards meet uncompromising Omani expertise to engineer business resilience.
                    </motion.p>
                </div>
            </section>

            {/* Core Statistics / Values */}
            <section className="py-40 px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <h2 className="text-5xl md:text-7xl font-bold font-sans text-gray-950 mb-12 tracking-tighter leading-tight">
                                Empowering Omani <br />
                                <span className="text-primary italic">Enterprises</span>.
                            </h2>
                            <p className="text-xl text-gray-500 font-cairo leading-relaxed mb-16">
                                Since our inception, we have been the silent architects of compliance for the Sultanate's leading corporate entities. We don't just audit—we provide the structural integrity required to scale in a 2026 economic landscape.
                            </p>

                            <div className="grid grid-cols-2 gap-12 pt-12 border-t border-gray-100">
                                <div>
                                    <p className="text-6xl font-black text-primary font-sans tracking-tighter mb-2">10+</p>
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-loose">Decades of <br />Institutional Prowess</p>
                                </div>
                                <div>
                                    <p className="text-6xl font-black text-primary font-sans tracking-tighter mb-2">100%</p>
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-loose">Regulatory <br />Alignment Rate</p>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="relative"
                        >
                            <div className="aspect-square bg-white rounded-[5rem] shadow-[0_50px_100px_rgba(0,0,0,0.08)] border border-gray-50 p-2 relative overflow-hidden flex items-center justify-center group">
                                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-3xl" />
                                <div className="w-32 h-32 bg-primary rounded-[2.5rem] flex items-center justify-center text-6xl font-black text-white shadow-2xl shadow-primary/40 group-hover:rotate-12 transition-transform duration-700 relative z-10">
                                    M
                                </div>
                            </div>

                            <motion.div
                                initial={{ y: 50, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.4 }}
                                className="absolute -bottom-12 -left-12 bg-gray-950 p-12 rounded-[3.5rem] shadow-2xl border border-white/10 max-w-sm"
                            >
                                <Target className="text-primary mb-6" size={32} />
                                <p className="text-[10px] font-black text-white/40 mb-4 uppercase tracking-[0.2em]">Our Mandate</p>
                                <p className="font-sans text-2xl font-bold text-white leading-tight tracking-tight">
                                    "Engineered trust for a scalable Sultanate."
                                </p>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Principles */}
            <section className="pb-40 px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {[
                            { title: 'INTEGRITY', desc: 'Unwavering sovereign ethics in every structural audit we perform.', icon: <ShieldCheck className="text-primary" /> },
                            { title: 'INNOVATION', desc: 'Deploying next-gen financial intelligence for Vision 2026 readiness.', icon: <Zap className="text-primary" /> },
                            { title: 'EXCELLENCE', desc: 'Striving for global benchmark standards in local practice.', icon: <Award className="text-primary" /> },
                        ].map((val, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                viewport={{ once: true }}
                                className="p-16 rounded-[4rem] bg-white border border-gray-100 hover:border-primary/20 transition-all duration-500 group"
                            >
                                <div className="mb-10 w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-500">
                                    {val.icon}
                                </div>
                                <h3 className="text-2xl font-bold font-sans mb-6 text-gray-950 tracking-tight">{val.title}</h3>
                                <p className="text-gray-500 leading-relaxed font-cairo opacity-70 group-hover:opacity-100 transition-opacity">{val.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Final */}
            <section className="pb-40 px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="bg-primary rounded-[5rem] p-16 md:p-24 relative overflow-hidden text-center group">
                        <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_center,_white,_transparent)] opacity-5 pointer-events-none" />
                        <Users2 className="mx-auto text-white/30 mb-8" size={64} />
                        <h2 className="text-5xl md:text-8xl font-bold font-sans text-white mb-12 tracking-tighter">Ready to partner?</h2>
                        <div className="flex flex-col sm:flex-row gap-6 justify-center">
                            <button className="px-12 py-6 bg-white text-primary font-black rounded-[2rem] hover:scale-105 active:scale-95 transition-all text-xl shadow-2xl">
                                SCHEDULE ADVISORY
                            </button>
                            <button className="px-12 py-6 bg-white/10 text-white font-black rounded-[2rem] border border-white/20 hover:bg-white/20 transition-all text-xl">
                                VIEW CATALOG
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
