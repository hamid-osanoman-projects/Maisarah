'use client';

import { useTranslations } from 'next-intl';
import VatCalculator from '@/components/interactive/VatCalculator';
import EInvoicingQuiz from '@/components/interactive/EInvoicingQuiz';
import Navbar from '@/components/sections/Navbar';
import WhatsAppWidget from '@/components/ui/WhatsAppWidget';
import { ShieldCheck, ChartBar, FileText, ChevronRight, TrendingUp, Landmark, Sparkles, Globe } from 'lucide-react';
import { Link } from '@/i18n/routing';
import { motion, Variants } from 'framer-motion';

export default function HomePage() {
  const t = useTranslations('Index');

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, duration: 0.4 } }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 200, damping: 20 } }
  };

  return (
    <div className="min-h-screen selection:bg-primary selection:text-white bg-white">
      <Navbar />

      {/* High-Concept Hero */}
      <section className="relative pt-60 pb-40 px-8 overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 blur-[120px] rounded-full -mr-96 -mt-96" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary/5 blur-[100px] rounded-full -ml-48 -mb-48" />

        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="flex flex-col items-center text-center"
          >
            <motion.div variants={itemVariants}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-[0.3em] mb-12">
                <ShieldCheck size={14} />
                Sovereign Trust & Precision
              </div>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-7xl md:text-[10rem] font-bold font-sans mb-12 max-w-7xl leading-[0.9] text-gray-950 tracking-[-0.04em]"
            >
              Auditing <span className="text-primary italic">Redefined</span>.
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-xl md:text-3xl text-gray-500 max-w-3xl font-cairo mb-16 leading-relaxed opacity-80"
            >
              Strategic financial guardianship engineered for Omani market leaders and the global 2026 economic shift.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row justify-center gap-6 mb-32">
              <Link href="/portal/register" className="px-12 py-6 bg-primary text-white font-black rounded-3xl hover:bg-primary/95 transition-all text-xl shadow-[0_20px_40px_rgba(140,22,22,0.3)] flex items-center gap-3 group active:scale-95">
                ONBOARD NOW
                <ChevronRight className="group-hover:translate-x-2 transition-transform" />
              </Link>
              <Link href="/services" className="px-12 py-6 bg-white border-2 border-gray-100 text-gray-900 font-black rounded-3xl hover:bg-gray-50 transition-all text-xl active:scale-95">
                EXPLORE CAPABILITIES
              </Link>
            </motion.div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 w-full border-t border-gray-50 pt-24">
              {[
                { label: 'Licensed Body', value: 'Tax Authority' },
                { label: 'Headquarters', value: 'Muscat, Oman' },
                { label: 'Compliance', value: 'IFRS & ISAs' },
                { label: 'Era', value: 'Vision 2040' },
              ].map((stat, i) => (
                <motion.div key={i} variants={itemVariants} className="text-center group">
                  <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-2 group-hover:tracking-[0.4em] transition-all duration-300">{stat.label}</p>
                  <p className="text-xl font-bold text-gray-950 font-sans tracking-tight">{stat.value}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Vision Impact Section - Brand Red Background */}
      <section className="bg-primary py-40 px-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_30%_50%,_white,_transparent)]" />
        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-white text-[10px] font-black uppercase tracking-widest border border-white/20">
              <Sparkles size={14} />
              Future-Phasing Oman
            </div>
            <h2 className="text-6xl md:text-8xl font-sans font-bold text-white leading-[0.9] tracking-tighter">
              Visionary <br />
              <span className="opacity-30 italic">Compliance</span> Architecture.
            </h2>
            <p className="text-xl text-white/70 max-w-md font-cairo leading-relaxed">
              We transcend traditional auditing by deploying advanced predictive models and robust VAT governance frameworks.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-8 bg-white/5 border border-white/10 rounded-[2.5rem] backdrop-blur-md">
                <Globe className="text-white mb-6" size={24} />
                <h4 className="text-white font-bold mb-2 uppercase tracking-widest text-xs">Global Standard</h4>
                <p className="text-white/40 text-[11px] leading-relaxed">Aligning Omani firms with International Standards on Auditing (ISAs).</p>
              </div>
              <div className="p-8 bg-white/5 border border-white/10 rounded-[2.5rem] backdrop-blur-md">
                <Landmark className="text-white mb-6" size={24} />
                <h4 className="text-white font-bold mb-2 uppercase tracking-widest text-xs">Local Edge</h4>
                <p className="text-white/40 text-[11px] leading-relaxed">Deep integration with CMA and Tax Authority regulatory cycles.</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <div className="absolute -inset-10 bg-white/5 blur-3xl rounded-full" />
            <div className="relative bg-white p-12 rounded-[5rem] shadow-2xl">
              <VatCalculator />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Selective Expertise Areas */}
      <section className="bg-white py-40 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
            <div className="max-w-xl">
              <span className="text-[10px] font-black text-primary uppercase tracking-[0.4em] mb-4 block">Our DNA</span>
              <h2 className="text-6xl md:text-8xl font-sans font-bold leading-[0.9] tracking-tighter">Primary <span className="text-primary italic">Expertise</span>.</h2>
            </div>
            <Link href="/services" className="px-8 py-4 bg-gray-50 font-black text-[10px] uppercase tracking-widest rounded-2xl border border-gray-100 hover:bg-gray-100 transition-all flex items-center gap-2">
              FULL CATALOG <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: 'External Audit', icon: <ChartBar />, slug: 'external-audit', desc: 'Sovereign assurance for stakeholders.' },
              { title: 'VAT Consultancy', icon: <FileText />, slug: 'vat-consultancy', desc: 'Predictive tax governance systems.' },
              { title: 'Risk Advisory', icon: <ShieldCheck />, slug: 'risk-management', desc: 'Mitigating structural financial volatility.' },
            ].map((s, i) => (
              <Link key={i} href={`/services/${s.slug}`} className="group p-16 bg-gray-50 rounded-[4rem] border border-gray-100 hover:border-primary/20 hover:bg-white hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full translate-x-1/2 -translate-y-1/2 group-hover:scale-150 transition-transform duration-700" />
                <div className="w-16 h-16 bg-primary/5 text-primary rounded-[1.5rem] flex items-center justify-center mb-16 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                  {s.icon}
                </div>
                <h3 className="text-4xl font-bold mb-4 tracking-tighter group-hover:text-primary transition-colors">{s.title}</h3>
                <p className="text-gray-400 font-cairo text-sm leading-relaxed mb-10">{s.desc}</p>
                <div className="flex items-center gap-2 text-[10px] font-black text-primary uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-300">
                  Explore Details <ChevronRight size={14} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <WhatsAppWidget />

      <footer className="bg-gray-950 pt-32 pb-16 px-8 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-20 mb-32 border-b border-white/5 pb-32">
            <div className="md:col-span-2 space-y-10">
              <Link href="/" className="flex items-center gap-4 group w-fit">
                <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center font-bold text-white text-2xl group-hover:rotate-12 transition-transform shadow-2xl shadow-primary/40">
                  M
                </div>
                <span className="font-sans text-3xl font-black uppercase tracking-[0.3em] pt-1 text-white">
                  Maisarah
                </span>
              </Link>
              <p className="text-white/40 max-w-sm font-cairo text-lg leading-relaxed">
                Licensed Authorized Auditor in the Sultanate of Oman. Redefining financial governance through technological integration and unwavering ethics.
              </p>
            </div>
            <div>
              <h4 className="font-black text-primary mb-10 uppercase tracking-[0.3em] text-[10px]">Registry</h4>
              <ul className="space-y-6 text-white text-sm font-bold">
                <li><Link href="/services" className="hover:text-primary transition-all">Services</Link></li>
                <li><Link href="/news" className="hover:text-primary transition-all">Intelligence</Link></li>
                <li><Link href="/verify" className="hover:text-primary transition-all">Verify Credentials</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-black text-primary mb-10 uppercase tracking-[0.3em] text-[10px]">Headquarters</h4>
              <ul className="space-y-6 text-white text-sm font-bold opacity-80">
                <li>Way 3307, Building 441, Al Khuwair<br />Muscat, Sultanate of Oman</li>
                <li>+968 2448 0000</li>
                <li>info@maisarah.om</li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-white/20 text-[10px] font-black uppercase tracking-widest">
            <p>&copy; 2026 Maisarah Auditing & Financial Consultancy. All Rights Reserved.</p>
            <div className="flex gap-8">
              <span>Privacy Protocol</span>
              <span>Regulatory Disclosure</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

const ArrowRight = ({ size, className }: { size?: number, className?: string }) => (
  <svg width={size || 24} height={size || 24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
);
