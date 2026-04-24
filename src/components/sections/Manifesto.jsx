import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function Manifesto() {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const pathRef = useRef(null);

  useEffect(() => {
    // Fade up the text block
    gsap.fromTo(textRef.current.children,
      { opacity: 0, y: 30, filter: 'blur(10px)' },
      {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 0.9,
        stagger: 0.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        }
      }
    );

    // Draw the organic root line
    const pathLength = pathRef.current.getTotalLength();
    gsap.set(pathRef.current, { strokeDasharray: pathLength, strokeDashoffset: pathLength });
    
    gsap.to(pathRef.current, {
      strokeDashoffset: 0,
      ease: 'power2.inOut',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 70%',
        end: 'bottom 40%',
        scrub: 1
      }
    });

  }, []);

  return (
    <section ref={sectionRef} className="py-24 px-6 lg:px-12 bg-natural-cream relative overflow-hidden">
      
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-light-green-accent/10 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute top-1/2 -right-40 w-[30rem] h-[30rem] bg-forest-green/5 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute -bottom-20 left-1/4 w-80 h-80 bg-earth-brown/5 rounded-full blur-3xl opacity-40"></div>
      </div>
      
      {/* Noise Texture */}
      <div className="noise-overlay opacity-30"></div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        
        {/* Organic Line Graphic (Top) */}
        <div className="flex justify-center mb-8">
          <svg width="40" height="150" viewBox="0 0 40 150" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path ref={pathRef} d="M20 0C20 40 40 60 20 90C0 120 20 140 20 150" stroke="#1F6F54" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </div>

        <div ref={textRef} className="space-y-16">
          <div className="space-y-6 text-left md:text-center max-w-3xl mx-auto">
              <div className="text-lg lg:text-xl font-sans text-deep-green/80 leading-relaxed font-light space-y-6">
                <p>
                  El mundo se enfrenta a un desafío climático y alimentario sin precedentes. La ciencia es clara: <strong>debemos transformar urgentemente nuestra forma de producir alimentos</strong> si queremos garantizar un futuro sostenible.
                </p>
                <p className="font-medium text-forest-green pt-2 text-xl lg:text-2xl">
                  En Agro Elite, lideramos esta profunda transformación agrícola.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 text-left">
                  <div className="flex items-start space-x-3">
                    <span className="text-light-green-accent text-2xl leading-none">✨</span>
                    <p className="text-base text-deep-green/80">Regeneramos los suelos en lugar de degradarlos.</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <span className="text-light-green-accent text-2xl leading-none">✨</span>
                    <p className="text-base text-deep-green/80">Reducimos emisiones para estabilizar el clima.</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <span className="text-light-green-accent text-2xl leading-none">✨</span>
                    <p className="text-base text-deep-green/80">Producimos alimentos saludables, sin químicos.</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <span className="text-light-green-accent text-2xl leading-none">✨</span>
                    <p className="text-base text-deep-green/80">Innovamos con bioinsumos y tecnología verde.</p>
                  </div>
                </div>
                
                <p className="pt-6 border-t border-forest-green/20">
                  Demostramos que un <strong>campo rentable, ecológico y seguro</strong> no solo es posible, sino esencial.
                </p>

                <p className="font-heading text-3xl lg:text-4xl text-deep-green mt-8 leading-tight">
                  La agricultura tiene el poder de alimentar a las personas y, al mismo tiempo,<br/>
                  <span className="italic text-forest-green">regenerar el planeta.</span>
                </p>
              </div>
          </div>
        </div>

      </div>
    </section>
  );
}
