import React, { useEffect } from 'react';

export function Nosotros() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section className="pt-40 pb-24 px-6 lg:px-12 bg-natural-cream min-h-screen relative overflow-hidden">
      <div className="noise-overlay" />
      <div className="max-w-4xl mx-auto relative z-10">
        <h1 className="text-5xl md:text-6xl font-heading text-deep-green mb-12 text-center">
          Nosotros
        </h1>
        
        <div className="glass-panel bg-white p-8 md:p-12 space-y-8 shadow-soft border-light-green-accent/20">
          <p className="text-lg md:text-xl font-sans text-deep-green/80 leading-relaxed font-light">
            <strong>Agro Elite Nutrición Orgánica S.A.S. BIC</strong> es una empresa orientada al desarrollo de soluciones agrícolas sostenibles basadas en principios de agricultura regenerativa, bioeconomía circular y producción de bioinsumos orgánicos. Nuestro objetivo es contribuir a la transformación de los sistemas agrícolas mediante la restauración de suelos degradados, la reducción de emisiones de gases de efecto invernadero y la producción de alimentos saludables.
          </p>
          <p className="text-lg md:text-xl font-sans text-deep-green/80 leading-relaxed font-light">
            La empresa impulsa un modelo productivo que integra innovación tecnológica, manejo sostenible del suelo, aprovechamiento de residuos orgánicos y sistemas agrícolas resilientes frente al cambio climático. A través de este enfoque buscamos fortalecer la seguridad alimentaria, generar empleo digno y aportar soluciones concretas frente a los desafíos ambientales del planeta.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left mt-16">
          <div className="glass-panel p-8 md:p-12 shadow-soft border-light-green-accent/20">
            <h2 className="text-3xl lg:text-4xl font-heading text-deep-green mb-6 border-b pb-4 border-forest-green/20">
              Nuestra Misión
            </h2>
            <p className="text-lg font-sans text-deep-green/80 leading-relaxed font-light">
              Desarrollar soluciones agrícolas sostenibles que regeneren los suelos, reduzcan el impacto ambiental de la producción agrícola y permitan producir alimentos saludables, contribuyendo al bienestar de las personas, la sostenibilidad del planeta y la transformación de los sistemas productivos hacia modelos más resilientes y responsables.
            </p>
          </div>
          <div className="glass-panel p-8 md:p-12 shadow-soft border-light-green-accent/20">
            <h2 className="text-3xl lg:text-4xl font-heading text-deep-green mb-6 border-b pb-4 border-forest-green/20">
              Nuestra Visión
            </h2>
            <p className="text-lg font-sans text-deep-green/80 leading-relaxed font-light">
              Ser una empresa líder en América Latina en el desarrollo de modelos de agricultura regenerativa y bioeconomía circular, reconocida por su capacidad de restaurar suelos agrícolas, impulsar la producción sostenible de alimentos y generar impacto positivo en el medio ambiente y en la calidad de vida de las personas.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
