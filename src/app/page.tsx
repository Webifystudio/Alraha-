import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, MountainIcon } from "lucide-react";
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
              <span className="ml-2 text-lg font-bold">Al Raha</span>
            </Link>
            <nav className="hidden md:flex items-center space-x-1">
              <Button variant="ghost" asChild>
                <Link href="#">Home</Link>
              </Button>
              <Button variant="ghost" asChild>
                <Link href="#services">Services</Link>
              </Button>
              <Button variant="ghost" asChild>
                <Link href="#about">About</Link>
              </Button>
              <Button variant="ghost" asChild>
                <Link href="#contact">Contact Us</Link>
              </Button>
            </nav>
            <div className="flex items-center gap-2">
                <ThemeToggle />
                <Sheet>
                    <SheetTrigger asChild>
                        <Button variant="outline" size="icon" className="md:hidden">
                        <Menu className="h-6 w-6" />
                        <span className="sr-only">Open menu</span>
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="right">
                        <nav className="grid gap-6 text-lg font-medium mt-8">
                        <Link
                            href="#"
                            className="flex items-center gap-2 text-lg font-semibold"
                        >
                            <MountainIcon className="h-6 w-6" />
                            <span className="text-lg font-bold">Al Raha</span>
                        </Link>
                        <Link href="#" className="hover:text-primary">
                            Home
                        </Link>
                        <Link
                            href="#services"
                            className="text-muted-foreground hover:text-primary"
                        >
                            Services
                        </Link>
                        <Link
                            href="#about"
                            className="text-muted-foreground hover:text-primary"
                        >
                            About
                        </Link>
                        <Link
                            href="#contact"
                            className="text-muted-foreground hover:text-primary"
                        >
                            Contact Us
                        </Link>
                        </nav>
                    </SheetContent>
                </Sheet>
            </div>
          </div>
        </div>
      </header>
      <main className="flex-1">
        <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-50/80 to-purple-50/80 dark:from-blue-950/80 dark:to-purple-950/80">
          <div className="max-w-7xl mx-auto">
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
          </div>
        </section>
        <section className="py-16 bg-white dark:bg-gray-900/90">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                    <div className="p-6">
                        <div className="text-4xl font-bold text-primary mb-2">99%</div>
                        <div className="text-muted-foreground">Happy Clients</div>
                    </div>
                    <div className="p-6">
                        <div className="text-4xl font-bold text-primary mb-2">99%</div>
                        <div className="text-muted-foreground">Projects Completed</div>
                    </div>
                    <div className="p-6">
                        <div className="text-4xl font-bold text-primary mb-2">50+</div>
                        <div className="text-muted-foreground">Team Members</div>
                    </div>
                    <div className="p-6">
                        <div className="text-4xl font-bold text-primary mb-2">24/7</div>
                        <div className="text-muted-foreground">Support</div>
                    </div>
                </div>
            </div>
        </section>
      </main>
    </div>
  );
}