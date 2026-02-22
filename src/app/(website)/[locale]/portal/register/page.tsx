'use client';

import { useState } from 'react';
import Navbar from '@/components/sections/Navbar';
import { motion } from 'framer-motion';
import { User, Building2, Phone, Mail, ArrowRight, ShieldCheck } from 'lucide-react';
import { Link } from '@/i18n/routing';

import { createLeadAction } from '@/app/actions/leads';

export default function RegistrationPage() {
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [formData, setFormData] = useState({
        companyName: '',
        contactPerson: '',
        email: '',
        phone: '',
        serviceType: ''
    });

    const updateFormData = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const result = await createLeadAction({
                fullName: formData.contactPerson,
                companyName: formData.companyName,
                email: formData.email,
                phone: formData.phone,
                serviceType: formData.serviceType
            });

            if (result.success) {
                setStep(3);
            } else {
                setError(result.error || 'Failed to submit application.');
            }
        } catch (err) {
            setError('An unexpected error occurred.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-white">
            <Navbar />

            <div className="pt-48 pb-32 px-8">
                <div className="max-w-4xl mx-auto">
                    {step < 3 && (
                        <div className="flex items-center gap-4 mb-12">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${step >= 1 ? 'bg-primary text-white shadow-lg' : 'bg-gray-100 text-gray-400'}`}>1</div>
                            <div className="h-px w-12 bg-gray-100" />
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${step >= 2 ? 'bg-primary text-white shadow-lg' : 'bg-gray-100 text-gray-400'}`}>2</div>
                            <div className="ml-4">
                                <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Current Phase</p>
                                <p className="font-bold text-gray-900">{step === 1 ? 'Enterprise Details' : 'Service Selection'}</p>
                            </div>
                        </div>
                    )}

                    {step === 1 && (
                        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                            <h1 className="text-5xl font-amiri font-bold text-gray-900 mb-4">Onboard with Maisarah</h1>
                            <p className="text-gray-500 mb-12 font-cairo max-w-xl">Initialize your secure client environment and gain access to Omani regulatory compliance tracking.</p>

                            <form className="grid grid-cols-1 md:grid-cols-2 gap-8" onSubmit={(e) => { e.preventDefault(); setStep(2); }}>
                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Company Registered Name</label>
                                    <div className="relative">
                                        <Building2 className="absolute left-4 top-4 text-gray-300" size={20} />
                                        <input
                                            required
                                            className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-bold"
                                            placeholder="Ex: Al-Oman Trading LLC"
                                            value={formData.companyName}
                                            onChange={(e) => updateFormData('companyName', e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Primary Contact Person</label>
                                    <div className="relative">
                                        <User className="absolute left-4 top-4 text-gray-300" size={20} />
                                        <input
                                            required
                                            className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-bold"
                                            placeholder="Ex: Ahmed Al-Farsi"
                                            value={formData.contactPerson}
                                            onChange={(e) => updateFormData('contactPerson', e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Official Email Address</label>
                                    <div className="relative">
                                        <Mail className="absolute left-4 top-4 text-gray-300" size={20} />
                                        <input
                                            type="email"
                                            required
                                            className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-bold"
                                            placeholder="name@company.om"
                                            value={formData.email}
                                            onChange={(e) => updateFormData('email', e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Mobile Contact Phone</label>
                                    <div className="relative">
                                        <Phone className="absolute left-4 top-4 text-gray-300" size={20} />
                                        <input
                                            required
                                            className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-bold"
                                            placeholder="+968 9xxx xxxx"
                                            value={formData.phone}
                                            onChange={(e) => updateFormData('phone', e.target.value)}
                                        />
                                    </div>
                                </div>

                                <div className="md:col-span-2 pt-8">
                                    <button
                                        type="submit"
                                        className="bg-primary text-white font-black px-12 py-5 rounded-2xl flex items-center gap-3 hover:bg-primary/90 transition-all shadow-xl shadow-primary/20"
                                    >
                                        NEXT STEP
                                        <ArrowRight size={20} />
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                            <h2 className="text-5xl font-amiri font-bold text-gray-900 mb-4">Required Services</h2>
                            <p className="text-gray-500 mb-12 font-cairo max-w-xl">Specify the core services your organization requires for the 2026 fiscal roadmap.</p>

                            <form className="space-y-8" onSubmit={handleSubmit}>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {['External Audit', 'VAT Consultancy', 'Tax Governance', 'E-Invoicing Rollout', 'Other Advisory'].map((s) => (
                                        <label key={s} className="cursor-pointer group">
                                            <input
                                                type="radio"
                                                name="service"
                                                value={s}
                                                className="hidden peer"
                                                required
                                                checked={formData.serviceType === s}
                                                onChange={(e) => updateFormData('serviceType', e.target.value)}
                                            />
                                            <div className="p-6 rounded-2xl border border-gray-100 bg-gray-50 group-hover:bg-white peer-checked:bg-white peer-checked:border-primary peer-checked:ring-2 peer-checked:ring-primary/10 transition-all">
                                                <p className="font-bold text-gray-900">{s}</p>
                                                <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mt-1">Select Engagement</p>
                                            </div>
                                        </label>
                                    ))}
                                </div>

                                <div className="pt-12 flex items-center gap-6">
                                    <button
                                        type="button"
                                        onClick={() => setStep(1)}
                                        className="text-gray-400 font-black uppercase tracking-widest text-xs hover:text-gray-600 transition-colors"
                                    >
                                        Go Back
                                    </button>
                                    <button
                                        type="submit"
                                        className="bg-primary text-white font-black px-12 py-5 rounded-2xl flex items-center gap-3 hover:bg-primary/90 transition-all shadow-xl shadow-primary/20"
                                    >
                                        SUBMIT APPLICATION
                                        <ShieldCheck size={20} />
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    )}

                    {step === 3 && (
                        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-20 bg-primary/5 rounded-[4rem] px-8 border border-primary/10">
                            <div className="w-24 h-24 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-10 shadow-2xl shadow-primary/40">
                                <ShieldCheck size={48} />
                            </div>
                            <h2 className="text-5xl font-amiri font-bold text-gray-900 mb-6">Application Transmitted</h2>
                            <p className="text-gray-500 max-w-md mx-auto font-cairo text-lg mb-12 leading-relaxed">
                                Your enterprise details have been sent to our partnership office. A senior consultant will review your request and initialize your portal credentials within 24 hours.
                            </p>
                            <Link href="/" className="inline-block bg-primary text-white font-black px-12 py-5 rounded-2xl shadow-xl shadow-primary/20 hover:bg-primary/90 transition-all">
                                RETURN TO HOME
                            </Link>
                        </motion.div>
                    )}
                </div>
            </div>
        </div>
    );
}
