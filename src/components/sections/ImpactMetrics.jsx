import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function ImpactMetrics() {
  const sectionRef = useRef(null);
  
  // Need to hold references to the DOM nodes directly
  const val1Ref = useRef(null);
  const val2Ref = useRef(null);
  const val3Ref = useRef(null);

  useEffect(() => {
    const stats = [
      { ref: val1Ref, target: 5000, prefix: '+ ', suffix: '' },
      { ref: val2Ref, target: 40, prefix: '-', suffix: '%' },
      { ref: val3Ref, target: 100, suffix: '%' }
    ];

    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 80%',
      onEnter: () => {
        stats.forEach(stat => {
          const obj = { val: 0 };
          gsap.to(obj, {
            val: stat.target,
            duration: 2,
            ease: "power2.out",
            onUpdate: () => {
              if (stat.ref.current) {
                stat.ref.current.innerText = (stat.prefix || '') + Math.floor(obj.val).toLocaleString('en-US') + (stat.suffix || '');
              }
            }
          });
        });

        // Fade up text
        const items = sectionRef.current.querySelectorAll('.metric-item');
        gsap.fromTo(items, 
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: "power2.out" }
        );
      },
      once: true
    });
  }, []);

  return (
    <section ref={sectionRef} className="py-24 px-6 lg:px-12 bg-deep-green text-natural-cream relative overflow-hidden">
      {/* Texture */}
      <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1592864669865-ec12a02ebec2?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center divide-y md:divide-y-0 md:divide-x divide-light-green-accent/20">
          
          <div className="metric-item pt-8 md:pt-0">
            <div ref={val1Ref} className="text-5xl lg:text-6xl font-heading text-light-green-accent mb-4">+ 0</div>
            <div className="text-lg font-sans text-earth-beige font-medium">Hectáreas impactadas positivamente</div>
          </div>

          <div className="metric-item pt-8 md:pt-0">
            <div ref={val2Ref} className="text-5xl lg:text-6xl font-heading text-light-green-accent mb-4">-0%</div>
            <div className="text-lg font-sans text-earth-beige font-medium">Reducción potencial de carbono</div>
          </div>

          <div className="metric-item pt-8 md:pt-0">
            <div ref={val3Ref} className="text-5xl lg:text-6xl font-heading text-light-green-accent mb-4">0%</div>
            <div className="text-lg font-sans text-earth-beige font-medium">Producción agrícola sostenible</div>
          </div>

        </div>
      </div>
    </section>
  );
}
