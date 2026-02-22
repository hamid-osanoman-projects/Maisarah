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
            className={`fixed top-0 w-full z-[100] transition-all duration-500 px-8 py-4 flex justify-between items-center ${isScrolled ? 'bg-white shadow-xl py-3' : 'bg-transparent'
                }`}
        >
            <div className="flex items-center gap-12">
                <Link href="/" className="flex items-center gap-4 group">
                    <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center font-bold text-white text-2xl group-hover:rotate-12 transition-transform shadow-2xl shadow-primary/40">
                        M
                    </div>
                    <span className={`font-sans text-2x md:text-3xl font-black uppercase tracking-[0.3em] pt-1 transition-colors ${isScrolled ? 'text-primary' : 'text-white'
                        }`}>
                        Maisarah
                    </span>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden lg:flex items-center gap-12">
                    {/* Services Dropdown Toggle */}
                    <div
                        className="relative group"
                        onMouseEnter={() => setIsServicesOpen(true)}
                        onMouseLeave={() => setIsServicesOpen(false)}
                    >
                        <button
                            className={`flex items-center gap-3 text-[11px] font-black uppercase tracking-widest transition-all ${isScrolled ? 'text-gray-900 hover:text-primary' : 'text-white/80 hover:text-white'
                                }`}
                        >
                            {t_nav('services')}
                            <ChevronDown size={14} className={`transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''}`} />
                        </button>

                        <AnimatePresence>
                            {isServicesOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: 5 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 5 }}
                                    transition={{ duration: 0.15 }}
                                    className="absolute left-0 top-full pt-4 w-80"
                                >
                                    <div className="bg-white rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-gray-100 overflow-hidden p-4 origin-top-left">
                                        <div className="grid grid-cols-1 gap-1">
                                            {services.map((s) => (
                                                <Link
                                                    key={s.slug}
                                                    href={`/services/${s.slug}`}
                                                    className="flex items-center gap-5 p-5 rounded-3xl hover:bg-primary/5 transition-all group/item"
                                                >
                                                    <div className="w-12 h-12 bg-primary/5 text-primary rounded-2xl flex items-center justify-center group-hover/item:bg-primary group-hover/item:text-white transition-colors duration-200">
                                                        {s.icon}
                                                    </div>
                                                    <div>
                                                        <p className="text-xs font-black text-gray-900 leading-tight mb-1">{s.name.toUpperCase()}</p>
                                                        <div className="h-0.5 w-0 bg-primary group-hover/item:w-full transition-all duration-300" />
                                                    </div>
                                                </Link>
                                            ))}
                                            <div className="h-px bg-gray-50 my-3" />
                                            <Link href="/services" className="p-5 text-center text-[10px] font-black text-primary uppercase tracking-[0.2em] hover:bg-primary hover:text-white rounded-[2rem] transition-all">
                                                Intelligence Catalog
                                            </Link>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href as any}
                            className={`text-[11px] font-black uppercase tracking-[0.2em] transition-all ${isScrolled ? 'text-gray-900 hover:text-primary' : 'text-white/80 hover:text-white'
                                }`}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>
            </div>

            <div className="flex items-center gap-4">
                <div className="hidden sm:block">
                    <LanguageSwitcher />
                </div>
                <Link
                    href="/portal"
                    className={`px-8 py-3 rounded-2xl font-black text-sm uppercase tracking-widest transition-all shadow-xl ${isScrolled
                        ? 'bg-primary text-white hover:bg-primary/90 shadow-primary/20 hover:-translate-y-0.5 active:scale-95'
                        : 'bg-white text-primary hover:bg-gray-50'
                        }`}
                >
                    {t_nav('portal')}
                </Link>

                {/* Mobile Toggle */}
                <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className={`lg:hidden p-2 rounded-xl transition-colors ${isScrolled ? 'text-primary hover:bg-gray-100' : 'text-white hover:bg-white/10'}`}
                >
                    {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        className="fixed inset-0 bg-white z-[200] p-12 flex flex-col"
                    >
                        <div className="flex justify-between items-center mb-24">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center font-bold text-white text-2xl shadow-xl shadow-primary/30">M</div>
                                <span className="font-sans text-3xl font-black text-primary uppercase tracking-[0.3em]">Maisarah</span>
                            </div>
                            <button onClick={() => setIsMobileMenuOpen(false)} className="text-primary p-2 hover:rotate-90 transition-transform">
                                <X size={40} strokeWidth={3} />
                            </button>
                        </div>

                        <div className="space-y-12">
                            <Link href="/services" onClick={() => setIsMobileMenuOpen(false)} className="block text-5xl font-sans font-black text-gray-950 uppercase tracking-tighter hover:text-primary transition-colors">Intelligence</Link>
                            <Link href="/about" onClick={() => setIsMobileMenuOpen(false)} className="block text-5xl font-sans font-black text-gray-950 uppercase tracking-tighter hover:text-primary transition-colors">Heritage</Link>
                            <Link href="/news" onClick={() => setIsMobileMenuOpen(false)} className="block text-5xl font-sans font-black text-gray-950 uppercase tracking-tighter hover:text-primary transition-colors">Updates</Link>
                            <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)} className="block text-5xl font-sans font-black text-gray-950 uppercase tracking-tighter hover:text-primary transition-colors">Connect</Link>
                        </div>

                        <div className="mt-auto flex flex-col gap-6">
                            <Link href="/portal" className="bg-primary text-white text-center font-black py-8 rounded-[2.5rem] shadow-2xl shadow-primary/40 text-xl tracking-widest">SECURE PORTAL</Link>
                            <div className="py-2 px-4 bg-gray-50 rounded-[2.5rem] border border-gray-100">
                                <LanguageSwitcher />
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}
