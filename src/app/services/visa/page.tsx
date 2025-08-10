"use client";

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const VisaPage = () => {
  const serviceTitle = "Visa";
  const serviceDescription = "✔️ Family visa \n✔️ Baby visa\n✔️ New born visa";
  const pageTitle = "Visa";
  const pageDescription = "Dubai visa by al Raha new born baby visa and family visa";
  const imageUrl = "";

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
      <header className="bg-white dark:bg-gray-800 py-4 shadow-md">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <ArrowLeft className="h-5 w-5" />
            Back to Home
          </Link>
          <div>
            <p className="text-lg font-semibold text-gray-800 dark:text-gray-100">Al Raha</p>
          </div>
        </div>
      </header>

      <section className="container mx-auto py-12 px-4">
        <div className="grid gap-8 md:grid-cols-2 items-center">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">{pageTitle}</h1>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{pageDescription}</p>
          </div>
          <div>
            {imageUrl ? (
              <Image
                src={imageUrl}
                alt={pageTitle}
                width={500}
                height={300}
                className="rounded-lg shadow-md"
              />
            ) : (
              <Image
                src="https://placehold.co/500x300"
                alt="Placeholder Image"
                width={500}
                height={300}
                className="rounded-lg shadow-md"
              />
            )}
          </div>
        </div>
      </section>

      <Separator className="container mx-auto px-4 dark:bg-gray-700" />

      <section className="container mx-auto py-12 px-4">
        <h2 className="text-3xl font-semibold text-gray-900 dark:text-gray-100 mb-6">Key Features</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Family Visa Expertise</CardTitle>
              <CardDescription>Specialized assistance for family visa applications.</CardDescription>
            </CardHeader>
            <CardContent>
              We understand the intricacies of family visa processes. Let us guide you.
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Newborn Visa Assistance</CardTitle>
              <CardDescription>Quick and efficient processing of newborn visa applications.</CardDescription>
            </CardHeader>
            <CardContent>
              Ensure your newborn's legal status with our dedicated support.
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Comprehensive Support</CardTitle>
              <CardDescription>From document preparation to application submission.</CardDescription>
            </CardHeader>
            <CardContent>
              We handle every step of the visa application process for a hassle-free experience.
            </CardContent>
          </Card>
        </div>
      </section>

      <Separator className="container mx-auto px-4 dark:bg-gray-700" />

      <section className="container mx-auto py-12 px-4">
        <h2 className="text-3xl font-semibold text-gray-900 dark:text-gray-100 mb-6">Why Choose Al Raha for Your Visa Needs?</h2>
        <div className="space-y-4">
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            At Al Raha, we prioritize your peace of mind. Our experienced team ensures a smooth and efficient visa application process, minimizing delays and maximizing your chances of approval. We offer personalized support, tailored to your specific needs, and are committed to providing exceptional service.
          </p>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            We stay up-to-date with the latest visa regulations and requirements, ensuring that your application is always compliant. Trust Al Raha to handle your visa needs with professionalism and expertise.
          </p>
        </div>
      </section>

      <Separator className="container mx-auto px-4 dark:bg-gray-700" />

      <section className="container mx-auto py-12 px-4">
        <h2 className="text-3xl font-semibold text-gray-900 dark:text-gray-100 mb-6">Our Streamlined Process</h2>
        <div className="space-y-4">
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            <b>1. Consultation:</b> We begin with a thorough consultation to understand your visa requirements and assess your eligibility.
          </p>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            <b>2. Document Preparation:</b> Our team assists you in gathering and preparing all necessary documents, ensuring accuracy and completeness.
          </p>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            <b>3. Application Submission:</b> We handle the submission of your visa application to the appropriate authorities.
          </p>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            <b>4. Follow-up and Support:</b> We monitor the progress of your application and provide ongoing support until a decision is reached.
          </p>
        </div>
      </section>

      <section className="container mx-auto py-12 px-4 text-center">
        <Link href="/#contact">
          <Button variant="primary" size="lg">Contact Us</Button>
        </Link>
      </section>
    </div>
  );
};

export default VisaPage;
