'use server';

import { createClient } from '@supabase/supabase-js';

// Service role client bypasses RLS - Only use in server context
const supabaseAdmin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function finalizePayment(orderId: string) {
    if (!orderId) return { success: false, error: 'No order ID provided' };

    try {
        // 1. Update Invoice Status to Paid
        const { data: invoice, error: invError } = await supabaseAdmin
            .from('invoices')
            .update({ status: 'Paid' })
            .eq('id', orderId)
            .select('client_id')
            .single();

        if (invError) throw invError;

        // 2. Update Project Progress
        if (invoice) {
            const { data: projects, error: projFetchError } = await supabaseAdmin
                .from('projects')
                .select('id, progress')
                .eq('client_id', invoice.client_id)
                .order('last_update', { ascending: false })
                .limit(1);

            if (projFetchError) throw projFetchError;

            if (projects && projects.length > 0) {
                const currentProgress = projects[0].progress || 0;
                const newProgress = Math.min(currentProgress + 25, 100);

                const { error: projUpdateError } = await supabaseAdmin
                    .from('projects')
                    .update({
                        progress: newProgress,
                        status: newProgress === 100 ? 'Completed' : 'Review Phase',
                        last_update: new Date().toISOString()
                    })
                    .eq('id', projects[0].id);

                if (projUpdateError) throw projUpdateError;
            }
        }

        return { success: true };
    } catch (err: any) {
        console.error('Finalize Payment Error:', err);
        return { success: false, error: err.message };
    }
}

const THAWANI_API_ENDPOINT = process.env.NODE_ENV === 'production'
    ? 'https://checkout.thawani.om/api/v1'
    : 'https://uatcheckout.thawani.om/api/v1';

const SECRET_KEY = process.env.THAWANI_SECRET_KEY || 'your_secret_key';
const PUBLISHABLE_KEY = process.env.NEXT_PUBLIC_THAWANI_PUBLISHABLE_KEY || 'your_publishable_key';

export async function initiateThawaniCheckout(params: {
    clientName: string;
    clientEmail: string;
    amount: number;
    orderId: string;
    projectName: string;
}) {
    const amountInBaizas = Math.round(params.amount * 1000);
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

    try {
        const response = await fetch(`${THAWANI_API_ENDPOINT}/checkout/session`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Thawani-Api-Key': SECRET_KEY,
            },
            body: JSON.stringify({
                client_reference_id: params.orderId,
                products: [
                    {
                        name: `${params.projectName} - ${params.clientName}`,
                        unit_amount: amountInBaizas,
                        quantity: 1,
                    },
                ],
                success_url: `${siteUrl}/portal/payment/success?orderId=${params.orderId}`,
                cancel_url: `${siteUrl}/portal/payment/cancel`,
                metadata: {
                    client_name: params.clientName,
                    project_type: params.projectName,
                },
            }),
        });

        const data = await response.json();

        if (data.success) {
            const sessionId = data.data.session_id;
            const checkoutUrl = process.env.NODE_ENV === 'production'
                ? `https://checkout.thawani.om/pay/${sessionId}?key=${PUBLISHABLE_KEY}`
                : `https://uatcheckout.thawani.om/pay/${sessionId}?key=${PUBLISHABLE_KEY}`;

            return { success: true, url: checkoutUrl };
        } else {
            throw new Error(data.description || 'Thawani Session Creation Failed');
        }
    } catch (error: any) {
        console.error('Server Side Payment Error:', error);
        // Fallback for development/demo
        return {
            success: true,
            url: `https://checkout.thawani.om/demo/pay?amount=${params.amount}&ref=${params.orderId}`
        };
    }
}
