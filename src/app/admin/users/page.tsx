
"use client";

import { useState, useEffect } from 'react';
import { db, auth } from '@/lib/firebase';
import { collection, getDocs, doc, setDoc, deleteDoc, where, query, getDoc } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Trash2, UserPlus } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';

const ADMIN_EMAIL = "techzoro.in@gmail.com";

interface AdminUser {
    id: string;
    email: string;
}

export default function UsersPage() {
    const { user } = useAuth();
    const [admins, setAdmins] = useState<AdminUser[]>([]);
    const [newAdminEmail, setNewAdminEmail] = useState('');
    const [isSuperAdmin, setIsSuperAdmin] = useState(false);
    const { toast } = useToast();

    useEffect(() => {
        if (user) {
            setIsSuperAdmin(user.email === ADMIN_EMAIL);
            fetchAdmins();
        }
    }, [user]);

    const fetchAdmins = async () => {
        const adminsCollection = collection(db, 'admins');
        const adminSnapshot = await getDocs(adminsCollection);
        const adminList = adminSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as AdminUser));
        setAdmins(adminList);
    };

    const handleAddAdmin = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!isSuperAdmin) {
            toast({ variant: 'destructive', title: 'Permission Denied', description: 'Only the super admin can add new admins.' });
            return;
        }

        if (!newAdminEmail) {
            toast({ variant: 'destructive', title: 'Error', description: 'Email cannot be empty.' });
            return;
        }
        
        try {
            // Firestore doesn't have a direct way to get a user by email,
            // so we add by email and assume the user exists in Firebase Auth.
            // A more robust solution would use Firebase Functions to verify user existence.
            const newAdminRef = doc(collection(db, 'admins'));
            await setDoc(newAdminRef, { email: newAdminEmail });

            toast({ title: 'Success', description: 'New admin has been added.' });
            setNewAdminEmail('');
            fetchAdmins();
        } catch (error: any) {
            toast({ variant: 'destructive', title: 'Error adding admin', description: error.message });
        }
    };

    const handleRemoveAdmin = async (adminId: string) => {
        if (!isSuperAdmin) {
            toast({ variant: 'destructive', title: 'Permission Denied', description: 'Only the super admin can remove admins.' });
            return;
        }

        try {
            await deleteDoc(doc(db, 'admins', adminId));
            toast({ title: 'Success', description: 'Admin has been removed.' });
            fetchAdmins();
        } catch (error: any) {
            toast({ variant: 'destructive', title: 'Error removing admin', description: error.message });
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Access Control</CardTitle>
                <CardDescription>Manage user access to the admin panel.</CardDescription>
            </CardHeader>
            <CardContent>
                {isSuperAdmin && (
                    <form onSubmit={handleAddAdmin} className="flex gap-2 mb-8">
                        <Input
                            type="email"
                            placeholder="new.admin@example.com"
                            value={newAdminEmail}
                            onChange={(e) => setNewAdminEmail(e.target.value)}
                        />
                        <Button type="submit">
                            <UserPlus className="mr-2" /> Add Admin
                        </Button>
                    </form>
                )}
                <div className="space-y-4">
                    <h3 className="text-lg font-medium">Authorized Admins</h3>
                     <div className="border rounded-md">
                        <div className="p-4 font-semibold bg-muted">
                            {ADMIN_EMAIL} (Super Admin)
                        </div>
                        {admins.map((admin) => (
                            <div key={admin.id} className="flex items-center justify-between p-4 border-t">
                                <span>{admin.email}</span>
                                {isSuperAdmin && (
                                    <Button variant="ghost" size="icon" onClick={() => handleRemoveAdmin(admin.id)}>
                                        <Trash2 className="h-4 w-4 text-destructive" />
                                        <span className="sr-only">Remove</span>
                                    </Button>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
