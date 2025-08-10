
"use client";

import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { auth, db } from "@/lib/firebase";
import { signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { SidebarProvider, Sidebar, SidebarTrigger, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarHeader, SidebarFooter } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Home, Users, LogOut, Settings, Briefcase, FileText } from "lucide-react";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";

const ADMIN_EMAIL = "techzoro.in@gmail.com";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    const checkAuthorization = async () => {
      if (!loading) {
        if (!user) {
          router.push("/admin/login");
          return;
        }

        if (user.email === ADMIN_EMAIL) {
          setIsAuthorized(true);
          return;
        }

        try {
          const adminDocRef = doc(db, "admins", user.uid);
          const docSnap = await getDoc(adminDocRef);

          if (docSnap.exists() && docSnap.data().email === user.email) {
            setIsAuthorized(true);
          } else {
            router.push("/admin/login");
          }
        } catch (error) {
            console.error("Error checking admin status:", error);
            router.push("/admin/login");
        }
      }
    };

    checkAuthorization();
  }, [user, loading, router]);

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/admin/login");
  };

  if (loading || !isAuthorized) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <SidebarProvider>
        <Sidebar>
            <SidebarHeader>
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold">Admin Panel</h2>
                    <ThemeToggle />
                </div>
            </SidebarHeader>
             <SidebarMenu>
                <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                        <Link href="/admin">
                            <Home />
                            Dashboard
                        </Link>
                    </SidebarMenuButton>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                        <Link href="/admin/users">
                            <Users />
                            Access Control
                        </Link>
                    </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                        <Link href="/admin/services">
                            <Briefcase />
                            Services
                        </Link>
                    </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                    <SidebarMenuButton asChild>
                        <Link href="/admin/service-pages">
                            <FileText />
                            Service Pages
                        </Link>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarMenu>
            <SidebarFooter>
                 <SidebarMenu>
                    <SidebarMenuItem>
                         <SidebarMenuButton onClick={handleLogout}>
                            <LogOut />
                            Logout
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
        </Sidebar>
        <main className="flex-1 p-4 md:p-8">
            <div className="md:hidden mb-4">
                <SidebarTrigger />
            </div>
            {children}
        </main>
    </SidebarProvider>
  );
}
