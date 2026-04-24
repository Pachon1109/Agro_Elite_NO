import React, { useEffect } from 'react';
import { Leaf, Recycle, Sprout, Wind, Droplet, Heart, ShieldCheck, TrendingUp } from 'lucide-react';

export function Proyectos() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const impacts = [
    { icon: <Sprout className="w-6 h-6 text-forest-green" />, text: "Regenerar suelos agrícolas degradados" },
    { icon: <Leaf className="w-6 h-6 text-forest-green" />, text: "Mejorar la fertilidad y biodiversidad del suelo" },
    { icon: <Recycle className="w-6 h-6 text-forest-green" />, text: "Reducir la dependencia de fertilizantes químicos" },
    { icon: <Wind className="w-6 h-6 text-forest-green" />, text: "Contribuir a la mitigación de emisiones de gases de efecto invernadero" },
    { icon: <Droplet className="w-6 h-6 text-forest-green" />, text: "Favorecer la captura de carbono en sistemas agrícolas regenerativos" },
    { icon: <Heart className="w-6 h-6 text-forest-green" />, text: "Producir alimentos saludables libres de residuos químicos" },
    { icon: <ShieldCheck className="w-6 h-6 text-forest-green" />, text: "Fortalecer la seguridad alimentaria" },
    { icon: <TrendingUp className="w-6 h-6 text-forest-green" />, text: "Generar empleo digno y desarrollo económico sostenible" }
  ];

  return (
    <section className="pt-40 pb-24 px-6 lg:px-12 bg-natural-cream min-h-screen relative overflow-hidden">
      <div className="noise-overlay" />
      <div className="max-w-4xl mx-auto relative z-10">
        <h1 className="text-5xl md:text-6xl font-heading text-deep-green mb-12 text-center">
          Proyectos e Impacto
        </h1>
        
        <div className="glass-panel bg-white p-8 md:p-12 space-y-8 shadow-soft border-light-green-accent/20 mb-16">
          <p className="text-lg md:text-xl font-sans text-deep-green/80 leading-relaxed font-light">
            El modelo productivo de <strong>Agro Elite</strong> está diseñado para generar impactos positivos en los sistemas agrícolas, el medio ambiente y la sociedad.
          </p>
          <p className="text-lg md:text-xl font-sans text-deep-green/80 leading-relaxed font-light">
            A través de la implementación de bioinsumos orgánicos, agricultura regenerativa e innovación tecnológica aplicada al agro, contribuimos a:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {impacts.map((item, index) => (
            <div key={index} className="flex items-start space-x-4 p-6 bg-white0 rounded-xl border border-light-green-accent/20 shadow-sm transition-all hover:scale-[1.02] duration-300">
              <div className="p-3 bg-natural-cream rounded-full">
                {item.icon}
              </div>
              <p className="text-base font-sans text-deep-green/80 leading-snug mt-1">
                {item.text}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
