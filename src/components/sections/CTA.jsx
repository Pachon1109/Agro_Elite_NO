import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '../ui/Button';

gsap.registerPlugin(ScrollTrigger);

export function CTA() {
  const ctaRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(ctaRef.current.children,
      { opacity: 0, y: 30 },
      {
        opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: 'power2.out',
        scrollTrigger: {
          trigger: ctaRef.current,
          start: 'top 80%',
        }
      }
    );
  }, []);

  return (
    <section className="py-24 px-6 lg:px-12 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-forest-green to-deep-green z-0" />
      
      {/* Noise Texture */}
      <div className="noise-overlay" />

      <div ref={ctaRef} className="relative z-10 max-w-4xl mx-auto text-center text-natural-cream">
        <h2 className="text-4xl lg:text-5xl font-heading mb-6 leading-tight">
          Construyamos juntos la agricultura del futuro
        </h2>
        <p className="text-lg lg:text-xl font-sans text-earth-beige/90 mb-10 max-w-2xl mx-auto">
          Explora nuestros proyectos y descubre cómo la agricultura regenerativa puede transformar el futuro de los alimentos.
        </p>
        <Link to="/porque-elegirnos">
          <Button variant="primary" className="text-lg px-8 py-4 shadow-[0_0_20px_rgba(111,175,143,0.3)]">
            Ver Portafolio
          </Button>
        </Link>
      </div>
    </section>
  );
}
