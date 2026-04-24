import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TestTube, Activity, Sun } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function TechNature() {
  const containerRef = useRef(null);
  const imageRef = useRef(null);
  const listRef = useRef(null);

  useEffect(() => {
    // Reveal Image
    gsap.fromTo(imageRef.current,
      { opacity: 0, scale: 0.95, filter: 'blur(10px)' },
      {
        opacity: 1, scale: 1, filter: 'blur(0px)', duration: 1, ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 75%',
        }
      }
    );

    // Stagger list items
    const items = listRef.current.querySelectorAll('.tech-item');
    gsap.fromTo(items,
      { opacity: 0, x: 50 },
      {
        opacity: 1, x: 0, duration: 0.8, stagger: 0.3, ease: 'power2.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 75%',
        }
      }
    );
  }, []);

  const techPoints = [
    {
      icon: <TestTube className="w-6 h-6" />,
      title: "Tecnologías de biofertilizantes"
    },
    {
      icon: <Activity className="w-6 h-6" />,
      title: "Monitoreo del suelo"
    },
    {
      icon: <Sun className="w-6 h-6" />,
      title: "Innovación agrícola sostenible"
    }
  ];

  return (
    <section className="py-24 px-6 lg:px-12 bg-white">
      <div ref={containerRef} className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
        
        {/* Left Column - Image */}
        <div ref={imageRef} className="w-full lg:w-1/2 overflow-hidden rounded-global shadow-soft">
          <img 
            src="https://images.unsplash.com/photo-1599321955726-e04842669811?q=80&w=2070&auto=format&fit=crop" 
            alt="AgriTech Innovation in Greenhouse"
            className="w-full h-[500px] object-cover"
          />
        </div>

        {/* Right Column - Tech Points */}
        <div className="w-full lg:w-1/2">
          <h2 className="text-4xl font-heading text-deep-green mb-10">Equilibrio entre tecnología y naturaleza</h2>
          
          <div ref={listRef} className="space-y-8 relative">
            {/* Connecting line */}
            <div className="absolute left-6 top-10 bottom-10 w-0.5 bg-gradient-to-b from-light-green-accent/50 to-transparent -z-10" />

            {techPoints.map((point, idx) => (
              <div key={idx} className="tech-item flex items-center gap-6 group">
                <div className="w-12 h-12 rounded-full bg-natural-cream border border-light-green-accent/30 flex items-center justify-center text-forest-green shadow-sm group-hover:scale-110 group-hover:bg-light-green-accent group-hover:text-white transition-all duration-300">
                  {point.icon}
                </div>
                <div className="text-xl font-heading text-deep-green group-hover:text-forest-green transition-colors duration-300">
                  {point.title}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
