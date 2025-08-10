
"use client";

import { useState, useEffect } from 'react';
import { db } from '@/lib/firebase';
import { collection, addDoc, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { PlusCircle, Trash2, Briefcase } from 'lucide-react';
import Image from 'next/image';

const IMGBB_API_KEY = process.env.NEXT_PUBLIC_IMGBB_API_KEY || 'YOUR_IMGBB_API_KEY'; // IMPORTANT: Replace with your ImgBB API key or set it as an environment variable

interface Service {
    id: string;
    title: string;
    description: string;
    imageUrl?: string;
}

export default function ServicesPage() {
    const [services, setServices] = useState<Service[]>([]);
    const [newTitle, setNewTitle] = useState('');
    const [newDescription, setNewDescription] = useState('');
    const [newImage, setNewImage] = useState<File | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const { toast } = useToast();

    const fetchServices = async () => {
        const servicesCollection = collection(db, 'services');
        const serviceSnapshot = await getDocs(servicesCollection);
        const serviceList = serviceSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Service));
        setServices(serviceList);
    };

    useEffect(() => {
        fetchServices();
    }, []);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setNewImage(e.target.files[0]);
        }
    };

    const handleAddService = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        let imageUrl = '';

        if (newImage) {
            try {
                const formData = new FormData();
                formData.append('image', newImage);

                const response = await fetch(`https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`, {
                    method: 'POST',
                    body: formData,
                });

                const result = await response.json();
                if (result.success) {
                    imageUrl = result.data.url;
                } else {
                    throw new Error(result.error.message);
                }
            } catch (error: any) {
                toast({ variant: 'destructive', title: 'Image Upload Failed', description: error.message });
                setIsSubmitting(false);
                return;
            }
        }

        try {
            await addDoc(collection(db, 'services'), {
                title: newTitle,
                description: newDescription,
                imageUrl: imageUrl,
            });
            toast({ title: 'Success', description: 'New service has been added.' });
            setNewTitle('');
            setNewDescription('');
            setNewImage(null);
            setIsDialogOpen(false);
            fetchServices();
        } catch (error: any) {
            toast({ variant: 'destructive', title: 'Error adding service', description: error.message });
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleRemoveService = async (serviceId: string) => {
        try {
            await deleteDoc(doc(db, 'services', serviceId));
            toast({ title: 'Success', description: 'Service has been removed.' });
            fetchServices();
        } catch (error: any) {
            toast({ variant: 'destructive', title: 'Error removing service', description: error.message });
        }
    };

    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>Services</CardTitle>
                    <CardDescription>Manage your services offered on the home page.</CardDescription>
                </div>
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogTrigger asChild>
                        <Button>
                            <PlusCircle className="mr-2" /> Add Service
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Create New Service</DialogTitle>
                        </DialogHeader>
                        <form onSubmit={handleAddService} className="space-y-4">
                            <Input
                                placeholder="Service Title"
                                value={newTitle}
                                onChange={(e) => setNewTitle(e.target.value)}
                                required
                            />
                            <Textarea
                                placeholder="Service Description"
                                value={newDescription}
                                onChange={(e) => setNewDescription(e.target.value)}
                                required
                            />
                            <Input
                                type="file"
                                onChange={handleImageChange}
                                accept="image/*"
                            />
                             <DialogFooter>
                                <Button type="submit" disabled={isSubmitting}>
                                    {isSubmitting ? 'Creating...' : 'Create Service'}
                                </Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service) => (
                        <Card key={service.id} className="relative group">
                            <CardContent className="p-6">
                                {service.imageUrl ? (
                                    <Image src={service.imageUrl} alt={service.title} width={80} height={80} className="w-20 h-20 object-cover rounded-lg mb-4" />
                                ) : (
                                    <div className="w-20 h-20 bg-muted rounded-lg flex items-center justify-center mb-4">
                                        <Briefcase className="w-10 h-10 text-muted-foreground" />
                                    </div>
                                )}
                                <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                                <p className="text-muted-foreground text-sm">{service.description}</p>
                            </CardContent>
                            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <Button variant="destructive" size="icon" onClick={() => handleRemoveService(service.id)}>
                                    <Trash2 className="h-4 w-4" />
                                    <span className="sr-only">Remove</span>
                                </Button>
                            </div>
                        </Card>
                    ))}
                     {services.length === 0 && (
                        <p className="text-muted-foreground col-span-full text-center">No services created yet. Click "Add Service" to get started.</p>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
