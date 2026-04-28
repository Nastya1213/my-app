'use client';

import React from 'react';
import useEmblaCarousel from 'embla-carousel-react';

interface ProductCarouselProps {
  children: React.ReactNode;
}

export default function ProductCarousel({ children }: ProductCarouselProps) {
    const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false, // ← рекомендуется отключить loop для "только полные"
    align: 'start',
    dragFree: false, // ← важно: будет "прилипать" к слайдам
    slidesToScroll: 'auto', // ← или число, но 'auto' часто удобнее
    containScroll: 'trimSnaps', // ← обрезает неполные слайды по краям
    });

  const scrollPrev = React.useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = React.useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    <div className="embla relative ">
      <div className="embla__viewport px-4 sm:px-6" ref={emblaRef}>
        <div className="embla__container flex">
          {React.Children.map(children, (child) => (
            <div className="embla__slide flex-[0_0_auto] w-[280px] sm:w-[320px] md:w-[340px] lg:w-[360px] px-2">
              {child}
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={scrollPrev}
        className="embla__prev absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white shadow-md hover:bg-gray-100 flex items-center justify-center"
        aria-label="Предыдущий"
      >
        <span className="text-gray-700">‹</span>
      </button>
      <button
        onClick={scrollNext}
        className="embla__next absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white shadow-md hover:bg-gray-100 flex items-center justify-center"
        aria-label="Следующий"
      >
        <span className="text-gray-700">›</span>
      </button>
    </div>
  );
}