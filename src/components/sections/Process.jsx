import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function Process() {
  const sectionRef = useRef(null);

  useEffect(() => {
    // Stagger steps opacity/y
    const steps = sectionRef.current.querySelectorAll('.process-step');
    gsap.fromTo(steps,
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0, duration: 0.8, stagger: 0.3, ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 60%',
        }
      }
    );
  }, []);

  const steps = [
    {
      title: 'Diagnóstico del suelo',
      desc: 'Analizamos la salud del ecosistema agrícola.'
    },
    {
      title: 'Implementación regenerativa',
      desc: 'Aplicamos bioinsumos orgánicos y prácticas regenerativas.'
    },
    {
      title: 'Producción sostenible',
      desc: 'Se establecen cultivos resilientes y productivos.'
    },
    {
      title: 'Impacto ambiental',
      desc: 'Reducción de emisiones y recuperación del suelo.'
    }
  ];

  return (
    <section ref={sectionRef} className="py-24 px-6 lg:px-12 bg-natural-cream overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-heading text-deep-green mb-4">Modelo de Transformación Agrícola</h2>
          <p className="text-lg font-sans text-deep-green/80">Un proceso estructurado para regenerar y nutrir</p>
        </div>

        <div className="relative pt-10 pb-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-6 relative z-10 justify-center">
            {steps.map((step, idx) => (
              <div key={idx} className="process-step flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-forest-green text-deep-green flex items-center justify-center font-heading font-medium text-xl border-4 border-natural-cream mb-6 cursor-default hover:scale-110 hover:bg-light-green-accent transition-all duration-300">
                  {idx + 1}
                </div>
                <h3 className="text-xl font-heading text-deep-green mb-2">{step.title}</h3>
                <p className="text-sm font-sans text-deep-green/80 px-4">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
