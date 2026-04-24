import React, { useEffect } from 'react';

export function Soluciones() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section className="pt-40 pb-24 px-6 lg:px-12 bg-natural-cream min-h-screen relative overflow-hidden">
      <div className="noise-overlay" />
      <div className="max-w-4xl mx-auto relative z-10">
        <h1 className="text-5xl md:text-6xl font-heading text-deep-green mb-12 text-center">
          Soluciones
        </h1>
        
        <div className="glass-panel bg-white p-8 md:p-12 space-y-8 shadow-soft border-light-green-accent/20">
          <p className="text-lg md:text-xl font-sans text-deep-green/80 leading-relaxed font-light">
            El modelo productivo de <strong>Agro Elite</strong> integra diferentes componentes diseñados para mejorar la salud del suelo, aumentar la productividad agrícola y reducir el impacto ambiental.
          </p>
          
          <div className="space-y-4">
            <h3 className="text-xl font-heading text-deep-green">Entre sus principales elementos se encuentran:</h3>
            <ul className="list-disc pl-6 space-y-3 text-base md:text-lg font-sans text-deep-green/80 font-light">
              <li>Producción industrial de bioinsumos orgánicos minerales enriquecidos con microorganismos.</li>
              <li>Implementación de sistemas de agricultura regenerativa.</li>
              <li>Producción sostenible de frutas y hortalizas.</li>
              <li>Sistemas de riego por goteo tecnificado.</li>
              <li>Aprovechamiento de residuos orgánicos bajo principios de economía circular.</li>
              <li>Tecnologías orientadas a mejorar la eficiencia fisiológica de las plantas.</li>
              <li>Implementación de prácticas agrícolas que contribuyen a la reducción de emisiones de gases de efecto invernadero.</li>
            </ul>
          </div>

          <p className="text-lg md:text-xl font-sans text-deep-green/80 leading-relaxed font-light">
            Este modelo busca mejorar la fertilidad de los suelos, aumentar la resiliencia de los sistemas agrícolas y promover una producción sostenible de alimentos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left mt-16">
          <div className="glass-panel p-8 md:p-12 shadow-soft border-light-green-accent/20 transition-all hover:scale-[1.02] duration-300 cursor-default">
            <h2 className="text-3xl lg:text-4xl font-heading text-deep-green mb-6 border-b pb-4 border-forest-green/20">
              Producción sostenible
            </h2>
            <p className="text-xl font-sans text-deep-green/80 leading-relaxed font-light">
              Se establecen cultivos resilientes y productivos.
            </p>
          </div>
          
          <div className="glass-panel p-8 md:p-12 shadow-soft border-light-green-accent/20 transition-all hover:scale-[1.02] duration-300 cursor-default">
            <h2 className="text-3xl lg:text-4xl font-heading text-deep-green mb-6 border-b pb-4 border-forest-green/20">
              Impacto ambiental
            </h2>
            <p className="text-xl font-sans text-deep-green/80 leading-relaxed font-light">
              Reducción de emisiones y recuperación del suelo.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
