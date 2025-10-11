
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { ArrowLeft, Check, Briefcase, Building, PenSquare, UserCheck, ShieldCheck, Banknote, Landmark, Receipt, DraftingCompass, GitBranch, Handshake } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { BusinessSetupApplyForm } from '@/components/business-setup-apply-form';

const StepItem = ({ icon, title, description }: { icon: React.ReactNode; title: string; description: string | React.ReactNode; }) => (
    <div className="flex items-start gap-4">
        <div className="flex-shrink-0 bg-primary/10 text-primary rounded-full w-12 h-12 flex items-center justify-center">
            {icon}
        </div>
        <div>
            <h3 className="text-lg font-semibold">{title}</h3>
            <div className="text-muted-foreground text-sm">{description}</div>
        </div>
    </div>
);

const BankListItem = ({ name }: { name: string }) => (
    <li className="flex items-center gap-2">
        <Check className="h-4 w-4 text-green-500" />
        <span>{name}</span>
    </li>
);

export default function BusinessSetupPage() {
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
            src="https://i.ibb.co/dwG1g6D0/images-41.jpg"
            alt="Dubai Skyline"
            layout="fill"
            objectFit="cover"
            className="absolute inset-0 z-0 opacity-30"
            data-ai-hint="dubai skyline business"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent z-10"></div>
          <div className="relative z-20 space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter">
              Business Setup Services
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
                We provide complete business setup services in Dubai and across the UAE, including Free Zones and the Dubai Economic Department (DED).
            </p>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-16 sm:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold">Our Process</h2>
                <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">A step-by-step guide to establishing your business in the UAE.</p>
            </div>
            <div className="max-w-4xl mx-auto grid md:grid-cols-1 gap-10">
                <StepItem 
                    icon={<PenSquare className="h-6 w-6" />}
                    title="Step 1: Licensing"
                    description="Assistance in obtaining a trade license from the Dubai Economic Department (DED) or any Free Zone. Support for both mainland and free zone company formation."
                />
                <StepItem 
                    icon={<Building className="h-6 w-6" />}
                    title="Step 2: Establishment Setup"
                    description="Complete support for setting up a new company or updating your existing business."
                />
                <StepItem 
                    icon={<GitBranch className="h-6 w-6" />}
                    title="Step 3: Company & Labour Updates"
                    description="Labour registration, company information updates, and other government-related modifications."
                />
                <StepItem 
                    icon={<UserCheck className="h-6 w-6" />}
                    title="Step 4: Partner Visa Services"
                    description="Assistance with partner or investor visa applications after license approval."
                />
                 <StepItem 
                    icon={<ShieldCheck className="h-6 w-6" />}
                    title="Step 5: WPS (Wage Protection System) Services"
                    description="Complete setup and clearance for WPS registration and compliance."
                />
                 <StepItem 
                    icon={<Receipt className="h-6 w-6" />}
                    title="Step 6: Corporate Tax Registration"
                    description="Registration and guidance for UAE corporate tax compliance."
                />
                <StepItem 
                    icon={<Receipt className="h-6 w-6" />}
                    title="Step 7: VAT Registration"
                    description="Assistance with VAT registration and related documentation."
                />
                <StepItem 
                    icon={<Banknote className="h-6 w-6" />}
                    title="Step 8: Bank Account Opening"
                    description={<>
                        <p>Assistance in opening corporate and business bank accounts with leading UAE banks, including:</p>
                        <ul className="mt-2 space-y-1 text-sm">
                           <BankListItem name="Emirates NBD" />
                           <BankListItem name="RAK Bank" />
                           <BankListItem name="ADCB (Abu Dhabi Commercial Bank)" />
                           <BankListItem name="FAB (First Abu Dhabi Bank)" />
                           <BankListItem name="ADIB (Abu Dhabi Islamic Bank)" />
                        </ul>
                        <p className="mt-2">End-to-end guidance for account setup and document submission.</p>
                    </>}
                />
                <StepItem 
                    icon={<DraftingCompass className="h-6 w-6" />}
                    title="Step 9: Printing & Branding Services"
                    description="Design and printing of invoices, vouchers, letterheads, flyers, visiting cards, brochures, and more."
                />
                 <StepItem 
                    icon={<Handshake className="h-6 w-6" />}
                    title="Step 10: Legal & Government Services"
                    description="Support for all legal documentation and processes. Coordination with Dubai Courts, Police Department, RTA, and Municipality for all required services and approvals."
                />
            </div>

            <div className="text-center pt-16">
                <h3 className="text-2xl font-bold mb-4">Ready to Launch Your Business?</h3>
                <p className="text-muted-foreground mb-6 max-w-xl mx-auto">Let our experts handle the complexities of setting up your company in the UAE.</p>
                <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
                    <DialogTrigger asChild>
                        <Button size="lg">Apply Now</Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                            <DialogTitle>Business Setup Application</DialogTitle>
                        </DialogHeader>
                        <BusinessSetupApplyForm setOpen={setIsFormOpen} />
                    </DialogContent>
                </Dialog>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

    