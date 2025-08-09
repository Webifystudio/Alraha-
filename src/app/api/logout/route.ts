
import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function GET(request: NextRequest) {
    const cookieStore = cookies();
    const accessToken = cookieStore.get('mx_access_token')?.value;

    if (accessToken) {
        // This part is optional but recommended: revoke the token with the provider
        try {
            await fetch('https://mtx-tech.vercel.app/api/oauth/revoke', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: new URLSearchParams({
                    token: accessToken,
                    client_id: 'cid_428c0433a8d6414198b4c53e3d5e4efe',
                    client_secret: 'csec_d5ee261603ee437a91cf26e550010234',
                })
            });
        } catch (error) {
            console.error("Failed to revoke token", error);
        }
    }
    
    // Clear the cookie
    const response = NextResponse.redirect(new URL('/admin/login', request.url));
    response.cookies.set('mx_access_token', '', {
        httpOnly: true,
        secure: process.env.NODE_ENV !== 'development',
        maxAge: -1, 
        path: '/',
    });

    return response;
}
