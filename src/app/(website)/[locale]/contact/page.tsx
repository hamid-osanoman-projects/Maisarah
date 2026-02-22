'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageSquare, Landmark, Globe } from 'lucide-react';
import Navbar from '@/components/sections/Navbar';

export default function ContactPage() {
    return (
        <div className="min-h-screen bg-[#fcfcfc] selection:bg-primary selection:text-white">
            <Navbar />

            {/* Cinematic Impact Header */}
            <section className="relative pt-60 pb-32 px-8 bg-primary overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent pointer-events-none" />
                <div className="max-w-7xl mx-auto relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-white text-[10px] font-black uppercase tracking-[0.3em] mb-12"
                    >
                        <MessageSquare size={14} className="text-white fill-white/20" />
                        Engagement Gateway
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-7xl md:text-[9rem] font-bold font-sans text-white leading-[0.9] tracking-tighter mb-12"
                    >
                        Partner with <br />
                        <span className="text-white/40 italic">Precision</span>.
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto font-cairo leading-relaxed"
                    >
                        Initiate a structural engagement with Muscat's premier advisory board. Precision is our baseline; excellence is our standard.
                    </motion.p>
                </div>
            </section>

            <section className="py-40 px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">

                        {/* Direct Intelligence Channels */}
                        <div className="lg:col-span-5 space-y-12">
                            <div>
                                <h2 className="text-4xl font-bold font-sans text-gray-950 mb-6 tracking-tight">Direct Channels.</h2>
                                <p className="text-gray-500 font-cairo leading-relaxed">Connect directly with our sectoral leads for immediate advisory support.</p>
                            </div>

                            <div className="space-y-6">
                                {[
                                    { icon: <Mail size={24} />, label: 'Corporate Intelligence', value: 'info@maisarah.om', color: 'bg-blue-50 text-blue-600' },
                                    { icon: <Phone size={24} />, label: 'Direct Advisory', value: '+968 0000 0000', color: 'bg-emerald-50 text-emerald-600' },
                                    { icon: <MapPin size={24} />, label: 'Omani Headquarters', value: 'Office 402, Financial District, Muscat, Oman', color: 'bg-orange-50 text-orange-600' },
                                ].map((item, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.1 }}
                                        className="flex gap-8 items-start group p-8 rounded-[2.5rem] bg-white border border-gray-100 hover:border-primary/20 transition-all duration-500"
                                    >
                                        <div className={`w-16 h-16 ${item.color} rounded-2xl flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform duration-500`}>
                                            {item.icon}
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2">{item.label}</p>
                                            <p className="text-xl font-bold text-gray-950 tracking-tight">{item.value}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>

                            <div className="p-12 bg-gray-950 rounded-[4rem] text-white relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />
                                <Landmark className="text-primary mb-8" size={40} />
                                <h3 className="text-2xl font-bold mb-4 tracking-tight">Institutional Inquiry?</h3>
                                <p className="text-white/40 text-sm mb-0 leading-relaxed font-cairo">For government tenders and conglomerate partnership RFPs, please contact our Registry Office directly.</p>
                            </div>
                        </div>

                        {/* High-End Submission Deck */}
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="lg:col-span-7 bg-white p-12 md:p-20 rounded-[4rem] shadow-[0_40px_100px_rgba(0,0,0,0.06)] border border-gray-100 relative"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -mr-16 -mt-16" />

                            <form className="space-y-10 relative z-10">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Principal Name</label>
                                        <input className="w-full bg-gray-50 border-2 border-transparent rounded-2xl p-6 focus:bg-white focus:border-primary/20 focus:ring-[15px] focus:ring-primary/5 transition-all outline-none font-bold text-gray-950" placeholder="Salim Al-Said" />
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Direct Line</label>
                                        <input className="w-full bg-gray-50 border-2 border-transparent rounded-2xl p-6 focus:bg-white focus:border-primary/20 focus:ring-[15px] focus:ring-primary/5 transition-all outline-none font-bold text-gray-950" placeholder="+968" />
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Corporate Identity (Email)</label>
                                    <input className="w-full bg-gray-50 border-2 border-transparent rounded-2xl p-6 focus:bg-white focus:border-primary/20 focus:ring-[15px] focus:ring-primary/5 transition-all outline-none font-bold text-gray-950" placeholder="executive@entity.om" />
                                </div>

                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Intelligence Required (Domain)</label>
                                    <select className="w-full bg-gray-50 border-2 border-transparent rounded-2xl p-6 focus:bg-white focus:border-primary/20 focus:ring-[15px] focus:ring-primary/5 transition-all outline-none font-bold text-gray-950 appearance-none">
                                        <option>Structural Audit</option>
                                        <option>VAT Compliance Deck</option>
                                        <option>E-Invoicing Architecture</option>
                                        <option>Strategic Corporate Advisory</option>
                                    </select>
                                </div>

                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Detailed Briefing</label>
                                    <textarea rows={5} className="w-full bg-gray-50 border-2 border-transparent rounded-3xl p-6 focus:bg-white focus:border-primary/20 focus:ring-[15px] focus:ring-primary/5 transition-all outline-none font-bold text-gray-950" placeholder="Outline your requirements for Partner review..." />
                                </div>

                                <button className="w-full bg-primary text-white font-black py-7 rounded-3xl hover:bg-primary border-transparent hover:scale-[1.02] active:scale-[0.98] transition-all shadow-2xl shadow-primary/30 text-xl flex items-center justify-center gap-3 group">
                                    INITIATE ENGAGEMENT
                                    <Send size={24} className="group-hover:translate-x-3 group-hover:-translate-y-3 transition-transform" />
                                </button>
                            </form>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
}
