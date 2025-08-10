
"use client";

import { useState, useEffect } from 'react';
import { db } from '@/lib/firebase';
import { collection, getDocs, doc, setDoc, deleteDoc } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { PlusCircle, Trash2, FileText } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { generateServicePage, createServicePageFile, GenerateServicePageInput } from '@/actions/service-page-actions';
import Link from 'next/link';

interface Service {
    id: string;
    title: string;
    description: string;
}

interface ServicePage {
    id: string;
    serviceTitle: string;
    pageTitle: string;
    slug: string;
}

export default function ServicePagesPage() {
    const [services, setServices] = useState<Service[]>([]);
    const [servicePages, setServicePages] = useState<ServicePage[]>([]);
    const [selectedService, setSelectedService] = useState<Service | null>(null);
    const [pageTitle, setPageTitle] = useState('');
    const [pageDescription, setPageDescription] = useState('');
    const [imageUrl, setImageUrl] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const { toast } = useToast();

    const fetchServices = async () => {
        const servicesCollection = collection(db, 'services');
        const serviceSnapshot = await getDocs(servicesCollection);
        const serviceList = serviceSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Service));
        setServices(serviceList);
    };

    const fetchServicePages = async () => {
        const pagesCollection = collection(db, 'servicePages');
        const pageSnapshot = await getDocs(pagesCollection);
        const pageList = pageSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ServicePage));
        setServicePages(pageList);
    };

    useEffect(() => {
        fetchServices();
        fetchServicePages();
    }, []);
    
    const handleCreatePage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedService) {
            toast({ variant: 'destructive', title: 'Error', description: 'Please select a service.' });
            return;
        }
        setIsSubmitting(true);

        try {
            const pageSlug = pageTitle.toLowerCase().replace(/\s+/g, '-');
            const input: GenerateServicePageInput = {
                serviceTitle: selectedService.title,
                serviceDescription: selectedService.description,
                pageTitle: pageTitle,
                pageDescription: pageDescription,
                imageUrl: imageUrl,
                pageSlug: pageSlug,
            };

            const pageContent = await generateServicePage(input);

            await createServicePageFile({ slug: pageSlug, content: pageContent });
            
            // Save page metadata to Firestore
            await setDoc(doc(db, "servicePages", pageSlug), {
                serviceTitle: selectedService.title,
                pageTitle: pageTitle,
                slug: pageSlug,
            });

            toast({ title: 'Success', description: `Service page created at /services/${pageSlug}` });
            
            // Reset form
            setSelectedService(null);
            setPageTitle('');
            setPageDescription('');
            setImageUrl('');
            setIsDialogOpen(false);
            fetchServicePages();

        } catch (error: any) {
            toast({ variant: 'destructive', title: 'Error creating page', description: error.message });
        } finally {
            setIsSubmitting(false);
        }
    };
    
    const handleDeletePage = async (pageId: string) => {
        try {
            await deleteDoc(doc(db, 'servicePages', pageId));
            toast({ title: 'Success', description: 'Service page has been removed.' });
            // Note: This does not delete the file from the filesystem.
            fetchServicePages();
        } catch (error: any) {
             toast({ variant: 'destructive', title: 'Error removing page', description: error.message });
        }
    };

    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>Service Pages</CardTitle>
                    <CardDescription>Generate and manage dynamic pages for your services.</CardDescription>
                </div>
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogTrigger asChild>
                        <Button>
                            <PlusCircle className="mr-2" /> Create Page
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[500px]">
                        <DialogHeader>
                            <DialogTitle>Generate New Service Page</DialogTitle>
                        </DialogHeader>
                        <form onSubmit={handleCreatePage} className="space-y-4">
                            <Select onValueChange={(value) => setSelectedService(services.find(s => s.id === value) || null)}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select a service..." />
                                </SelectTrigger>
                                <SelectContent>
                                    {services.map(service => (
                                        <SelectItem key={service.id} value={service.id}>{service.title}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <Input
                                placeholder="Page Title (e.g., Professional Visa Assistance)"
                                value={pageTitle}
                                onChange={(e) => setPageTitle(e.target.value)}
                                required
                            />
                            <Textarea
                                placeholder="Brief description for the page"
                                value={pageDescription}
                                onChange={(e) => setPageDescription(e.target.value)}
                                required
                            />
                            <Input
                                placeholder="Optional: Image URL for the page hero"
                                value={imageUrl}
                                onChange={(e) => setImageUrl(e.target.value)}
                            />
                             <DialogFooter>
                                <Button type="submit" disabled={isSubmitting}>
                                    {isSubmitting ? 'Generating...' : 'Generate with AI'}
                                </Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>
            </CardHeader>
            <CardContent>
                <div className="border rounded-md">
                    {servicePages.length > 0 ? servicePages.map((page, index) => (
                        <div key={page.id} className={`flex items-center justify-between p-4 ${index > 0 ? 'border-t' : ''}`}>
                            <div>
                                <h3 className="font-semibold">{page.pageTitle}</h3>
                                <p className="text-sm text-muted-foreground">Linked to: {page.serviceTitle}</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <Button variant="outline" size="sm" asChild>
                                    <Link href={`/services/${page.slug}`} target="_blank">View</Link>
                                </Button>
                                <Button variant="destructive" size="icon" onClick={() => handleDeletePage(page.id)}>
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    )) : (
                         <p className="p-4 text-muted-foreground text-center">No service pages created yet.</p>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
