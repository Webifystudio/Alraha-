
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ArrowLeft, CheckCircle, Baby, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { ApplicationChatBot } from '@/components/application-chat-bot';

export default function NewbornVisaPage() {
  const [isChatOpen, setIsChatOpen] = useState(false);

  const requiredDocs = [
      "Sponsor's Passport & Visa copy",
      "Sponsor's Emirates ID copy",
      "Child's Passport copy",
      "Child's Photo (white background)",
      "Attested Birth Certificate",
      "Sponsor's Labour Contract / Salary Certificate"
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
            src="https://i.ibb.co/dwmg2MZQ/al-new-bon.jpg"
            alt="Newborn baby"
            layout="fill"
            objectFit="cover"
            className="absolute inset-0 z-0 opacity-40"
            data-ai-hint="newborn baby hands"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent z-10"></div>
          <div className="relative z-20 space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter">
              Newborn Visa Services
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Welcome your newest family member with our quick and reliable newborn visa services.
            </p>
             <Button size="lg" onClick={() => setIsChatOpen(true)}>
                Apply for Newborn Visa
            </Button>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 sm:py-24 container mx-auto px-4">
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold">A Smooth Start for Your Little One</h2>
                <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">We handle the complexities so you can cherish the moments.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 text-center">
                <div className="flex flex-col items-center space-y-3">
                    <div className="bg-primary/10 p-4 rounded-full">
                        <CheckCircle className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold">Fast Processing</h3>
                    <p className="text-muted-foreground">We prioritize newborn applications to ensure your baby's legal status is secured quickly.</p>
                </div>
                 <div className="flex flex-col items-center space-y-3">
                    <div className="bg-primary/10 p-4 rounded-full">
                        <Baby className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold">Expert Guidance</h3>
                    <p className="text-muted-foreground">Our team is specialized in newborn visa requirements, ensuring no detail is missed.</p>
                </div>
                 <div className="flex flex-col items-center space-y-3">
                    <div className="bg-primary/10 p-4 rounded-full">
                        <ShieldCheck className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold">Complete Peace of Mind</h3>
                    <p className="text-muted-foreground">We manage all paperwork and submissions, providing you a completely stress-free experience.</p>
                </div>
            </div>
        </section>

      </main>

      <Dialog open={isChatOpen} onOpenChange={setIsChatOpen}>
        <DialogContent className="p-0 border-0 max-w-lg h-[80vh] flex flex-col">
            <DialogHeader className="p-4 border-b">
                 <DialogTitle>Newborn Visa Application</DialogTitle>
            </DialogHeader>
            <ApplicationChatBot 
              visaType="Newborn Visa"
              showRelationOptions={false}
              requiredDocuments={requiredDocs}
             />
        </DialogContent>
      </Dialog>
    </div>
  );
}

    