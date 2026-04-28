'use client';

import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    ymaps: any;
  }
}

interface YandexMapProps {
  center?: [number, number];
  zoom?: number;
  className?: string;
}

export default function YandexMap({
  center = [55.043718, 82.953685],
  zoom = 17,
  className = '',
}: YandexMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<any>(null);

  useEffect(() => {
    const APIKEY = '423e03b0-8acf-469c-adf2-eaae74484e3a';

    function initMap() {
      if (!mapRef.current || mapInstance.current) return;

      mapInstance.current = new window.ymaps.Map(mapRef.current, {
        center,
        zoom,
        controls: ['zoomControl', 'fullscreenControl'],
      });

      // Серый стиль
      mapInstance.current.panes.get('ground').getElement().style.filter =
        'grayscale(100%)';

      // Метка: пин с цветком внутри
      const svg = [
        '<svg xmlns="http://www.w3.org/2000/svg" width="44" height="56" viewBox="0 0 44 56">',
        // пин
        '<path d="M22 0C10 0 0 10 0 22c0 16 22 34 22 34s22-18 22-34C44 10 34 0 22 0z" fill="#01A9B4"/>',
        '<circle cx="22" cy="21" r="14" fill="white"/>',
        // цветок (сдвинут в центр белого круга, масштаб ~0.9x)
        '<g transform="translate(11.2, 10) scale(0.9)">',
        '<path d="M12 5s3.047-.648 4.913-2.99l.128-.01S21.58 12 12 12C2.42 12 6.958 2 6.958 2c1.03.079 2.009.342 2.905.736C10.48 1.51 11.241.502 12 0c.702.464 1.403 1.357 1.991 2.456C13.438 4.041 12.001 5 12.001 5z" fill="#01A9B4"/>',
        '<path d="M10.7 19.311C4.824 20.421 3.62 16.337 4.088 14c1.649 0 4.793 0 6.74 2.6L11 13h2l.5 10.5s-.75.5-1.5.5-1.5-.5-1.5-.5l.2-4.189z" fill="#01A9B4"/>',
        '<path d="M14.373 19.47c4.894.392 5.972-3.296 5.537-5.47-1.402 0-3.925 0-5.86 1.598l.322 3.871z" fill="#01A9B4"/>',
        '</g>',
        '</svg>',
      ].join('');

      const placemark = new window.ymaps.Placemark(
        center,
        {
          balloonContentHeader: 'Цветочный бульвар',
          balloonContentBody: 'г. Новосибирск, пр. Дзержинского, 2/2',
        },
        {
          iconLayout: 'default#image',
          iconImageHref: 'data:image/svg+xml;base64,' + btoa(svg),
          iconImageSize: [44, 56],
          iconImageOffset: [-22, -56],
        }
      );

      mapInstance.current.geoObjects.add(placemark);
    }

    // Если скрипт уже загружен
    if (window.ymaps) {
      window.ymaps.ready(initMap);
      return;
    }

    const script = document.createElement('script');
    script.src = `https://api-maps.yandex.ru/2.1/?apikey=${APIKEY}&lang=ru_RU`;
    script.async = true;
    script.onload = () => {
      window.ymaps.ready(initMap);
    };
    document.head.appendChild(script);

    return () => {
      if (mapInstance.current) {
        mapInstance.current.destroy();
        mapInstance.current = null;
      }
    };
  }, [center, zoom]);

  return <div ref={mapRef} className={`w-full h-full ${className}`} />;
}
