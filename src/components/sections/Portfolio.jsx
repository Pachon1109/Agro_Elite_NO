import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '../ui/Button';

gsap.registerPlugin(ScrollTrigger);

export function Portfolio() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const cards = sectionRef.current.querySelectorAll('.portfolio-card');
    gsap.fromTo(cards,
      { opacity: 0, scale: 0.95 },
      {
        opacity: 1, scale: 1, duration: 0.8, stagger: 0.15, ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        }
      }
    );
  }, []);

  const projects = [
    {
      image: "https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?q=80&w=1000&auto=format&fit=crop",
      title: "Valle Esmeralda",
      crop: "Hortalizas orgánicas",
      region: "Región Andina"
    },
    {
      image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?q=80&w=1000&auto=format&fit=crop",
      title: "Sol Nativo",
      crop: "Café de sombra",
      region: "Eje Cafetero"
    },
    {
      image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=1000&auto=format&fit=crop",
      title: "Raíces Vivas",
      crop: "Tubérculos andinos",
      region: "Altiplano"
    },
    {
      image: "https://images.unsplash.com/photo-1628173432742-5ba0a3d4f1eb?q=80&w=1000&auto=format&fit=crop",
      title: "Finca El Retiro",
      crop: "Cacao fino de aroma",
      region: "Costa Pacífica"
    },
    {
      image: "https://images.unsplash.com/photo-1530836369250-ef71a359071c?q=80&w=1000&auto=format&fit=crop",
      title: "Brotar Verde",
      crop: "Frutas tropicales",
      region: "Valle del Cauca"
    },
    {
      image: "https://images.unsplash.com/photo-1605000797499-95a51c5269ae?q=80&w=1000&auto=format&fit=crop",
      title: "Tierra Fértil",
      crop: "Leguminosas de rotación",
      region: "Sabana Centro"
    }
  ];

  return (
    <section ref={sectionRef} className="py-24 px-6 lg:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-heading text-deep-green mb-4">Proyectos Agrícolas</h2>
          <p className="text-lg font-sans text-deep-green/80">Impacto real en ecosistemas productivos</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <div key={idx} className="portfolio-card group relative overflow-hidden rounded-global shadow-soft cursor-pointer">
              
              {/* Image with zoom on hover */}
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-110" 
              />
              
              {/* Permanent Details Layer */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-deep-green via-deep-green/80 to-transparent z-10 transition-transform duration-300 group-hover:translate-y-4">
                <h3 className="text-2xl font-heading text-deep-green mb-1">{project.title}</h3>
                <div className="flex justify-between items-center text-sm font-sans text-deep-green/80">
                  <span>{project.crop}</span>
                  <span>{project.region}</span>
                </div>
              </div>

              {/* Hover Overlay with Button */}
              <div className="absolute inset-0 bg-natural-cream/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 flex items-center justify-center">
                <Button variant="primary" className="translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 delay-100">
                  Ver proyecto
                </Button>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
