'use client';

import { useTranslations } from 'next-intl';
import VatCalculator from '@/components/interactive/VatCalculator';
import Navbar from '@/components/sections/Navbar';
import WhatsAppWidget from '@/components/ui/WhatsAppWidget';
import { ShieldCheck, ChartBar, FileText, ChevronRight, Landmark, Sparkles, Globe, ArrowRight } from 'lucide-react';
import { Link } from '@/i18n/routing';
import { motion, Variants } from 'framer-motion';

// Apply 'Tajawal' in your global CSS or layout via Google Fonts
export default function HomePage() {
  const t = useTranslations('Index');

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15, duration: 0.8 } }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { ease: [0.22, 1, 0.36, 1], duration: 0.8 } }
  };

  return (
    <div className="min-h-screen selection:bg-[#8C1616] selection:text-white bg-white font-tajawal">
      <Navbar />

      {/* --- Heritage Hero Section --- */}
      <section className="relative pt-52 pb-32 px-6 overflow-hidden bg-[#fafafa]">
        {/* Subtle geometric watermark inspired by the logo dots */}
        <div className="absolute top-20 right-20 flex gap-2 opacity-10">
            <div className="w-4 h-4 rounded-full bg-[#8C1616]" />
            <div className="w-4 h-4 rounded-full bg-[#8C1616]" />
        </div>

        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="flex flex-col items-start"
          >
            <motion.div variants={itemVariants} className="mb-8">
              <span className="text-[#8C1616] text-xs font-bold uppercase tracking-[0.4em] border-l-2 border-[#8C1616] pl-4">
                Established Excellence • Muscat
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-6xl md:text-8xl font-medium text-slate-900 leading-[1.1] mb-8 tracking-tight"
            >
              Precision in <br />
              <span className="text-[#8C1616] font-light">Financial Integrity.</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-slate-600 max-w-2xl leading-relaxed mb-12"
            >
              Maisarah provides distinguished auditing and financial consultancy services, 
              tailored to the regulatory landscape of the Sultanate of Oman.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
              <Link href="/services" className="px-10 py-5 bg-[#8C1616] text-white font-bold rounded-sm hover:bg-[#6b1111] transition-all flex items-center gap-3 group">
                OUR CAPABILITIES
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/contact" className="px-10 py-5 border border-slate-200 text-slate-800 font-bold rounded-sm hover:bg-slate-50 transition-all">
                CONSULT AN EXPERT
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* --- Executive Stats --- */}
      <section className="border-y border-slate-100 bg-white py-12">
        <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                    { label: 'Accreditation', value: 'Tax Authority Licensed' },
                    { label: 'Standards', value: 'IFRS & ISA Compliant' },
                    { label: 'Focus', value: 'Oman Vision 2040' },
                    { label: 'Expertise', value: 'VAT & Audit' },
                ].map((item, i) => (
                    <div key={i} className="space-y-1">
                        <p className="text-[10px] text-[#8C1616] font-bold uppercase tracking-widest">{item.label}</p>
                        <p className="text-slate-900 font-medium">{item.value}</p>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* --- The Vision Section (Maroon Theme) --- */}
      <section className="bg-[#8C1616] py-32 px-6 relative">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-white space-y-8"
          >
            <h2 className="text-4xl md:text-5xl font-light leading-tight">
              Navigating the <span className="font-bold">Complexities</span> of Modern Tax & Audit.
            </h2>
            <p className="text-white/80 text-lg leading-relaxed font-light">
              We bridge the gap between global standards and local Omani regulations, 
              ensuring your organization remains resilient in a changing economic era.
            </p>
            <div className="grid grid-cols-1 gap-4 pt-4">
                <div className="flex items-start gap-4 p-6 bg-white/5 rounded-lg border border-white/10">
                    <ShieldCheck className="text-white/60" />
                    <div>
                        <h4 className="font-bold text-sm uppercase tracking-wider">Rigorous Compliance</h4>
                        <p className="text-xs text-white/50 mt-1">Deep alignment with CMA and MTC guidelines.</p>
                    </div>
                </div>
            </div>
          </motion.div>

          <div className="relative p-1 bg-[#8C1616] shadow-2xl rounded-sm">
             {/* Vat Calculator with a premium "Paper" theme */}
             <div className="bg-white p-8 md:p-12 shadow-inner">
                <VatCalculator />
             </div>
          </div>
        </div>
      </section>

      {/* --- Services Grid --- */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-medium text-slate-900 mb-4">Core Advisory Areas</h2>
            <div className="w-12 h-1 bg-[#8C1616] mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-1">
            {[
              { title: 'External Audit', icon: <ChartBar />, desc: 'Statutory audits delivering absolute clarity for shareholders.' },
              { title: 'VAT Consultancy', icon: <FileText />, desc: 'End-to-end VAT implementation and quarterly filing support.' },
              { title: 'Risk Advisory', icon: <Landmark />, desc: 'Internal controls and structural financial risk mitigation.' },
            ].map((s, i) => (
              <div key={i} className="group p-12 border border-slate-100 hover:border-[#8C1616]/20 hover:bg-slate-50 transition-all duration-300">
                <div className="text-[#8C1616] mb-8">{s.icon}</div>
                <h3 className="text-2xl font-bold mb-4 text-slate-900 group-hover:text-[#8C1616] transition-colors">{s.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-8">{s.desc}</p>
                <Link href="/services" className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 group-hover:text-[#8C1616] flex items-center gap-2">
                  Learn More <ChevronRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WhatsAppWidget />

      {/* --- Classic Footer --- */}
      <footer className="bg-slate-950 text-white pt-24 pb-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between gap-16 mb-24">
            <div className="max-w-xs">
              <div className="text-2xl font-bold tracking-[0.2em] uppercase mb-6">
                Maisarah<span className="text-[#8C1616]">.</span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed">
                Licensed Financial Consultants & Auditors dedicated to Omani excellence since inception.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-16">
                <div>
                    <h4 className="text-[#8C1616] font-bold text-[10px] uppercase tracking-widest mb-6">Practice</h4>
                    <ul className="text-slate-400 text-xs space-y-4">
                        <li className="hover:text-white cursor-pointer">Taxation</li>
                        <li className="hover:text-white cursor-pointer">Audit & Assurance</li>
                        <li className="hover:text-white cursor-pointer">Advisory</li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-[#8C1616] font-bold text-[10px] uppercase tracking-widest mb-6">Connect</h4>
                    <p className="text-slate-400 text-xs leading-loose">
                        Al Khuwair, Muscat<br/>
                        Sultanate of Oman<br/>
                        +968 2448 0000
                    </p>
                </div>
            </div>
          </div>
          <div className="pt-8 border-t border-white/5 text-[10px] text-slate-600 uppercase tracking-widest flex justify-between">
            <p>© 2026 Maisarah Auditing. Professional Excellence.</p>
            <p>Muscat, Oman</p>
          </div>
        </div>
      </footer>
    </div>
  );
}