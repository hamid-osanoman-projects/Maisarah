'use client';

import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { LogOut } from 'lucide-react';

export default function LogoutButton() {
    const router = useRouter();

    const handleLogout = async () => {
        await supabase.auth.signOut();
        window.location.href = '/en/portal';
    };

    return (
        <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-red-500/20 text-red-100 transition-colors"
        >
            <LogOut size={20} />
            <span className="text-sm font-medium">Log Out</span>
        </button>
    );
}
