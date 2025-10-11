
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Check, Library, Globe, Printer, Paintbrush } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const ServiceItem = ({ icon, text }: { icon: React.ReactNode; text: string }) => (
  <li className="flex items-start gap-3">
    <div className="flex-shrink-0">{icon}</div>
    <span>{text}</span>
  </li>
);

export default function FamilyVisaPage() {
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
        <section className="py-16 sm:py-24 container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="text-2xl text-primary">Family Visa Services</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4 text-muted-foreground">
                  <ServiceItem icon={<Check className="h-5 w-5 text-green-500" />} text="Assistance for wife, children, parents, and other family members sponsorships." />
                  <ServiceItem icon={<Check className="h-5 w-5 text-green-500" />} text="Complete document processing and visa application support." />
                  <ServiceItem icon={<Check className="h-5 w-5 text-green-500" />} text="Guidance for all types of family visa renewals, adjustments, and approvals." />
                </ul>
              </CardContent>
            </Card>

            <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="text-2xl text-primary flex items-center gap-2"><Library />Certificate Attestation Services</CardTitle>
              </CardHeader>
              <CardContent>
                 <p className="text-muted-foreground mb-4">
                    We handle attestation for educational and non-educational certificates from India, Sri Lanka, the Philippines, the UK, and other countries, including:
                 </p>
                <ul className="space-y-4 text-muted-foreground">
                  <ServiceItem icon={<Check className="h-5 w-5 text-green-500" />} text="MOFA Attestation (Ministry of Foreign Affairs)" />
                  <ServiceItem icon={<Check className="h-5 w-5 text-green-500" />} text="Embassy Attestation" />
                  <ServiceItem icon={<Check className="h-5 w-5 text-green-500" />} text="KHDA Attestation (for teachers and school-related documents)" />
                   <ServiceItem icon={<Check className="h-5 w-5 text-green-500" />} text="Educational & Personal Document Attestation" />
                </ul>
              </CardContent>
            </Card>

            <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="text-2xl text-primary flex items-center gap-2"><Globe />Translation Services</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4 text-muted-foreground">
                  <ServiceItem icon={<Check className="h-5 w-5 text-green-500" />} text="Legal and Certified Translations for all types of documents." />
                  <ServiceItem icon={<Check className="h-5 w-5 text-green-500" />} text="Notary Translations" />
                  <ServiceItem icon={<Check className="h-5 w-5 text-green-500" />} text="Translation in multiple languages including German, French, Malayalam, Hindi, Urdu, and Sinhala." />
                  <ServiceItem icon={<Check className="h-5 w-5 text-green-500" />} text="Support for power of attorney documents used both inside and outside the UAE." />
                  <ServiceItem icon={<Check className="h-5 w-5 text-green-500" />} text="Notary and Dubai Court Services for legalization and authentication." />
                </ul>
              </CardContent>
            </Card>

            <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="text-2xl text-primary flex items-center gap-2"><Printer />Printing & Design Services</CardTitle>
              </CardHeader>
              <CardContent>
                 <ul className="space-y-4 text-muted-foreground">
                  <ServiceItem icon={<Check className="h-5 w-5 text-green-500" />} text="High-quality printing in small or bulk quantities." />
                  <ServiceItem icon={<Check className="h-5 w-5 text-green-500" />} text="Cloth printing, visiting cards, bill books, letterheads, timesheets, vouchers, and more." />
                  <ServiceItem icon={<Paintbrush className="h-5 w-5 text-green-500" />} text="Professional graphic design for marketing materials." />
                  <ServiceItem icon={<Check className="h-5 w-5 text-green-500" />} text="Web design & development services." />
                  <ServiceItem icon={<Check className="h-5 w-5 text-green-500" />} text="Social media marketing solutions to grow your online presence." />
                </ul>
              </CardContent>
            </Card>

          </div>
            <div className="text-center mt-16">
                <Button size="lg" asChild>
                    <Link href="/#contact">Contact Us for a Consultation</Link>
                </Button>
            </div>
        </section>
      </main>
    </div>
  );
}
