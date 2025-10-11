
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { ArrowLeft, Check, Library, Globe, Printer, Paintbrush, Users, FileText, Languages, Monitor, ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { FamilyVisaApplyForm } from '@/components/family-visa-apply-form';

const ServiceItem = ({ icon, text }: { icon: React.ReactNode; text: string }) => (
  <li className="flex items-start gap-3">
    <div className="flex-shrink-0 mt-1">{icon}</div>
    <span>{text}</span>
  </li>
);

export default function FamilyVisaPage() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <div className="bg-background text-foreground min-h-screen">
      <header className="bg-background/80 backdrop-blur-sm sticky top-0 z-40 border-b">
        <div className="container mx-auto px-4 flex items-center justify-between h-16">
          <Button variant="ghost" asChild>
            <Link href="/" className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
          </Button>
          <span className="font-bold text-lg text-primary">Al Raha</span>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative h-[40vh] md:h-[50vh] flex items-center justify-center text-center px-4">
          <Image
            src="https://i.ibb.co/5XqHNmGs/al-family.jpg"
            alt="Family celebrating in Dubai"
            layout="fill"
            objectFit="cover"
            className="absolute inset-0 z-0 opacity-30"
            data-ai-hint="happy family dubai"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent z-10"></div>
          <div className="relative z-20 space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter">
              Family Visa & Document Services
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              We offer complete document clearing and family visa services in Dubai and across the UAE.
            </p>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-16 sm:py-24 bg-muted/50">
          <div className="container mx-auto px-4 space-y-16">

            {/* Family Visa Services */}
            <div className="space-y-6">
                <div className="flex items-center gap-4">
                    <div className="bg-primary/10 p-3 rounded-full"><Users className="h-6 w-6 text-primary" /></div>
                    <h2 className="text-3xl font-bold">Family Visa Services</h2>
                </div>
                <div className="grid md:grid-cols-3 gap-6">
                     <Card>
                        <CardContent className="pt-6">
                            <p className="text-muted-foreground">Assistance for wife, children, parents, and other family members sponsorships.</p>
                        </CardContent>
                    </Card>
                     <Card>
                        <CardContent className="pt-6">
                            <p className="text-muted-foreground">Complete document processing and visa application support.</p>
                        </CardContent>
                    </Card>
                     <Card>
                        <CardContent className="pt-6">
                            <p className="text-muted-foreground">Guidance for all types of family visa renewals, adjustments, and approvals.</p>
                        </CardContent>
                    </Card>
                </div>
            </div>
            
            {/* Certificate Attestation */}
            <div className="space-y-6">
                <div className="flex items-center gap-4">
                    <div className="bg-primary/10 p-3 rounded-full"><FileText className="h-6 w-6 text-primary" /></div>
                    <h2 className="text-3xl font-bold">Certificate Attestation Services</h2>
                </div>
                <p className="text-muted-foreground max-w-3xl">
                    We handle attestation for educational and non-educational certificates from India, Sri Lanka, the Philippines, the UK, and other countries, including:
                 </p>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                     <Card>
                        <CardHeader><CardTitle className="text-lg">MOFA Attestation</CardTitle></CardHeader>
                        <CardContent><p className="text-sm text-muted-foreground">Ministry of Foreign Affairs</p></CardContent>
                    </Card>
                     <Card>
                        <CardHeader><CardTitle className="text-lg">Embassy Attestation</CardTitle></CardHeader>
                        <CardContent><p className="text-sm text-muted-foreground">For international use.</p></CardContent>
                    </Card>
                     <Card>
                        <CardHeader><CardTitle className="text-lg">KHDA Attestation</CardTitle></CardHeader>
                         <CardContent><p className="text-sm text-muted-foreground">For educational professionals.</p></CardContent>
                    </Card>
                     <Card>
                        <CardHeader><CardTitle className="text-lg">Document Attestation</CardTitle></CardHeader>
                        <CardContent><p className="text-sm text-muted-foreground">Educational & Personal.</p></CardContent>
                    </Card>
                </div>
            </div>

            {/* Translation Services */}
            <div className="space-y-6">
                <div className="flex items-center gap-4">
                    <div className="bg-primary/10 p-3 rounded-full"><Languages className="h-6 w-6 text-primary" /></div>
                    <h2 className="text-3xl font-bold">Translation Services</h2>
                </div>
                <div className="grid md:grid-cols-1 gap-6">
                    <Card>
                        <CardContent className="pt-6">
                            <ul className="space-y-4 text-muted-foreground">
                                <ServiceItem icon={<Check className="h-5 w-5 text-green-500" />} text="Legal and Certified Translations for all types of documents." />
                                <ServiceItem icon={<Check className="h-5 w-5 text-green-500" />} text="Notary Translations" />
                                <ServiceItem icon={<Check className="h-5 w-5 text-green-500" />} text="Translation in multiple languages including German, French, Malayalam, Hindi, Urdu, and Sinhala." />
                                <ServiceItem icon={<Check className="h-5 w-5 text-green-500" />} text="Support for power of attorney documents used both inside and outside the UAE." />
                                <ServiceItem icon={<Check className="h-5 w-5 text-green-500" />} text="Notary and Dubai Court Services for legalization and authentication." />
                            </ul>
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Printing & Design Services */}
            <div className="space-y-6">
                <div className="flex items-center gap-4">
                    <div className="bg-primary/10 p-3 rounded-full"><Printer className="h-6 w-6 text-primary" /></div>
                    <h2 className="text-3xl font-bold">Printing & Design Services</h2>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <Card>
                        <CardHeader><CardTitle className="text-lg flex items-center gap-2"><ShoppingBag/>Business Materials</CardTitle></CardHeader>
                        <CardContent><p className="text-sm text-muted-foreground">Visiting cards, bill books, letterheads, timesheets, and vouchers.</p></CardContent>
                    </Card>
                     <Card>
                        <CardHeader><CardTitle className="text-lg flex items-center gap-2"><Paintbrush/>Creative Design</CardTitle></CardHeader>
                        <CardContent><p className="text-sm text-muted-foreground">High-quality printing, cloth printing, and professional graphic design.</p></CardContent>
                    </Card>
                     <Card>
                        <CardHeader><CardTitle className="text-lg flex items-center gap-2"><Monitor/>Digital Presence</CardTitle></CardHeader>
                        <CardContent><p className="text-sm text-muted-foreground">Web design, development, and social media marketing solutions.</p></CardContent>
                    </Card>
                </div>
            </div>

            <div className="text-center pt-8">
                <h3 className="text-2xl font-bold mb-4">Ready to Get Started?</h3>
                <p className="text-muted-foreground mb-6 max-w-xl mx-auto">Let us handle the complexities of document clearing and visa services so you can focus on what matters most.</p>
                <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
                    <DialogTrigger asChild>
                        <Button size="lg">Apply Now</Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                            <DialogTitle>Family Visa Application</DialogTitle>
                        </DialogHeader>
                        <FamilyVisaApplyForm setOpen={setIsFormOpen} />
                    </DialogContent>
                </Dialog>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
