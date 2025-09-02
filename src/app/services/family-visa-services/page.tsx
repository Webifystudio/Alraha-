
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ArrowLeft, CheckCircle, ShieldCheck, Users } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { ApplicationChatBot } from '@/components/application-chat-bot';

export default function FamilyVisaPage() {
  const [isChatOpen, setIsChatOpen] = useState(false);

  const documentsForWife = [
    "Sponsor's Passport & Visa copy",
    "Sponsor's Emirates ID copy",
    "Wife's Passport copy",
    "Wife's Photo (white background)",
    "Attested Marriage Certificate",
  ];
  const documentsForChild = [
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
            src="https://i.ibb.co/5XqHNmGs/al-family.jpg"
            alt="Family celebrating in Dubai"
            layout="fill"
            objectFit="cover"
            className="absolute inset-0 z-0 opacity-40"
            data-ai-hint="happy family dubai"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent z-10"></div>
          <div className="relative z-20 space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter">
              Family Visa Services
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Reunite with your loved ones in the UAE. We provide expert, hassle-free visa processing for your entire family.
            </p>
             <Button size="lg" onClick={() => setIsChatOpen(true)}>
                Apply for Visa Now
            </Button>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 sm:py-24 container mx-auto px-4">
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold">Why Choose Al Raha?</h2>
                <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">We simplify the complex visa process, so you can focus on what matters most.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 text-center">
                <div className="flex flex-col items-center space-y-3">
                    <div className="bg-primary/10 p-4 rounded-full">
                        <CheckCircle className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold">High Success Rate</h3>
                    <p className="text-muted-foreground">Our expertise ensures your application is accurate and complete, maximizing approval chances.</p>
                </div>
                 <div className="flex flex-col items-center space-y-3">
                    <div className="bg-primary/10 p-4 rounded-full">
                        <Users className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold">Comprehensive Support</h3>
                    <p className="text-muted-foreground">From newborns to spouses and parents, we handle all types of family visa applications.</p>
                </div>
                 <div className="flex flex-col items-center space-y-3">
                    <div className="bg-primary/10 p-4 rounded-full">
                        <ShieldCheck className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold">Stress-Free Process</h3>
                    <p className="text-muted-foreground">We manage all the paperwork and government interactions, saving you time and effort.</p>
                </div>
            </div>
        </section>
        
        {/* Process Section */}
        <section className="py-16 sm:py-24 bg-muted/50">
             <div className="container mx-auto px-4">
                 <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold">Our Simple 3-Step Process</h2>
                 </div>
                 <div className="grid md:grid-cols-3 gap-8">
                     <div className="p-6 bg-background rounded-lg shadow-md">
                        <h3 className="font-bold text-primary text-4xl mb-4">1</h3>
                        <h4 className="font-semibold text-xl mb-2">Guided Application</h4>
                        <p className="text-muted-foreground">Start your application with our guided chat bot. It's quick, easy, and available 24/7.</p>
                     </div>
                      <div className="p-6 bg-background rounded-lg shadow-md">
                        <h3 className="font-bold text-primary text-4xl mb-4">2</h3>
                        <h4 className="font-semibold text-xl mb-2">Document Submission</h4>
                        <p className="text-muted-foreground">Our team will contact you with a clear list of required documents. Submit them securely online.</p>
                     </div>
                      <div className="p-6 bg-background rounded-lg shadow-md">
                        <h3 className="font-bold text-primary text-4xl mb-4">3</h3>
                        <h4 className="font-semibold text-xl mb-2">Visa in Hand</h4>
                        <p className="text-muted-foreground">We handle the rest. You'll be notified as soon as your family's visa is ready for collection.</p>
                     </div>
                 </div>
             </div>
        </section>

      </main>

      {/* AI Chat Dialog */}
      <Dialog open={isChatOpen} onOpenChange={setIsChatOpen}>
        <DialogContent className="p-0 border-0 max-w-lg h-[80vh] flex flex-col">
            <DialogHeader className="p-4 border-b">
                 <DialogTitle>Family Visa Application</DialogTitle>
            </DialogHeader>
            <ApplicationChatBot 
              visaType="Family Visa"
              relationOptions={[
                { value: 'Wife', label: 'Wife', documents: documentsForWife },
                { value: 'Child', label: 'Child', documents: documentsForChild },
              ]}
             />
        </DialogContent>
      </Dialog>
    </div>
  );
}

    