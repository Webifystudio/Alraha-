
"use client";

import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, MountainIcon, Paperclip, Star } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { sendContactEmail } from "@/lib/mail";

const ServiceCard = ({ icon, title, description, href }: { icon: React.ReactNode, title: string, description: string, href?: string }) => (
    <div className="service-card bg-white dark:bg-gray-900 p-8 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 ease-in-out hover:-translate-y-2">
        <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/50 rounded-lg flex items-center justify-center mb-6 text-blue-600 dark:text-blue-400 text-2xl">
            {icon}
        </div>
        <h3 className="text-xl font-bold mb-3">{title}</h3>
        <p className="text-gray-600 dark:text-gray-400 mb-4">{description}</p>
        {href && (
            <Link href={href} className="text-blue-600 dark:text-blue-400 font-medium inline-flex items-center">
                Learn more
            </Link>
        )}
    </div>
);

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

export default function Home() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      await sendContactEmail(values);
      toast({
        title: "Success!",
        description: "Your message has been sent.",
        variant: "default",
      });
      form.reset();
    } catch (error) {
      console.error(error);
      toast({
        title: "Error",
        description: "There was an error sending your message. Please try again later.",
        variant: "destructive",
      });
    }
  }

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
        <section id="services" className="py-20 bg-gray-50 dark:bg-gray-950/90">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold">Our <span className="text-primary">Services</span></h2>
                <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">We offer comprehensive digital solutions to help your business grow.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <ServiceCard 
                    icon={<Paperclip />}
                    title="Visa"
                    description="We handle various visa services including family visas and baby visas."
                    href="/visa"
                />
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
        <section id="contact" className="py-20 bg-white dark:bg-gray-900/90">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold">Contact <span className="text-primary">Us</span></h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">Have a question or want to work together? Send us a message.</p>
            </div>
            <Card className="max-w-2xl mx-auto">
              <CardContent className="pt-6">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter your name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter your email" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Message</FormLabel>
                          <FormControl>
                            <Textarea placeholder="Enter your message" className="min-h-[120px]" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" size="lg" className="w-full" disabled={form.formState.isSubmitting}>
                      {form.formState.isSubmitting ? "Sending..." : "Send Message"}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
    </div>
  );
}
