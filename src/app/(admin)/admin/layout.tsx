'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import type { Metadata } from "next";
import Link from 'next/link';
import { LayoutDashboard, FileText, Users, Settings, LogOut, ChevronRight } from 'lucide-react';
import { Cairo, Amiri } from 'next/font/google';
import Image from 'next/image';
import LogoutButton from "@/components/admin/LogoutButton";
import "@/app/globals.css";
import { usePathname, useRouter } from 'next/navigation';

const cairo = Cairo({
    subsets: ['arabic', 'latin'],
    variable: '--font-cairo',
});

const amiri = Amiri({
    subsets: ['arabic', 'latin'],
    weight: ['400', '700'],
    variable: '--font-amiri',
});

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const router = useRouter();
    const [checking, setChecking] = useState(true);
    const isLoginPage = pathname === '/admin/login';

    useEffect(() => {
        if (isLoginPage) {
            setChecking(false);
            return;
        }

        const checkAdmin = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) {
                router.push('/admin/login');
                return;
            }

            const { data: profile } = await supabase
                .from('profiles')
                .select('role')
                .eq('id', user.id)
                .single();

            if (profile?.role !== 'admin') {
                await supabase.auth.signOut();
                router.push('/admin/login');
            } else {
                setChecking(false);
            }
        };

        checkAdmin();
    }, [isLoginPage, router]);

    const sidebarItems = [
        { label: 'Dashboard', href: '/admin', icon: <LayoutDashboard size={20} /> },
        { label: 'Content Management', href: '/admin/content', icon: <FileText size={20} /> },
        { label: 'Client Management', href: '/admin/clients', icon: <Users size={20} /> },
        { label: 'System Settings', href: '/admin/settings', icon: <Settings size={20} /> },
    ];

    if (checking) {
        return (
            <html lang="en">
                <body className="min-h-screen flex items-center justify-center bg-[#fdfaf6]">
                    <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                </body>
            </html>
        );
    }

    if (isLoginPage) {
        return (
            <html lang="en">
                <body className={`${cairo.variable} ${amiri.variable} font-sans bg-gray-50 text-gray-900 m-0`}>
                    {children}
                </body>
            </html>
        );
    }

    return (
        <html lang="en">
            <body className={`${cairo.variable} ${amiri.variable} font-sans bg-gray-50 text-gray-900 m-0`}>
                <div className="flex min-h-screen">
                    {/* Sidebar */}
                    <aside className="w-64 bg-primary text-white flex flex-col fixed h-full z-20">
                        <div className="p-6 flex items-center gap-3 border-b border-white/10">
                            <Image 
                                src="/Maisarah_Bw.jpg" 
                                alt="Maisarah Logo" 
                                width={180} 
                                height={60} 
                                className="h-12 w-auto object-contain rounded-md" 
                            />
                        </div>

                        <nav className="flex-1 p-4 mt-4 space-y-2">
                            {sidebarItems.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className="flex items-center justify-between p-3 rounded-xl hover:bg-white/10 transition-colors group"
                                >
                                    <div className="flex items-center gap-3">
                                        {item.icon}
                                        <span className="text-sm font-medium">{item.label}</span>
                                    </div>
                                    <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                                </Link>
                            ))}
                        </nav>

                        <div className="p-4 border-t border-white/10">
                            <LogoutButton />
                        </div>
                    </aside>

                    {/* Main Content */}
                    <main className="flex-1 ml-64 min-h-screen">
                        {children}
                    </main>
                </div>
            </body>
        </html>
    );
}
