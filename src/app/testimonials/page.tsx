
'use client';

import { useState, useEffect } from 'react';
import { db } from '@/lib/firebase';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft, Star, User } from 'lucide-react';
import { ThemeToggle } from '@/components/theme-toggle';
import { useAuth } from '@/hooks/use-auth';
import { TestimonialForm } from '@/components/testimonial-form';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface Testimonial {
  id: string;
  username: string;
  rating: number;
  review: string;
  createdAt: any;
  userImage?: string;
}

const StarRating = ({ rating }: { rating: number }) => (
  <div className="flex text-yellow-400">
    {[...Array(5)].map((_, i) => (
      <Star key={i} className={`h-5 w-5 ${i < rating ? 'fill-current' : ''}`} />
    ))}
  </div>
);

export default function TestimonialsPage() {
  const { user, loading } = useAuth();
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const testimonialsCollection = collection(db, 'testimonials');
    const q = query(testimonialsCollection, orderBy('createdAt', 'desc'));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const testimonialsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      } as Testimonial));
      setTestimonials(testimonialsData);
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="flex flex-col min-h-dvh bg-gray-50 dark:bg-gray-950 text-gray-800 dark:text-gray-200">
      <header className="sticky top-0 w-full z-10 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Button variant="ghost" asChild>
              <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Link>
            </Button>
            <ThemeToggle />
          </div>
        </div>
      </header>
      <main className="flex-1 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-primary mb-8 text-center">Client Testimonials</h1>
          
          {loading ? (
             <div className="text-center"><p>Loading form...</p></div>
          ) : user ? (
            <Card className="mb-12">
              <CardHeader>
                <CardTitle>Leave a Review</CardTitle>
              </CardHeader>
              <CardContent>
                <TestimonialForm />
              </CardContent>
            </Card>
          ) : (
            <div className="text-center mb-12 p-4 border rounded-md bg-muted">
                <p className="text-muted-foreground">
                Please{' '}
                <Link href="/login" className="underline font-semibold text-primary">
                    login
                </Link>{' '}
                or{' '}
                <Link href="/register" className="underline font-semibold text-primary">
                    register
                </Link>{' '}
                to leave a review.
                </p>
            </div>
          )}

          <div className="space-y-8">
            {isLoading ? (
                 <div className="text-center"><p>Loading testimonials...</p></div>
            ): testimonials.length > 0 ? (
              testimonials.map((testimonial) => (
                <Card key={testimonial.id} className="bg-white dark:bg-gray-900 shadow-lg">
                    <CardContent className="p-6">
                        <div className="flex items-start space-x-4">
                            <Avatar>
                                <AvatarImage src={testimonial.userImage} alt={testimonial.username} />
                                <AvatarFallback><User /></AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                                <div className="flex items-center justify-between">
                                    <h3 className="font-semibold text-lg">{testimonial.username || 'Anonymous'}</h3>
                                    <StarRating rating={testimonial.rating} />
                                </div>
                                <p className="text-gray-600 dark:text-gray-400 mt-2">{testimonial.review}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
              ))
            ) : (
              <p className="text-center text-gray-600 dark:text-gray-400">No testimonials yet. Be the first to leave a review!</p>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
