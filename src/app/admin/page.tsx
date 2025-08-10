"use client";

import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const ADMIN_EMAIL = "techzoro.in@gmail.com";

export default function AdminPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && (!user || user.email !== ADMIN_EMAIL)) {
      router.push("/admin/login");
    }
  }, [user, loading, router]);

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/admin/login");
  };

  if (loading || !user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-950">
       <header className="bg-white dark:bg-gray-900 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Admin Dashboard</h1>
            <Button onClick={handleLogout}>Logout</Button>
          </div>
        </div>
      </header>
       <main className="flex-1 p-8">
        <div className="max-w-7xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle>Welcome, Admin!</CardTitle>
                <CardDescription>
                  You have successfully logged in to the admin panel.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p>This is your secure admin dashboard.</p>
              </CardContent>
            </Card>
        </div>
      </main>
    </div>
  );
}
