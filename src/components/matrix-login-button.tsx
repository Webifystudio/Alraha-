
"use client";

import { Button } from "./ui/button";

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
  const handleLogin = () => {
    const authUrl = `https://mtx-tech.vercel.app/oauth/authorize?client_id=cid_428c0433a8d6414198b4c53e3d5e4efe&redirect_uri=https%3A%2F%2F9000-firebase-studio-1754573709349.cluster-44kx2eiocbhe2tyk3zoyo3ryuo.cloudworkstations.dev%2Fadmin%2Flogin&response_type=code&scope=identify+email`;
    window.location.href = authUrl;
  };

  return (
    <Button onClick={handleLogin} className="w-full" variant="outline">
      <MatrixIcon />
      Login with Matrix
    </Button>
  );
}
