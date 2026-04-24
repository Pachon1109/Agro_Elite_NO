import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '../ui/Button';

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const heroRef = useRef(null);
  const headlineRef = useRef(null);
  const bgRef = useRef(null);
  const buttonsRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    // Cinematic slow zoom
    gsap.to(bgRef.current, {
      scale: 1.1,
      duration: 10,
      ease: 'none',
      repeat: -1,
      yoyo: true,
    });

    // Content fade up stagger
    const tl = gsap.timeline();
    
    // Simulate split text by wrapping words cleanly to allow native line-breaks
    const rawText = headlineRef.current.innerText || headlineRef.current.textContent;
    const words = rawText.trim().split(/\s+/);
    headlineRef.current.innerHTML = '';
    words.forEach(word => {
      const span = document.createElement('span');
      span.innerText = word;
      span.style.display = 'inline-block';
      span.style.opacity = '0';
      span.style.transform = 'translateY(20px)';
      headlineRef.current.appendChild(span);
      // Add a standard space outside the span so the browser can wrap lines naturally
      headlineRef.current.appendChild(document.createTextNode(' '));
    });

    tl.to(headlineRef.current.children, {
      y: 0,
      opacity: 1,
      duration: 0.9,
      stagger: 0.1,
      ease: 'power3.out',
      delay: 0.2
    })
    .fromTo('.hero-sub', 
      { opacity: 0, y: 20 }, 
      { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' },
      "-=0.5"
    )
    .fromTo(buttonsRef.current.children,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.9, stagger: 0.2, ease: 'power3.out' },
      "-=0.5"
    )
    .fromTo(panelRef.current,
      { opacity: 0, x: 50 },
      { opacity: 1, x: 0, duration: 1, ease: 'power3.out' },
      "-=0.7"
    );

  }, []);

  return (
    <section ref={heroRef} className="relative min-h-screen w-full flex items-center overflow-hidden bg-deep-green text-natural-cream">
      {/* Background Image with Overlay */}
      <div 
        ref={bgRef}
        className="absolute inset-0 z-0 origin-center"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=2070&auto=format&fit=crop')", // Farmland aerial drone style
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-deep-green/95 via-deep-green/80 to-transparent" />

      {/* Content Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 flex flex-col lg:flex-row items-center justify-between gap-12 pt-20">
        
        {/* Left Content */}
        <div className="w-full lg:w-3/5">
          <span className="inline-block py-1 px-3 mb-6 rounded-full border border-light-green-accent text-light-green-accent text-sm font-semibold tracking-wider font-sans">
            AGRICULTURA REGENERATIVA
          </span>
          <h1 ref={headlineRef} className="text-5xl lg:text-7xl font-heading font-medium leading-[1.1] mb-6 shadow-sm">
            Regenerar la tierra para alimentar el futuro
          </h1>
          <p className="hero-sub text-lg lg:text-xl font-sans text-earth-beige max-w-2xl mb-10 leading-relaxed">
            Agro Elite desarrolla soluciones de bioeconomía circular, fertilizantes orgánicos y agricultura regenerativa para restaurar suelos, reducir emisiones de carbono y producir alimentos saludables libres de residuos químicos.
          </p>
          <div ref={buttonsRef} className="flex flex-col sm:flex-row gap-4">
            <Link to="/porque-elegirnos">
              <Button variant="primary">Explorar Portafolio</Button>
            </Link>
          </div>
        </div>

        {/* Right Floating Panel */}
        <div ref={panelRef} className="w-full lg:w-2/5 flex justify-end">
          <div className="glass-panel p-8 max-w-sm w-full space-y-6">
            <div className="pb-4 border-b border-white/20">
              <div className="text-3xl font-heading text-light-green-accent mb-1">+ 5,000</div>
              <div className="text-sm font-sans text-earth-beige">hectáreas impactadas positivamente</div>
            </div>
            <div className="pb-4 border-b border-white/20">
              <div className="text-3xl font-heading text-light-green-accent mb-1">-40%</div>
              <div className="text-sm font-sans text-earth-beige">emisiones potenciales</div>
            </div>
            <div>
              <div className="text-3xl font-heading text-light-green-accent mb-1">100%</div>
              <div className="text-sm font-sans text-earth-beige">agricultura libre de químicos sintéticos</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Noise overlay */}
      <div className="noise-overlay" />
    </section>
  );
}
