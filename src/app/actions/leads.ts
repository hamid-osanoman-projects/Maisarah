'use server';

import { supabase } from '@/lib/supabase';

export async function createLeadAction(data: {
    fullName: string;
    companyName: string;
    email: string;
    phone: string;
    serviceType: string;
}) {
    try {
        const { error } = await supabase
            .from('leads')
            .insert({
                full_name: data.fullName,
                company_name: data.companyName,
                email: data.email,
                phone: data.phone,
                service_type: data.serviceType,
                status: 'pending'
            });

        if (error) {
            // Check for unique constraint violation (user already applied)
            if (error.code === '23505') {
                return { success: false, error: 'An application with this email already exists.' };
            }
            throw error;
        }

        return { success: true };
    } catch (error: any) {
        console.error('Create Lead Error:', error);
        return { success: false, error: error.message };
    }
}

export async function getLeadsAction() {
    try {
        const { data, error } = await supabase
            .from('leads')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) throw error;
        return { success: true, data };
    } catch (error: any) {
        console.error('Get Leads Error:', error);
        return { success: false, error: error.message };
    }
}

export async function updateLeadStatusAction(leadId: string, status: 'approved' | 'rejected') {
    try {
        const { error } = await supabase
            .from('leads')
            .update({ status })
            .eq('id', leadId);

        if (error) throw error;
        return { success: true };
    } catch (error: any) {
        console.error('Update Lead Status Error:', error);
        return { success: false, error: error.message };
    }
}
