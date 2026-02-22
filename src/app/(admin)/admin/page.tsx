'use client';

import { LayoutDashboard, Users, FileText, Settings, Globe } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function AdminDashboard() {
    const stats = [
        { label: 'Total Clients', value: '24', icon: <Users size={20} />, color: 'bg-primary/10 text-primary' },
        { label: 'Pending Reports', value: '12', icon: <FileText size={20} />, color: 'bg-amber-500/10 text-amber-600' },
        { label: 'Unpaid Invoices', value: '5', icon: <FileText size={20} />, color: 'bg-red-500/10 text-red-600' },
        { label: 'Active Projects', value: '8', icon: <LayoutDashboard size={20} />, color: 'bg-green-500/10 text-green-600' },
    ];

    return (
        <div className="p-12 bg-[#fdfaf6] min-h-screen">
            <header className="mb-12 border-b border-gray-100 pb-8">
                <h1 className="text-4xl font-bold font-amiri text-gray-900 mb-2">Management Overview</h1>
                <p className="text-gray-400 font-cairo text-sm">Welcome back to Maisarah Admin Studio. Here is your current business pulse.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                {stats.map((stat, i) => (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        key={i}
                        className="bg-white p-8 rounded-[2rem] shadow-xl shadow-black/[0.02] border border-gray-100 flex items-center justify-between"
                    >
                        <div>
                            <p className="text-[10px] uppercase font-black tracking-[0.2em] text-gray-300 mb-3">{stat.label}</p>
                            <p className="text-4xl font-bold text-gray-900 font-amiri leading-none">{stat.value}</p>
                        </div>
                        <div className={`${stat.color} p-4 rounded-2xl`}>
                            {stat.icon}
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-black/[0.02] border border-gray-100">
                    <h2 className="text-2xl font-bold mb-8 font-amiri flex items-center gap-3 text-gray-800">
                        <Globe size={24} className="text-primary" />
                        Executive Actions
                    </h2>
                    <div className="grid grid-cols-2 gap-6">
                        <Link href="/admin/content" className="p-6 border border-gray-50 rounded-2xl hover:bg-gray-50 hover:border-primary/20 transition-all flex flex-col items-center text-center gap-4 group">
                            <div className="p-4 bg-primary/10 text-primary rounded-2xl group-hover:rotate-6 transition-transform">
                                <FileText size={28} />
                            </div>
                            <span className="font-bold text-gray-900">Manage Content</span>
                        </Link>
                        <Link href="/admin/clients" className="p-6 border border-gray-50 rounded-2xl hover:bg-gray-50 hover:border-primary/20 transition-all flex flex-col items-center text-center gap-4 group">
                            <div className="p-4 bg-primary/10 text-primary rounded-2xl group-hover:rotate-6 transition-transform">
                                <Users size={28} />
                            </div>
                            <span className="font-bold text-gray-900">Manage Clients</span>
                        </Link>
                    </div>
                </div>

                <div className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-black/[0.02] border border-gray-100">
                    <h2 className="text-2xl font-bold mb-8 font-amiri flex items-center gap-3 text-gray-800">
                        <Settings size={24} className="text-primary" />
                        Infrastructure Health
                    </h2>
                    <div className="space-y-6">
                        {[
                            { name: 'Sanity CMS', status: 'CONNECTED', color: 'text-green-600' },
                            { name: 'Supabase Auth', status: 'CONNECTED', color: 'text-green-600' },
                            { name: 'Payment Gateway', status: 'SANDBOX MODE', color: 'text-amber-600' },
                        ].map((sys, i) => (
                            <div key={i} className="flex justify-between items-center p-4 bg-gray-50/50 rounded-xl">
                                <span className="text-xs font-black uppercase tracking-widest text-gray-400">{sys.name}</span>
                                <span className={`${sys.color} text-[10px] font-black bg-white px-3 py-1.5 rounded-full border border-gray-100 shadow-sm`}>{sys.status}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

