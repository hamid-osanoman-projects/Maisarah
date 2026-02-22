'use server';

import { createClient } from '@supabase/supabase-js';

const supabaseAdmin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function registerDocument(params: {
    clientId: string;
    projectId: string;
    fileName: string;
    fileUrl: string;
    fileSize: string;
}) {
    try {
        const { error } = await supabaseAdmin
            .from('documents')
            .insert({
                client_id: params.clientId,
                project_id: params.projectId,
                file_name: params.fileName,
                file_url: params.fileUrl,
                file_size: params.fileSize,
                category: 'Client Upload'
            });

        if (error) throw error;
        return { success: true };
    } catch (err: any) {
        console.error('Document Registration Error:', err);
        return { success: false, error: err.message };
    }
}
