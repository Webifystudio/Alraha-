
"use client";

import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { auth, db } from "@/lib/firebase";
import { signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { SidebarProvider, Sidebar, SidebarTrigger, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarHeader, SidebarFooter } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Home, Users, LogOut, Settings, Briefcase, FileText, MountainIcon, Star } from "lucide-react";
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
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="flex flex-col items-center">
          <div className="loader ease-linear rounded-full border-4 border-t-4 border-gray-200 h-12 w-12 mb-4"></div>
          <p className="text-muted-foreground">Loading Admin Panel...</p>
        </div>
        <style jsx>{`
          .loader {
            border-top-color: hsl(var(--primary));
            animation: spinner 1.5s linear infinite;
          }
          @keyframes spinner {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen w-full bg-muted/40">
        <SidebarProvider>
            <Sidebar variant="inset" collapsible="icon">
                <SidebarHeader>
                    <div className="flex items-center justify-between p-2">
                         <Button variant="ghost" size="icon" className="w-9 h-9" asChild>
                            <Link href="/">
                               <MountainIcon className="w-5 h-5 text-primary"/>
                            </Link>
                         </Button>
                        <div className="group-data-[collapsible=icon]:hidden">
                            <ThemeToggle />
                        </div>
                    </div>
                </SidebarHeader>
                <SidebarMenu className="flex flex-col justify-between flex-1">
                    <div className="space-y-1">
                        <SidebarMenuItem>
                            <SidebarMenuButton asChild tooltip="Dashboard">
                                <Link href="/admin">
                                    <Home />
                                    <span className="group-data-[collapsible=icon]:hidden">Dashboard</span>
                                </Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                        <SidebarMenuItem>
                            <SidebarMenuButton asChild tooltip="Access Control">
                                <Link href="/admin/users">
                                    <Users />
                                    <span className="group-data-[collapsible=icon]:hidden">Access Control</span>
                                </Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                        <SidebarMenuItem>
                            <SidebarMenuButton asChild tooltip="Service Pages">
                                <Link href="/admin/service-pages">
                                    <FileText />
                                    <span className="group-data-[collapsible=icon]:hidden">Service Pages</span>
                                </Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                        <SidebarMenuItem>
                            <SidebarMenuButton asChild tooltip="Testimonials">
                                <Link href="/admin/testimonials">
                                    <Star />
                                    <span className="group-data-[collapsible=icon]:hidden">Testimonials</span>
                                </Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    </div>
                    <div className="space-y-1">
                        <SidebarMenuItem>
                            <SidebarMenuButton onClick={handleLogout} tooltip="Logout">
                                <LogOut />
                                <span className="group-data-[collapsible=icon]:hidden">Logout</span>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    </div>
                </SidebarMenu>
            </Sidebar>
             <div className="flex flex-col flex-1">
                <header className="flex h-14 items-center gap-4 border-b bg-background px-4 md:px-6 sticky top-0 z-30">
                    <div className="md:hidden">
                        <SidebarTrigger />
                    </div>
                    <h1 className="text-lg font-semibold md:text-xl">Admin Panel</h1>
                </header>
                <main className="flex-1 p-4 md:p-6">
                    {children}
                </main>
            </div>
        </SidebarProvider>
    </div>
  );
}
