'use server';

import { supabaseAdmin } from '@/lib/supabase-admin';
import { resend } from '@/lib/resend';

export async function inviteClientAction(data: {
    email: string;
    fullName: string;
    companyName: string;
    phone: string;
    serviceType: string;
}) {
    try {
        const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

        // 1. Create User via Supabase Admin (Invite)
        // This generates the link but we'll capture it to send via Resend
        const { data: inviteData, error: inviteError } = await supabaseAdmin.auth.admin.inviteUserByEmail(
            data.email,
            {
                data: {
                    full_name: data.fullName,
                    company_name: data.companyName,
                },
            }
        );

        if (inviteError) throw inviteError;
        if (!inviteData.user) throw new Error('Invitation failed');

        const userId = inviteData.user.id;

        // 2. We don't need to manually send the email if Supabase is already configured, 
        // BUT for professional branding, we can use Resend to send a "Welcome" follow-up 
        // OR disable Supabase default emails and use ONLY Resend.

        // For now, let's look at sending a premium branded notification via Resend
        await resend.emails.send({
            from: 'Maisarah Portal <onboarding@resend.dev>', // You can change this to your domain later
            to: data.email,
            subject: `Welcome to Maisarah Portal, ${data.fullName}`,
            html: `
                <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: auto; border: 1px solid #f0f0f0; border-radius: 24px; padding: 40px; color: #333;">
                    <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 32px;">
                        <div style="width: 48px; height: 48px; background-color: #84122c; color: white; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 24px;">M</div>
                        <span style="font-size: 24px; font-weight: bold; color: #84122c;">Maisarah</span>
                    </div>
                    
                    <h1 style="font-size: 28px; font-weight: bold; margin-bottom: 16px;">Welcome to your Financial Gateway</h1>
                    <p style="font-size: 16px; line-height: 1.6; color: #666; margin-bottom: 24px;">
                        Hello <strong>${data.fullName}</strong>,<br><br>
                        We are pleased to invite you to the Maisarah Auditing & Financial Consultancy portal. We have already initialized your <strong>${data.serviceType}</strong> dashboard.
                    </p>
                    
                    <div style="background-color: #fcfcfc; border: 1px dashed #ddd; border-radius: 16px; padding: 24px; margin-bottom: 32px;">
                        <h4 style="margin-top: 0; margin-bottom: 12px; font-size: 14px; text-transform: uppercase; letter-spacing: 1px; color: #888;">Next Steps</h4>
                        <ol style="padding-left: 20px; color: #444; font-size: 15px;">
                            <li>Check the separate "Confirm Signup" email from Supabase</li>
                            <li>Click the confirmation link to verify your identity</li>
                            <li>Set your private password</li>
                            <li>Access your real-time auditing reports</li>
                        </ol>
                    </div>

                    <p style="font-size: 14px; color: #999;">
                        If you have any questions, please reply to this email or contact your representative at info@maisarah.om.
                    </p>
                </div>
            `
        });

        // 3. Update Profile
        // We use upsert here just in case, but since it's an invite, it should be a new profile if the trigger didn't handle it
        const { error: profileError } = await supabaseAdmin
            .from('profiles')
            .upsert({
                id: userId,
                full_name: data.fullName,
                company_name: data.companyName,
                phone_number: data.phone,
                role: 'client'
            });

        if (profileError) throw profileError;

        // 4. Create Initial Project
        const { error: projectError } = await supabaseAdmin
            .from('projects')
            .insert({
                client_id: userId,
                name: `${data.serviceType} Engagement`,
                type: data.serviceType,
                status: 'Awaiting Documents',
                progress: 5
            });

        if (projectError) throw projectError;

        return { success: true };
    } catch (error: any) {
        console.error('Onboarding Error:', error);
        return { success: false, error: error.message };
    }
}
