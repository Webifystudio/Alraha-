
'use client';

import { useState, useEffect } from 'react';
import { db } from '@/lib/firebase';
import { collection, query, orderBy, onSnapshot, doc, deleteDoc } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Trash2, Star, User } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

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
      <Star key={i} className={`h-4 w-4 ${i < rating ? 'fill-current' : ''}`} />
    ))}
  </div>
);

export default function TestimonialsAdminPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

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

  const handleDelete = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'testimonials', id));
      toast({ title: 'Success', description: 'Testimonial deleted successfully.' });
    } catch (error: any) {
      toast({ variant: 'destructive', title: 'Error', description: 'Failed to delete testimonial.' });
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Manage Testimonials</CardTitle>
        <CardDescription>View and delete client testimonials.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="border rounded-md">
          {isLoading ? (
            <p className="p-4 text-center text-muted-foreground">Loading testimonials...</p>
          ) : testimonials.length > 0 ? (
            testimonials.map((testimonial, index) => (
              <div key={testimonial.id} className={`flex items-start justify-between p-4 gap-4 ${index > 0 ? 'border-t' : ''}`}>
                <div className="flex items-start gap-4">
                    <Avatar>
                        <AvatarImage src={testimonial.userImage} alt={testimonial.username} />
                        <AvatarFallback><User /></AvatarFallback>
                    </Avatar>
                    <div>
                        <div className="flex items-center gap-2">
                             <h3 className="font-semibold">{testimonial.username || 'Anonymous'}</h3>
                             <StarRating rating={testimonial.rating} />
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">{testimonial.review}</p>
                        <p className="text-xs text-muted-foreground mt-2">
                           {testimonial.createdAt?.toDate().toLocaleDateString()}
                        </p>
                    </div>
                </div>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                     <Button variant="destructive" size="icon">
                        <Trash2 className="h-4 w-4" />
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete this testimonial.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={() => handleDelete(testimonial.id)}>
                        Delete
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            ))
          ) : (
            <p className="p-4 text-center text-muted-foreground">No testimonials found.</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
