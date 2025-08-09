
"use client";

import { Button } from "./ui/button";
import { useSearchParams } from "next/navigation";

const MatrixIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16v16H4z"/>
        <path d="M8 8v8"/>
        <path d="M12 8v8"/>
        <path d="M16 8v8"/>
        <path d="M8 12h8"/>
    </svg>
);

export function MatrixLoginButton() {
  const searchParams = useSearchParams();
  const from = searchParams.get('from');
  
  const handleLogin = () => {
    const clientId = 'cid_428c0433a8d6414198b4c53e3d5e4efe';
    const redirectUri = `${window.location.origin}/api/callback`;
    const scope = 'identify email';
    const responseType = 'code';

    const params = new URLSearchParams({
      client_id: clientId,
      redirect_uri: redirectUri,
      response_type: responseType,
      scope: scope,
    });

    if (from) {
      params.set('state', from);
    }

    const authUrl = `https://federation.mtx-dev.com/oauth/authorize?${params.toString()}`;
    window.location.href = authUrl;
  };

  return (
    <Button onClick={handleLogin} className="w-full" variant="outline">
      <MatrixIcon />
      Login with Matrix
    </Button>
  );
}
