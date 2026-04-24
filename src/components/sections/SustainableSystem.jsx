import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Leaf, Recycle, Sprout } from 'lucide-react';
import { HoverCard } from '../ui/HoverCard';

gsap.registerPlugin(ScrollTrigger);

export function SustainableSystem() {
  const containerRef = useRef(null);

  useEffect(() => {
    const cards = containerRef.current.querySelectorAll('.system-card');

    gsap.fromTo(cards,
      { opacity: 0, y: 50, filter: 'blur(10px)' },
      {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 0.9,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        }
      }
    );
  }, []);

  const features = [
    {
      icon: <Leaf className="w-8 h-8 text-light-green-accent" />,
      title: "Agricultura regenerativa",
      text: "Restauramos la fertilidad del suelo mediante prácticas agrícolas que regeneran la biodiversidad y mejoran la captura de carbono."
    },
    {
      icon: <Recycle className="w-8 h-8 text-light-green-accent" />,
      title: "Bioeconomía circular",
      text: "Transformamos residuos orgánicos en fertilizantes y bioinsumos de alto valor para cerrar el ciclo productivo."
    },
    {
      icon: <Sprout className="w-8 h-8 text-light-green-accent" />,
      title: "Producción sostenible",
      text: "Cultivamos alimentos saludables libres de residuos químicos con sistemas agrícolas resilientes."
    }
  ];

  return (
    <section className="py-24 px-6 lg:px-12 bg-earth-beige/30">
      <div className="max-w-7xl mx-auto">
        <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <HoverCard key={idx} className="system-card group border-none bg-white">
              <div className="mb-6 p-4 bg-natural-cream rounded-full inline-block group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-heading text-deep-green mb-4">{feature.title}</h3>
              <p className="font-sans text-deep-green/80 leading-relaxed">
                {feature.text}
              </p>
            </HoverCard>
          ))}
        </div>
      </div>
    </section>
  );
}
