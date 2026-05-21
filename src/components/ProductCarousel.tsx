'use client';

import React from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface ProductCarouselProps {
  children: React.ReactNode;
}

export default function ProductCarousel({ children }: ProductCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    align: 'start',
    dragFree: false,
    slidesToScroll: 'auto',
    containScroll: 'trimSnaps',
  });

  const scrollPrev = React.useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = React.useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    <div className="embla relative overflow-hidden">
      <div
        className="pointer-events-none absolute bottom-0 left-0 top-0 z-10 w-10 "
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 right-0 top-0 z-10 w-10 "
        aria-hidden="true"
      />

      <div className="embla__viewport overflow-hidden px-2 py-5 sm:px-3" ref={emblaRef}>
        <div className="embla__container -ml-4 flex">
          {React.Children.map(children, (child) => (
            <div className="embla__slide min-w-0 flex-[0_0_260px] pl-4 sm:flex-[0_0_300px] md:flex-[0_0_320px] lg:flex-[0_0_340px]">
              {child}
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={scrollPrev}
        className="embla__prev absolute left-1 top-[42%] z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-[#dbe4e6] bg-white/95 text-[#01A9B4] shadow-[0_16px_40px_rgba(48,51,55,0.14)] transition hover:border-[#51A8B1] hover:bg-[#f4fbfb] sm:left-3"
        aria-label="Предыдущий"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        onClick={scrollNext}
        className="embla__next absolute right-1 top-[42%] z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-[#dbe4e6] bg-white/95 text-[#01A9B4] shadow-[0_16px_40px_rgba(48,51,55,0.14)] transition hover:border-[#51A8B1] hover:bg-[#f4fbfb] sm:right-3"
        aria-label="Следующий"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </div>
  );
}
