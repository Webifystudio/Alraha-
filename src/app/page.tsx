import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { MountainIcon } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh bg-gray-50 dark:bg-gray-950 text-gray-800 dark:text-gray-200">
      <header className="fixed w-full z-10 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="#" className="flex items-center justify-center" prefetch={false}>
              <MountainIcon className="h-6 w-6" />
              <span className="sr-only">Al Raha</span>
            </Link>
            <nav className="ml-auto flex gap-4 sm:gap-6">
              <ThemeToggle />
            </nav>
          </div>
        </div>
      </header>
      <main className="flex-1 flex flex-col items-center justify-center p-4 pt-24">
        <section className="w-full max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6 text-center md:text-left">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">
                Digital And in Person <span className="text-primary">Documents Clearing</span>
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                We create stunning digital and in-person experiences that drive results. Our team of experts delivers innovative solutions tailored to your Documents Clearing.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Button size="lg" asChild>
                  <Link href="#services">See Our Services</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="#contact">Contact Us</Link>
                </Button>
              </div>
            </div>
            <div className="flex justify-center">
              <Image 
                src="https://illustrations.popsy.co/amber/digital-nomad.svg" 
                alt="Digital Illustration" 
                width={500} 
                height={500}
                data-ai-hint="digital nomad illustration"
              />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}