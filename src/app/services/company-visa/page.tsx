
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ArrowLeft, CheckCircle, Building, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { ApplicationChatBot } from '@/components/application-chat-bot';

export default function CompanyVisaPage() {
  const [isChatOpen, setIsChatOpen] = useState(false);

  const requiredDocs = [
    "Company trade license",
    "Partner's or investor's passport copy",
    "Partner's or investor's photo",
    "Immigration establishment card"
  ];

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
        <section className="relative h-[50vh] flex items-center justify-center text-center px-4">
          <Image
            src="https://i.ibb.co/5XqHNmGs/al-family.jpg"
            alt="Dubai business district"
            layout="fill"
            objectFit="cover"
            className="absolute inset-0 z-0 opacity-40"
            data-ai-hint="dubai business skyline"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent z-10"></div>
          <div className="relative z-20 space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter">
              Company & Investor Visas
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Establish your business presence in the UAE with our expert company and investor visa services.
            </p>
             <Button size="lg" onClick={() => setIsChatOpen(true)}>
                Start Your Business Visa
            </Button>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 sm:py-24 container mx-auto px-4">
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold">Your Gateway to Business in the UAE</h2>
                <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">We provide comprehensive support for business setups and employee visas.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 text-center">
                <div className="flex flex-col items-center space-y-3">
                    <div className="bg-primary/10 p-4 rounded-full">
                        <CheckCircle className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold">End-to-End Service</h3>
                    <p className="text-muted-foreground">From trade licenses to visa stamping, we handle the entire process for you.</p>
                </div>
                 <div className="flex flex-col items-center space-y-3">
                    <div className="bg-primary/10 p-4 rounded-full">
                        <Building className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold">Employee Visa Quotas</h3>
                    <p className="text-muted-foreground">We assist in securing visa quotas and processing applications for your entire team.</p>
                </div>
                 <div className="flex flex-col items-center space-y-3">
                    <div className="bg-primary/10 p-4 rounded-full">
                        <ShieldCheck className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold">Compliant & Reliable</h3>
                    <p className="text-muted-foreground">Stay compliant with all labor and immigration laws with our professional guidance.</p>
                </div>
            </div>
        </section>

      </main>

      <Dialog open={isChatOpen} onOpenChange={setIsChatOpen}>
        <DialogContent className="p-0 border-0 max-w-lg h-[80vh] flex flex-col">
            <DialogHeader className="p-4 border-b">
                 <DialogTitle>Company Visa Application</DialogTitle>
            </DialogHeader>
            <ApplicationChatBot 
              visaType="Company Visa"
              showRelationOptions={false}
              requiredDocuments={requiredDocs}
             />
        </DialogContent>
      </Dialog>
    </div>
  );
}

    