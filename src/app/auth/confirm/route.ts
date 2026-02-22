import { createRouteHandlerClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
    const requestUrl = new URL(request.url);
    const code = requestUrl.searchParams.get('code');
    const type = requestUrl.searchParams.get('type');

    if (code) {
        const cookieStore = await cookies();
        const supabase = createRouteHandlerClient({ cookies: () => cookieStore });

        // Exchange the code for a session
        const { error } = await supabase.auth.exchangeCodeForSession(code);

        if (!error) {
            // Redirect to a specific page based on the type
            if (type === 'invite' || type === 'signup') {
                // If it's an invitation, take them to the "Set Password" reset flow
                // Or simply the profile page to update their info
                return NextResponse.redirect(`${requestUrl.origin}/en/portal/reset-password`);
            }
        }
    }

    // Return the user to an error page or the home page if something went wrong
    return NextResponse.redirect(`${requestUrl.origin}/en/portal?error=invalid_link`);
}
