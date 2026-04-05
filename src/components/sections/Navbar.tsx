'use client';

import { Link } from '@/i18n/routing';
import { useTranslations, useLocale } from 'next-intl';
import LanguageSwitcher from '@/components/ui/LanguageSwitcher';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Menu, X, ShieldCheck, FileText, BarChart3, Receipt, Globe } from 'lucide-react';

export default function Navbar() {
    const t_nav = useTranslations('Navbar');
    const locale = useLocale();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isServicesOpen, setIsServicesOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const services = [
        { name: 'External Audit', slug: 'external-audit', icon: <ShieldCheck size={18} /> },
        { name: 'VAT Consultancy', slug: 'vat-consultancy', icon: <Receipt size={18} /> },
        { name: 'Financial Advisory', slug: 'financial-advisory', icon: <BarChart3 size={18} /> },
        { name: 'Risk Management', slug: 'risk-management', icon: <Globe size={18} /> },
        { name: 'E-Invoicing', slug: 'e-invoicing', icon: <FileText size={18} /> },
    ];

    const navLinks = [
        { name: t_nav('about'), href: '/about' },
        { name: t_nav('news'), href: '/news' },
        { name: t_nav('verify'), href: '/verify' },
        { name: t_nav('contact'), href: '/contact' },
    ];

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className={`fixed top-0 w-full z-[100] transition-all duration-700 px-6 md:px-12 flex justify-between items-center font-tajawal ${
                isScrolled 
                ? 'bg-white/95 backdrop-blur-md border-b border-slate-100 py-4 shadow-sm' 
                : 'bg-transparent py-8'
            }`}
        >
            <div className="flex items-center gap-16">
                <Link href="/" className="flex flex-col group">
                    <span className={`text-2xl md:text-3xl font-bold uppercase tracking-[0.2em] transition-colors leading-none ${
                        isScrolled ? 'text-slate-900' : 'text-white'
                    }`}>
                        Maisarah<span className="text-[#8C1616]">.</span>
                    </span>
                    <span className={`text-[8px] uppercase tracking-[0.45em] mt-1 transition-opacity ${
                        isScrolled ? 'text-slate-400 opacity-100' : 'text-white/60 opacity-0'
                    }`}>
                        Auditing & Financial
                    </span>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden lg:flex items-center gap-10">
                    {/* Services Dropdown */}
                    <div
                        className="relative"
                        onMouseEnter={() => setIsServicesOpen(true)}
                        onMouseLeave={() => setIsServicesOpen(false)}
                    >
                        <button
                            className={`flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] transition-all ${
                                isScrolled ? 'text-slate-600 hover:text-[#8C1616]' : 'text-white/80 hover:text-white'
                            }`}
                        >
                            {t_nav('services')}
                            <ChevronDown size={12} className={`transition-transform duration-300 ${isServicesOpen ? 'rotate-180 text-[#8C1616]' : ''}`} />
                        </button>

                        <AnimatePresence>
                            {isServicesOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 10 }}
                                    transition={{ duration: 0.2 }}
                                    className="absolute left-0 top-full pt-6 w-[400px]"
                                >
                                    <div className="bg-white border border-slate-100 shadow-2xl p-2 rounded-sm overflow-hidden">
                                        <div className="grid grid-cols-1">
                                            {services.map((s) => (
                                                <Link
                                                    key={s.slug}
                                                    href={`/services/${s.slug}`}
                                                    className="flex items-center gap-4 p-4 hover:bg-slate-50 transition-colors group/item"
                                                >
                                                    <div className="text-[#8C1616]/40 group-hover/item:text-[#8C1616] transition-colors">
                                                        {s.icon}
                                                    </div>
                                                    <div>
                                                        <p className="text-[10px] font-bold text-slate-900 uppercase tracking-widest">{s.name}</p>
                                                        <p className="text-[9px] text-slate-400 mt-0.5 font-light">Professional assurance & advisory</p>
                                                    </div>
                                                </Link>
                                            ))}
                                        </div>
                                        <Link href="/services" className="block bg-slate-900 text-white text-center py-4 text-[9px] font-bold uppercase tracking-[0.3em] hover:bg-[#8C1616] transition-colors">
                                            View Full Expertise Catalog
                                        </Link>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href as any}
                            className={`text-[11px] font-bold uppercase tracking-[0.2em] transition-all relative group ${
                                isScrolled ? 'text-slate-600 hover:text-slate-900' : 'text-white/80 hover:text-white'
                            }`}
                        >
                            {link.name}
                            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#8C1616] transition-all group-hover:w-full" />
                        </Link>
                    ))}
                </div>
            </div>

            <div className="flex items-center gap-6">
                <div className="hidden sm:block">
                    <LanguageSwitcher />
                </div>
                
                <Link
                    href="/portal"
                    className={`hidden md:block px-6 py-3 text-[10px] font-bold uppercase tracking-[0.3em] transition-all border ${
                        isScrolled
                        ? 'bg-[#8C1616] text-white border-[#8C1616] hover:bg-slate-900 hover:border-slate-900'
                        : 'bg-white/10 text-white border-white/20 hover:bg-white hover:text-[#8C1616]'
                    }`}
                >
                    {t_nav('portal')}
                </Link>

                <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className={`lg:hidden p-1 transition-colors ${isScrolled ? 'text-slate-900' : 'text-white'}`}
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Premium Mobile Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-slate-950 z-[200] p-10 flex flex-col justify-center items-center text-center"
                    >
                        <button 
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="absolute top-10 right-10 text-white/40 hover:text-white transition-colors"
                        >
                            <X size={40} strokeWidth={1} />
                        </button>

                        <div className="space-y-8">
                            {['Services', 'About', 'News', 'Contact'].map((item, i) => (
                                <motion.div
                                    key={item}
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: i * 0.1 }}
                                >
                                    <Link 
                                        href={`/${item.toLowerCase()}`} 
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="text-4xl font-light text-white hover:text-[#8C1616] transition-colors"
                                    >
                                        {item}
                                    </Link>
                                </motion.div>
                            ))}
                        </div>

                        <div className="absolute bottom-20 w-full px-10 flex flex-col gap-4">
                            <Link href="/portal" className="w-full py-5 bg-[#8C1616] text-white text-[10px] font-bold tracking-[0.4em]">
                                ACCESS CLIENT PORTAL
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}