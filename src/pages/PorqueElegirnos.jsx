import React, { useEffect } from 'react';

export function PorqueElegirnos() {
  // Scroll to top when this page is loaded
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-24 pb-20 px-6 lg:px-12 max-w-7xl mx-auto min-h-screen">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-6 mb-16">
          <h1 className="text-4xl lg:text-5xl font-heading text-deep-green">
            ¿Por qué elegir Agro Elite Nutrición Orgánica?
          </h1>
          <div className="w-24 h-1 bg-light-green-accent mx-auto rounded-full"></div>
        </div>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold font-heading text-forest-green">
            Agricultura con enfoque regenerativo
          </h2>
          <p className="text-lg text-earth-brown/80 leading-relaxed font-sans">
            En <span className="font-semibold text-deep-green">Agro Elite Nutrición Orgánica S.A.S. BIC</span> promovemos sistemas agrícolas sostenibles basados en principios de agricultura regenerativa, bioeconomía circular y nutrición orgánica de suelos, orientados a mejorar la productividad agrícola mientras se protege el equilibrio de los ecosistemas.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold font-heading text-forest-green">
            Suelos vivos, cultivos más productivos
          </h2>
          <p className="text-lg text-earth-brown/80 leading-relaxed font-sans">
            Creemos que la base de una agricultura sostenible es un suelo sano y biológicamente activo.<br />
            Por ello desarrollamos soluciones orientadas a fortalecer la microbiología del suelo, mejorar su estructura y recuperar su fertilidad natural.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold font-heading text-forest-green">
            Soluciones adaptadas a cada productor
          </h2>
          <p className="text-lg text-earth-brown/80 leading-relaxed font-sans">
            Cada finca y cada cultivo son diferentes. Por eso ofrecemos abonos orgánicos formulados a la medida, de acuerdo con análisis de suelos y necesidades específicas de cada sistema productivo.
          </p>
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl font-bold font-heading text-forest-green">
            Innovación para una agricultura sostenible
          </h2>
          <p className="text-lg text-earth-brown/80 leading-relaxed font-sans">
            Trabajamos en el desarrollo de soluciones innovadoras que integran:
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-earth-brown font-medium">
            <li className="flex items-center space-x-3 bg-natural-cream p-4 rounded-xl shadow-sm border border-earth-brown/10">
              <span className="w-2 h-2 rounded-full bg-light-green-accent"></span>
              <span>Bioinsumos orgánicos</span>
            </li>
            <li className="flex items-center space-x-3 bg-natural-cream p-4 rounded-xl shadow-sm border border-earth-brown/10">
              <span className="w-2 h-2 rounded-full bg-light-green-accent"></span>
              <span>Regeneración de suelos</span>
            </li>
            <li className="flex items-center space-x-3 bg-natural-cream p-4 rounded-xl shadow-sm border border-earth-brown/10">
              <span className="w-2 h-2 rounded-full bg-light-green-accent"></span>
              <span>Producción agrícola sostenible</span>
            </li>
            <li className="flex items-center space-x-3 bg-natural-cream p-4 rounded-xl shadow-sm border border-earth-brown/10">
              <span className="w-2 h-2 rounded-full bg-light-green-accent"></span>
              <span>Alimentos saludables</span>
            </li>
          </ul>
          <p className="text-lg text-earth-brown/80 leading-relaxed font-sans pt-2">
            Nuestro objetivo es contribuir a la transformación de los sistemas agrícolas hacia modelos más resilientes y sostenibles.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold font-heading text-forest-green">
            Compromiso con el desarrollo rural
          </h2>
          <p className="text-lg text-earth-brown/80 leading-relaxed font-sans">
            <span className="font-semibold text-deep-green">Agro Elite Nutrición Orgánica</span> promueve iniciativas que buscan fortalecer el desarrollo rural, mejorar las oportunidades para los productores y contribuir a la construcción de sistemas alimentarios más sostenibles.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold font-heading text-forest-green">
            Producción responsable de alimentos
          </h2>
          <p className="text-lg text-earth-brown/80 leading-relaxed font-sans">
            Además de nuestros servicios técnicos, promovemos la producción de hortalizas, frutas y alimentos transformados elaborados bajo principios de sostenibilidad y respeto por la naturaleza.
          </p>
        </section>

        <div className="mt-12 p-8 bg-gradient-to-br from-forest-green/10 to-deep-green/10 rounded-2xl border border-light-green-accent/20">
          <p className="text-xl md:text-2xl font-heading text-deep-green text-center leading-relaxed">
            En <span className="text-forest-green">Agro Elite Nutrición Orgánica</span> trabajamos para regenerar los suelos, fortalecer la agricultura y producir alimentos saludables para las generaciones presentes y futuras.
          </p>
        </div>
      </div>
    </div>
  );
}
