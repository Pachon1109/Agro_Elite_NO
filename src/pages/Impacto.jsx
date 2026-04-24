import React, { useEffect } from 'react';

export function Impacto() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section className="pt-40 pb-24 px-6 lg:px-12 bg-natural-cream min-h-screen relative overflow-hidden">
      <div className="noise-overlay" />
      <div className="max-w-4xl mx-auto relative z-10">
        <h1 className="text-5xl md:text-6xl font-heading text-deep-green mb-12 text-center">
          Impacto
        </h1>
        
        <div className="glass-panel bg-white p-8 md:p-12 space-y-8 shadow-soft border-light-green-accent/20">
          <p className="text-lg md:text-xl font-sans text-deep-green/80 leading-relaxed font-light">
            El proyecto incorpora soluciones tecnológicas orientadas a optimizar el metabolismo vegetal y mejorar la eficiencia productiva de los cultivos.
          </p>

          <p className="text-lg md:text-xl font-sans text-deep-green/80 leading-relaxed font-light">
            Entre ellas se incluye el uso de tecnologías de bioestimulación y biorresonancia aplicadas a sistemas de riego, que buscan potenciar la fisiología de las plantas mediante la transmisión de frecuencias asociadas a procesos biológicos del suelo, el agua y los cultivos.
          </p>

          <p className="text-lg md:text-xl font-sans text-deep-green/80 leading-relaxed font-light">
            Estas tecnologías se integran como herramientas complementarias dentro de un sistema agrícola regenerativo, con el objetivo de fortalecer la sanidad vegetal, mejorar la productividad y reducir la necesidad de intervenciones químicas.
          </p>

          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-heading text-deep-green mb-4">
              Impacto Ambiental
            </h2>
            <p className="text-lg md:text-xl font-sans text-deep-green/80 leading-relaxed font-light">
              Agro Elite genera beneficios ambientales significativos:
            </p>
            <ul className="list-disc list-inside space-y-2 text-lg md:text-xl font-sans text-deep-green/80 leading-relaxed font-light">
              <li>Recuperación de suelos degradados</li>
              <li>Incremento de materia orgánica en el suelo</li>
              <li>Reducción del uso de fertilizantes químicos</li>
              <li>Aprovechamiento sostenible de residuos orgánicos</li>
              <li>Fortalecimiento de la biodiversidad del suelo.</li>
              <li>Reducción de las emisiones de GEI</li>
              <li>Captura de carbono y reducción de emisiones</li>
            </ul>
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-heading text-deep-green mb-4">
              Impacto Climático
            </h2>
            <p className="text-lg md:text-xl font-sans text-deep-green/80 leading-relaxed font-light">
              Agro Elite contribuye a la mitigación del cambio climático mediante:
            </p>
            <ul className="list-disc list-inside space-y-2 text-lg md:text-xl font-sans text-deep-green/80 leading-relaxed font-light">
              <li>Captura de carbono en suelos agrícolas</li>
              <li>Reducción de emisiones asociadas al manejo inadecuado de residuos orgánicos</li>
              <li>Disminución del uso de fertilizantes sintéticos.</li>
            </ul>
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-heading text-deep-green mb-4">
              Impacto Social
            </h2>
            <p className="text-lg md:text-xl font-sans text-deep-green/80 leading-relaxed font-light">
              Agro Elite fortalece las economías rurales mediante:
            </p>
            <ul className="list-disc list-inside space-y-2 text-lg md:text-xl font-sans text-deep-green/80 leading-relaxed font-light">
              <li>Generación de empleo rural digno</li>
              <li>Capacitación en agricultura regenerativa</li>
              <li>Fortalecimiento de productores locales</li>
            </ul>
          </div>
        </div>    

      </div>
    </section>
  );
}
