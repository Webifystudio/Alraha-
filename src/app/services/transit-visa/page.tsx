
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ArrowLeft, CheckCircle, Plane, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { ApplicationChatBot } from '@/components/application-chat-bot';

export default function TransitVisaPage() {
  const [isChatOpen, setIsChatOpen] = useState(false);

  const requiredDocs = [
    "Applicant's Passport copy",
    "Applicant's Photo (white background)",
    "Onward flight ticket",
    "Visa for the final destination country (if applicable)"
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
            src="https://i.ibb.co/4RfKz5mz/do-i-need-a-visa-to-transit-in-dubai-or-abudhabi-1595239318.jpg"
            alt="Airport transit"
            layout="fill"
            objectFit="cover"
            className="absolute inset-0 z-0 opacity-40"
            data-ai-hint="airport transit hall"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent z-10"></div>
          <div className="relative z-20 space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter">
              UAE Transit Visa
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Seamless and swift transit visa processing for your stopover in the UAE.
            </p>
             <Button size="lg" onClick={() => setIsChatOpen(true)}>
                Apply for Transit Visa
            </Button>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 sm:py-24 container mx-auto px-4">
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold">Travel with Confidence</h2>
                <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">Our efficient process ensures your transit is smooth and worry-free.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 text-center">
                <div className="flex flex-col items-center space-y-3">
                    <div className="bg-primary/10 p-4 rounded-full">
                        <CheckCircle className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold">Quick Turnaround</h3>
                    <p className="text-muted-foreground">Fast-track processing for transit visas to match your travel schedule.</p>
                </div>
                 <div className="flex flex-col items-center space-y-3">
                    <div className="bg-primary/10 p-4 rounded-full">
                        <Plane className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold">For All Airlines</h3>
                    <p className="text-muted-foreground">We handle transit visa applications for passengers of all airlines flying through the UAE.</p>
                </div>
                 <div className="flex flex-col items-center space-y-3">
                    <div className="bg-primary/10 p-4 rounded-full">
                        <ShieldCheck className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold">Reliable Service</h3>
                    <p className="text-muted-foreground">Our expertise ensures your application is handled correctly, avoiding any travel disruptions.</p>
                </div>
            </div>
        </section>

      </main>

      <Dialog open={isChatOpen} onOpenChange={setIsChatOpen}>
        <DialogContent className="p-0 border-0 max-w-lg h-[80vh] flex flex-col">
            <DialogHeader className="p-4 border-b">
                 <DialogTitle>Transit Visa Application</DialogTitle>
            </DialogHeader>
            <ApplicationChatBot 
              visaType="Transit Visa"
              showRelationOptions={false}
              requiredDocuments={requiredDocs}
             />
        </DialogContent>
      </Dialog>
    </div>
  );
}

    