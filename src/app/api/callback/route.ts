
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get('code');
  const from = searchParams.get('state'); // The 'from' path is passed in the 'state' parameter

  if (!code) {
    return NextResponse.json({ error: 'No code provided' }, { status: 400 });
  }

  const clientId = 'cid_428c0433a8d6414198b4c53e3d5e4efe';
  const clientSecret = 'csec_d5ee261603ee437a91cf26e550010234';
  const redirectUri = `${new URL(request.url).origin}/api/callback`;

  try {
    const response = await fetch('https://mtx-tech.vercel.app/api/oauth/token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        grant_type: 'authorization_code',
        code,
        redirect_uri: redirectUri,
        client_id: clientId,
        client_secret: clientSecret,
      }),
    });

    const responseText = await response.text();
    let data;

    if (!response.ok) {
        throw new Error(`Failed to parse response from token endpoint. Status: ${response.status}. Body: ${responseText}`);
    }

    try {
      data = JSON.parse(responseText);
    } catch (error) {
      console.error('Failed to parse JSON response:', responseText);
      throw new Error(`Failed to parse response from token endpoint. Status: ${response.status}. Body: ${responseText}`);
    }

    const { access_token, expires_in } = data;

    const redirectUrl = from ? new URL(from, request.url) : new URL('/admin', request.url);

    const responseRedirect = NextResponse.redirect(redirectUrl);
    responseRedirect.cookies.set('mx_access_token', access_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV !== 'development',
      maxAge: expires_in,
      path: '/',
    });

    return responseRedirect;
  } catch (error: any) {
    console.error('Error in callback route:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
