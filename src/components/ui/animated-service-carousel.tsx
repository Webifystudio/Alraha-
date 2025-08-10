
"use client";

import React, { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { Briefcase } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';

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
     <Link href={href} className="block group h-full">
        <div className="service-card bg-white dark:bg-gray-900 p-8 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 ease-in-out h-full flex flex-col">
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
            <p className="text-gray-600 dark:text-gray-400 mb-4 flex-grow">{description}</p>
             <span className="text-blue-600 dark:text-blue-400 font-medium inline-flex items-center mt-auto">
                Learn more
            </span>
        </div>
      </Link>
    );
};


export const AnimatedServiceCarousel = ({ services }: { services: Service[] }) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'center' }, [Autoplay({ delay: 5000 })]);
  const [selectedSnap, setSelectedSnap] = useState(0);

  const updateClasses = useCallback(() => {
    if (!emblaApi) return;
    const slides = emblaApi.slideNodes();
    slides.forEach((slide, index) => {
      if (emblaApi.selectedScrollSnap() === index) {
        slide.classList.add('is-selected');
      } else {
        slide.classList.remove('is-selected');
      }
    });
  }, [emblaApi]);

  useEffect(() => {
    if (emblaApi) {
      emblaApi.on('select', updateClasses);
      updateClasses();
    }
  }, [emblaApi, updateClasses]);

  return (
    <div className="embla" ref={emblaRef}>
      <div className="embla__container">
        {services.map((service) => (
          <div className="embla__slide" key={service.id}>
             <ServiceCard
                id={service.id}
                icon={<Briefcase />}
                title={service.title}
                description={service.description}
                imageUrl={service.imageUrl}
            />
          </div>
        ))}
      </div>
    </div>
  );
};
