
"use client";

import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, MountainIcon, Paperclip, Star, Send, Briefcase } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import { ContactForm } from "@/components/contact-form";
import { useState, useEffect } from 'react';
import { db } from '@/lib/firebase';
import { collection, getDocs } from 'firebase/firestore';

interface Service {
    id: string;
    title: string;
    description: string;
    imageUrl?: string;
}

const ServiceCard = ({ id, icon, title, description, imageUrl }: { id: string, icon: React.ReactNode, title: string, description: string, imageUrl?: string }) => {
    const slug = title.toLowerCase().replace(/\s+/g, '-');
    const href = `/services/${slug}`;

    return (
     <Link href={href} className="block group">
        <div className="service-card bg-white dark:bg-gray-900 p-8 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 ease-in-out hover:-translate-y-2 h-full">
            {imageUrl ? (
                <div className="relative w-16 h-16 mb-6 rounded-lg overflow-hidden">
                    <Image src={imageUrl} alt={title} layout="fill" objectFit="cover" />
                </div>
            ) : (
                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/50 rounded-lg flex items-center justify-center mb-6 text-blue-600 dark:text-blue-400 text-2xl">
                    {icon}
                </div>
            )}
            <h3 className="text-xl font-bold mb-3">{title}</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">{description}</p>
             <span className="text-blue-600 dark:text-blue-400 font-medium inline-flex items-center">
                Learn more
            </span>
        </div>
      </Link>
    );
};


const Footer = () => (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="space-y-4 md:col-span-1 lg:col-span-1">
                    <h3 className="text-xl font-bold">AL RAHA Documents Clearing</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                        Transforming ideas into digital reality through innovative solutions and cutting-edge technology.
                    </p>
                </div>
                <div className="space-y-4">
                    <h4 className="font-semibold text-lg">Services</h4>
                    <ul className="space-y-2 text-sm">
                        <li><Link href="#" className="text-gray-600 dark:text-gray-400 hover:text-primary">Documents Clearing</Link></li>
                        <li><Link href="#" className="text-gray-600 dark:text-gray-400 hover:text-primary">Professional Pro Services</Link></li>
                        <li><Link href="#" className="text-gray-600 dark:text-gray-400 hover:text-primary">Web Development</Link></li>
                        <li><Link href="#" className="text-gray-600 dark:text-gray-400 hover:text-primary">Certificate Attestation</Link></li>
                        <li><Link href="#" className="text-gray-600 dark:text-gray-400 hover:text-primary">Pro Services</Link></li>
                        <li><Link href="#" className="text-gray-600 dark:text-gray-400 hover:text-primary">Our Services</Link></li>
                    </ul>
                </div>
                <div className="space-y-4">
                    <h4 className="font-semibold text-lg">Company</h4>
                    <ul className="space-y-2 text-sm">
                        <li><Link href="#" className="text-gray-600 dark:text-gray-400 hover:text-primary">About Us</Link></li>
                        <li><Link href="#" className="text-gray-600 dark:text-gray-400 hover:text-primary">Our Team</Link></li>
                        <li><Link href="#" className="text-gray-600 dark:text-gray-400 hover:text-primary">Careers</Link></li>
                        <li><Link href="#" className="text-gray-600 dark:text-gray-400 hover:text-primary">Blog</Link></li>
                        <li><Link href="#" className="text-gray-600 dark:text-gray-400 hover:text-primary">Contact</Link></li>
                    </ul>
                </div>
                <div className="space-y-4">
                    <h4 className="font-semibold text-lg">Newsletter</h4>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">Subscribe to our newsletter for the latest updates and insights.</p>
                    <div className="flex gap-2">
                        <Input type="email" placeholder="Enter your email" className="flex-1" />
                        <Button type="submit" size="icon">
                            <Send className="h-4 w-4" />
                            <span className="sr-only">Subscribe</span>
                        </Button>
                    </div>
                </div>
            </div>
            <div className="mt-8 border-t border-gray-200 dark:border-gray-800 pt-8 text-center text-sm text-gray-500 dark:text-gray-400">
                <p>&copy; {new Date().getFullYear()} Al Raha. All rights reserved.</p>
            </div>
        </div>
    </footer>
);

export default function Home() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
        try {
            const servicesCollection = collection(db, 'services');
            const serviceSnapshot = await getDocs(servicesCollection);
            const serviceList = serviceSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Service));
            
            const servicePagesCollection = collection(db, 'servicePages');
            const servicePagesSnapshot = await getDocs(servicePagesCollection);
            const servicePageSlugs = servicePagesSnapshot.docs.map(doc => doc.data().slug);
            
            // This is a simplified mapping. A more robust solution might match by service ID.
            const servicesWithLinks = serviceList.filter(service => 
                servicePageSlugs.includes(service.title.toLowerCase().replace(/\s+/g, '-'))
            );

            setServices(serviceList);
        } catch (error) {
            console.error("Error fetching services: ", error);
        } finally {
            setLoading(false);
        }
    };
    fetchServices();
  }, []);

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
                <Link href="#testimonials">Testimonials</Link>
              </Button>
              <Button variant="ghost" asChild>
                <Link href="#contact">Contact</Link>
              </Button>
              <Button variant="ghost" asChild>
                <Link href="/login">Login</Link>
              </Button>
              <Button variant="ghost" asChild>
                <Link href="/register">Register</Link>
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
                            href="#testimonials"
                            className="text-muted-foreground hover:text-primary"
                        >
                            Testimonials
                        </Link>
                         <Link
                            href="#contact"
                            className="text-muted-foreground hover:text-primary"
                        >
                            Contact
                        </Link>
                        <Link
                            href="/login"
                            className="text-muted-foreground hover:text-primary"
                        >
                            Login
                        </Link>
                        <Link
                            href="/register"
                            className="text-muted-foreground hover:text-primary"
                        >
                            Register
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
                    <Link href="#testimonials">View Testimonials</Link>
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
        <section id="services" className="py-20 bg-gray-50 dark:bg-gray-950/90">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold">Our <span className="text-primary">Services</span></h2>
                <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">We offer comprehensive digital solutions to help your business grow.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {loading ? (
                    <p>Loading services...</p>
                ) : services.length > 0 ? (
                    services.map((service) => (
                        <ServiceCard
                            key={service.id}
                            id={service.id}
                            icon={<Briefcase />}
                            title={service.title}
                            description={service.description}
                            imageUrl={service.imageUrl}
                        />
                    ))
                ) : (
                     <div className="text-center col-span-full">
                        <p className="text-gray-600 dark:text-gray-400">No services available at the moment. Please check back later.</p>
                    </div>
                )}
            </div>
          </div>
        </section>
        <section id="testimonials" className="py-20 bg-gray-50 dark:bg-gray-950/90">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold">What Our Clients Say</h2>
              <div className="flex justify-center items-center my-8">
                <div className="flex text-yellow-400">
                  <Star className="h-8 w-8 fill-current" />
                  <Star className="h-8 w-8 fill-current" />
                  <Star className="h-8 w-8 fill-current" />
                  <Star className="h-8 w-8 fill-current" />
                  <Star className="h-8 w-8 fill-current" />
                </div>
                <p className="ml-4 text-2xl font-bold">5.0</p>
              </div>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
                Based on 50+ reviews
              </p>
              <Button asChild className="bg-primary text-primary-foreground px-8 py-4 rounded-lg text-lg pointer-events-auto">
                <Link href="/testimonials">View what our client says</Link>
              </Button>
            </div>
          </div>
        </section>
        <section id="contact" className="py-20 bg-white dark:bg-gray-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold">Get In <span className="text-primary">Touch</span></h2>
                <p className="text-lg text-gray-600 dark:text-gray-400">
                  We'd love to hear from you. Fill out the form and we'll get back to you as soon as possible.
                </p>
                <div className="space-y-4">
                  <p className="flex items-center gap-3 text-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-primary"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                    <span>+1 (555) 123-4567</span>
                  </p>
                  <p className="flex items-center gap-3 text-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-primary"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>
                    <span>hello@alraha.com</span>
                  </p>
                   <p className="flex items-center gap-3 text-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-primary"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                    <span>123 Business Bay, Dubai, UAE</span>
                  </p>
                </div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-950 p-8 rounded-xl shadow-md">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
