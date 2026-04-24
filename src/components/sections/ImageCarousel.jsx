import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const images = [
  {
    url: '/carrusel/imagen1.jpg',
    alt: 'Agricultura Sostenible'
  },
  {
    url: '/carrusel/imagen2.jpg',
    alt: 'Campos Verdes'
  },
  {
    url: '/carrusel/imagen3.jpg',
    alt: 'Cultivos Regenerativos'
  },
  {
    url: '/carrusel/imagen4.jpg',
    alt: 'Tierra Fértil'
  }
];

export function ImageCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? images.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  const nextSlide = () => {
    const isLastSlide = currentIndex === images.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 5000); // Auto-slide every 5 seconds
    return () => clearInterval(timer);
  }, [currentIndex]);

  return (
    <section className="py-24 bg-natural-cream relative group overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <h2 className="text-4xl md:text-5xl font-heading text-deep-green mb-12 text-center">
          Nuestra labor en imágenes
        </h2>
        
        <div className="relative h-[400px] md:h-[600px] w-full rounded-2xl overflow-hidden shadow-2xl">
          {/* Images */}
          {images.map((img, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                index === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            >
              <img
                src={img.url}
                alt={img.alt}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/20" /> {/* Subtle overlay */}
              <div className="absolute bottom-8 left-8">
                <span className="text-white font-sans text-xl md:text-2xl font-medium tracking-wide drop-shadow-md">
                  {img.alt}
                </span>
              </div>
            </div>
          ))}

          {/* Navigation Arrows */}
          <div className="absolute inset-0 flex items-center justify-between px-4 z-20">
            <button
              onClick={prevSlide}
              className="p-3 rounded-full bg-white/30 hover:bg-white/50 backdrop-blur-sm text-white transition-all transform hover:scale-110 opacity-0 group-hover:opacity-100"
              aria-label="Anterior"
            >
              <ChevronLeft size={32} />
            </button>
            <button
              onClick={nextSlide}
              className="p-3 rounded-full bg-white/30 hover:bg-white/50 backdrop-blur-sm text-white transition-all transform hover:scale-110 opacity-0 group-hover:opacity-100"
              aria-label="Siguiente"
            >
              <ChevronRight size={32} />
            </button>
          </div>

          {/* Indicators */}
          <div className="absolute bottom-8 right-8 flex space-x-2 z-20">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentIndex
                    ? 'bg-light-green-accent w-8'
                    : 'bg-white/50 hover:bg-white/80'
                }`}
                aria-label={`Ir a la imagen ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
