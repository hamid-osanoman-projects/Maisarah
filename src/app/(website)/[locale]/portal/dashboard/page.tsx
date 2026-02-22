'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import {
    LayoutDashboard,
    FileUp,
    FileText,
    CreditCard,
    Clock,
    CheckCircle2,
    Download,
    ExternalLink,
    Lock,
    LogOut,
    ChevronRight
} from 'lucide-react';
import { motion } from 'framer-motion';
import { registerDocument } from '@/lib/actions/documents';

export default function ClientDashboard() {
    const t = useTranslations('Dashboard');
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState<any>(null);
    const [profile, setProfile] = useState<any>(null);
    const [projects, setProjects] = useState<any[]>([]);
    const [documents, setDocuments] = useState<any[]>([]);
    const [invoices, setInvoices] = useState<any[]>([]);
    const router = useRouter();
    const locale = useLocale();

    useEffect(() => {
        const fetchData = async () => {
            const { data: { user: authUser } } = await supabase.auth.getUser();

            if (!authUser) {
                const { data: { session } } = await supabase.auth.getSession();
                if (!session) {
                    router.push(`/${locale}/portal`);
                    return;
                }
                setUser(session.user);
            } else {
                setUser(authUser);
            }

            const activeUser = authUser || (await supabase.auth.getSession()).data.session?.user;

            if (activeUser) {
                // Fetch Profile
                const { data: profileData } = await supabase
                    .from('profiles')
                    .select('*')
                    .eq('id', activeUser.id)
                    .single();
                setProfile(profileData);

                // Fetch Projects
                const { data: projectData } = await supabase
                    .from('projects')
                    .select('*')
                    .eq('client_id', activeUser.id);
                setProjects(projectData || []);

                // Fetch Documents
                const { data: docData } = await supabase
                    .from('documents')
                    .select('*')
                    .eq('client_id', activeUser.id)
                    .order('created_at', { ascending: false });
                setDocuments(docData || []);

                // Fetch Invoices
                const { data: invData } = await supabase
                    .from('invoices')
                    .select('*')
                    .eq('client_id', activeUser.id)
                    .order('created_at', { ascending: false });
                setInvoices(invData || []);
            }

            setLoading(false);
        };

        fetchData();
    }, [locale, router]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    const activeProject = projects[0] || {
        name: t('noDocs'),
        status: 'Ready',
        progress: 0,
        steps: []
    };

    const pendingInvoice = invoices.find(inv => inv.status === 'Unpaid' && inv.payment_link);

    return (
        <div className="min-h-screen bg-[#fcfaf7] pt-32 pb-20">
            <div className="max-w-7xl mx-auto px-8">

                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12 border-b border-primary/10 pb-12">
                    <div>
                        <div className="flex items-center gap-2 text-primary font-bold mb-3">
                            <Lock size={16} />
                            <span className="text-[10px] uppercase tracking-[0.3em] font-black">{t('secureClientEnvironment')}</span>
                        </div>
                        <h1 className="text-5xl font-bold font-amiri text-gray-900 mb-2 leading-tight">
                            {t('greeting')} <span className="text-primary italic">{profile?.full_name?.split(' ')[0] || 'Client'}</span>
                        </h1>
                        <p className="text-gray-600 font-cairo text-lg">{t('activeProject')}: <span className="text-gray-900 font-bold decoration-primary/30 underline underline-offset-4">{activeProject.name}</span></p>
                    </div>
                    <div className="flex gap-4">
                        <label className="flex items-center gap-2 px-8 py-4 bg-white border border-gray-200 rounded-2xl font-bold text-gray-800 hover:bg-gray-50 transition-all text-sm shadow-sm hover:shadow-md active:scale-95 cursor-pointer">
                            <FileUp size={18} className="text-primary" />
                            {t('uploadInvoices')}
                            <input
                                type="file"
                                className="hidden"
                                onChange={async (e) => {
                                    const file = e.target.files?.[0];
                                    if (!file || !user) return;

                                    setLoading(true);
                                    try {
                                        const fileExt = file.name.split('.').pop();
                                        const fileName = `${Math.random()}.${fileExt}`;
                                        const filePath = `${user.id}/${fileName}`;

                                        // 1. Upload to Supabase Storage
                                        const { error: uploadError } = await supabase.storage
                                            .from('documents')
                                            .upload(filePath, file);

                                        if (uploadError) throw uploadError;

                                        // 2. Get Public URL
                                        const { data: { publicUrl } } = supabase.storage
                                            .from('documents')
                                            .getPublicUrl(filePath);

                                        // 3. Save to Documents Table via Server Action
                                        const { success, error: dbError } = await registerDocument({
                                            clientId: user.id,
                                            projectId: activeProject.id,
                                            fileName: file.name,
                                            fileUrl: publicUrl,
                                            fileSize: `${(file.size / (1024 * 1024)).toFixed(2)} MB`
                                        });

                                        if (!success) throw new Error(dbError);

                                        alert('Document uploaded successfully!');
                                        window.location.reload();
                                    } catch (err: any) {
                                        alert('Upload failed: ' + err.message);
                                    } finally {
                                        setLoading(false);
                                    }
                                }}
                            />
                        </label>
                        <button
                            onClick={async () => {
                                await supabase.auth.signOut();
                                router.push(`/${locale}/portal`);
                            }}
                            className="flex items-center gap-2 px-8 py-4 bg-white border border-red-100 text-red-700 rounded-2xl font-bold hover:bg-red-50 transition-all text-sm shadow-sm hover:shadow-md active:scale-95"
                        >
                            <LogOut size={18} />
                            Log Out
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

                    {/* Main Content Area */}
                    <div className="lg:col-span-2 space-y-12">

                        {/* Project Progress Tracker */}
                        <div className="bg-white p-12 rounded-[3rem] border border-gray-100 shadow-xl shadow-black/[0.02] overflow-hidden relative">
                            <div className="flex justify-between items-center mb-10">
                                <h2 className="text-3xl font-bold font-amiri flex items-center gap-3 text-gray-900">
                                    <Clock className="text-primary" size={28} />
                                    {t('workProgress')}
                                </h2>
                                <span className={`px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest ${activeProject.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                                    }`}>
                                    {activeProject.status}
                                </span>
                            </div>

                            <div className="relative mb-16">
                                <div className="flex justify-between mb-5">
                                    <span className="text-xs font-black uppercase tracking-widest text-gray-400">Project Completion Status</span>
                                    <span className="text-xl font-black text-gray-900 font-amiri italic">{activeProject.progress}%</span>
                                </div>
                                <div className="w-full h-4 bg-gray-50 rounded-full overflow-hidden border border-gray-100 p-0.5">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${activeProject.progress}%` }}
                                        transition={{ duration: 1.5, ease: "easeOut" }}
                                        className="h-full bg-gradient-to-r from-primary to-primary/80 rounded-full shadow-inner shadow-black/10"
                                    />
                                </div>
                            </div>

                            {/* Standard Step Tracker */}
                            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                                {[
                                    { name: 'Onboarding', threshold: 5 },
                                    { name: 'Doc Review', threshold: 25 },
                                    { name: 'Field Work', threshold: 50 },
                                    { name: 'Drafting', threshold: 75 },
                                    { name: 'Final Report', threshold: 100 },
                                ].map((step, i) => {
                                    const isCompleted = activeProject.progress >= step.threshold;
                                    const isCurrent = activeProject.progress < step.threshold && (i === 0 || activeProject.progress >= (i > 0 ? [5, 25, 50, 75][i - 1] : 0));

                                    return (
                                        <div key={i} className="relative text-center group">
                                            <div className={`w-14 h-14 mx-auto rounded-2xl flex items-center justify-center mb-4 transition-all duration-500 ${isCompleted ? 'bg-primary text-white shadow-lg shadow-primary/20 scale-110' : isCurrent ? 'bg-white text-primary border-4 border-primary/20 shadow-inner' : 'bg-gray-50 text-gray-300'
                                                }`}>
                                                {isCompleted ? <CheckCircle2 size={24} /> : <span className="font-bold text-lg font-amiri">{i + 1}</span>}
                                            </div>
                                            <p className={`text-[10px] uppercase font-black tracking-[0.1em] ${isCompleted || isCurrent ? 'text-gray-900 opacity-100' : 'text-gray-300 opacity-50'
                                                }`}>
                                                {step.name}
                                            </p>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Recent Documents Table */}
                        <div className="bg-white p-12 rounded-[3rem] border border-gray-100 shadow-xl shadow-black/[0.02]">
                            <h2 className="text-3xl font-bold font-amiri mb-10 flex items-center gap-3 text-gray-900 border-b border-gray-50 pb-6">
                                <FileText className="text-primary" size={28} />
                                {t('documents')}
                            </h2>
                            <div className="space-y-4">
                                {documents.length > 0 ? documents.map((doc, i) => (
                                    <div key={i} className="flex items-center justify-between p-6 hover:bg-gray-50 rounded-[2rem] border-2 border-transparent hover:border-gray-50 transition-all group">
                                        <div className="flex items-center gap-6">
                                            <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white group-hover:rotate-6">
                                                <FileText size={24} />
                                            </div>
                                            <div>
                                                <p className="font-bold text-gray-900 text-lg group-hover:text-primary transition-colors">{doc.file_name}</p>
                                                <p className="text-xs text-gray-400 font-medium uppercase tracking-widest mt-1">{new Date(doc.created_at).toLocaleDateString()} • {doc.file_size}</p>
                                            </div>
                                        </div>
                                        <a
                                            href={doc.file_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-gray-400 hover:text-primary hover:bg-white shadow-sm hover:shadow transition-all border border-gray-100"
                                        >
                                            <Download size={20} />
                                        </a>
                                    </div>
                                )) : (
                                    <div className="text-center py-20 px-10">
                                        <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-200">
                                            <FileText size={40} />
                                        </div>
                                        <p className="text-gray-400 font-black uppercase tracking-widest text-xs italic">{t('noDocs')}</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="space-y-12">
                        {/* Payment Section */}
                        {pendingInvoice ? (
                            <div className="bg-primary p-10 rounded-[3rem] text-white shadow-[0_20px_50px_rgba(132,18,44,0.3)] relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl group-hover:scale-150 transition-transform duration-1000" />
                                <div className="relative z-10">
                                    <h3 className="text-xs font-black uppercase tracking-[0.4em] mb-10 opacity-60 flex items-center gap-2">
                                        <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse" />
                                        {t('pendingInvoice')}
                                    </h3>
                                    <div className="mb-10">
                                        <p className="text-sm opacity-60 mb-2 font-cairo">{pendingInvoice.description}</p>
                                        <p className="text-6xl font-black font-amiri leading-none">
                                            {pendingInvoice.amount.toFixed(3)}
                                            <span className="text-sm font-normal ml-3 uppercase tracking-widest opacity-60">OMR</span>
                                        </p>
                                    </div>
                                    <a
                                        href={pendingInvoice.payment_link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-full bg-white text-primary font-black py-6 rounded-2xl hover:bg-gray-50 transition-all flex items-center justify-center gap-3 text-xl shadow-2xl hover:-translate-y-1 active:scale-95 duration-300"
                                    >
                                        <CreditCard size={24} />
                                        {t('payNow')}
                                    </a>
                                    <p className="text-[10px] text-center mt-6 uppercase font-bold tracking-[0.2em] opacity-40">{t('securePayment')}</p>
                                </div>
                            </div>
                        ) : (
                            <div className="bg-white p-10 rounded-[3rem] text-gray-400 text-center border border-gray-100 shadow-sm relative overflow-hidden">
                                <CheckCircle2 size={48} className="mx-auto mb-6 text-green-100" />
                                <p className="font-black uppercase tracking-[0.2em] text-[10px] text-gray-400">{t('allSettled')}</p>
                            </div>
                        )}

                        {/* Consultant Profile */}
                        <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm text-center relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-primary/[0.03] to-transparent" />
                            <div className="relative z-10">
                                <div className="w-28 h-28 bg-gray-50 rounded-3xl mx-auto mb-8 flex items-center justify-center text-primary text-4xl font-black border-4 border-white shadow-xl rotate-3 group-hover:rotate-0 transition-transform">
                                    AA
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-1 font-amiri">Ali Al-Subhi</h3>
                                <p className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mb-8">Senior Partner & Auditor</p>
                                <div className="h-px bg-gray-50 mb-8" />
                                <p className="text-sm text-gray-500 font-cairo leading-relaxed mb-10 italic">
                                    "Your success is built on a foundation of precision and regulatory trust."
                                </p>
                                <button className="w-full py-4 border-2 border-primary/10 text-primary font-black rounded-2xl hover:bg-primary/5 transition-all text-xs tracking-widest uppercase flex items-center justify-center gap-2 group">
                                    <ChevronRight className="rotate-270 group-hover:-translate-y-1 transition-transform" size={16} />
                                    Schedule Review
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

