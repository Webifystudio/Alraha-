import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

export default function VisaPage() {
  return (
    <div className="flex flex-col min-h-dvh bg-gray-50 dark:bg-gray-950 text-gray-800 dark:text-gray-200">
      <header className="fixed w-full z-10 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Button variant="ghost" asChild className="hover:bg-transparent dark:hover:bg-transparent">
              <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Link>
            </Button>
            <ThemeToggle />
          </div>
        </div>
      </header>
      <main className="flex-1 pt-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-primary mb-8">Visa Services</h1>
          <div className="space-y-6 text-lg text-gray-600 dark:text-gray-400">
            <p>At Al Raha, we provide a comprehensive range of visa services to meet your needs. Our experienced team ensures a smooth and hassle-free process from start to finish.</p>
            
            <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-md">
                <h2 className="text-2xl font-semibold mb-4 text-primary">Family Visa</h2>
                <p>Reunite with your loved ones in the UAE. We assist with all the necessary documentation and application processes for sponsoring your family members, ensuring all legal requirements are met efficiently.</p>
            </div>

            <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-md">
                <h2 className="text-2xl font-semibold mb-4 text-primary">Newborn Baby Visa</h2>
                <p>Congratulations on your new arrival! We help you navigate the process of obtaining a visa for your newborn, handling all the paperwork so you can focus on your family.</p>
            </div>

            <p>For more information or to start your application, please contact us. Our team is ready to assist you.</p>
            
            <Button size="lg" asChild className="mt-8">
                <Link href="/#contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
