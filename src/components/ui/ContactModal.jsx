import React, { useEffect } from 'react';
import { X, Mail, Phone, MapPin } from 'lucide-react';

export function ContactModal({ isOpen, onClose }) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      <div 
        className="absolute inset-0 bg-natural-cream/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      
      <div className="relative w-full max-w-lg bg-natural-cream rounded-2xl shadow-2xl overflow-hidden animate-fade-in">
        <div className="flex items-center justify-between p-6 border-b border-earth-brown/10">
          <h2 className="text-2xl font-heading text-forest-green font-bold">
            Contacto
          </h2>
          <button 
            onClick={onClose}
            className="text-earth-brown/60 hover:text-earth-brown transition-colors p-1"
            aria-label="Cerrar modal"
          >
            <X size={24} />
          </button>
        </div>
        
        <div className="p-8 space-y-8">
          <div className="text-center space-y-2 border-b border-earth-brown/5 pb-6">
            <h3 className="text-xl font-heading text-deep-green font-semibold">
              Agro Elite Nutrición Orgánica S.A.S. BIC
            </h3>
            <p className="text-sm font-sans text-earth-brown/80">
              Transformando el futuro del agro con sostenibilidad y regeneración.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="bg-light-green-accent/20 p-3 rounded-full text-forest-green flex-shrink-0">
                <Mail size={24} />
              </div>
              <div>
                <h4 className="text-sm font-semibold font-sans text-earth-brown uppercase tracking-wider mb-1">
                  Correo electrónico
                </h4>
                <a 
                  href="mailto:agroelite.producionorganica@gmail.com" 
                  className="text-lg text-deep-green hover:text-light-green-accent transition-colors break-all"
                >
                  agroelite.produccionorganica@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-light-green-accent/20 p-3 rounded-full text-forest-green flex-shrink-0">
                <Phone size={24} />
              </div>
              <div>
                <h4 className="text-sm font-semibold font-sans text-earth-brown uppercase tracking-wider mb-1">
                  Teléfono
                </h4>
                <a 
                  href="tel:+573228448362" 
                  className="text-lg text-deep-green hover:text-light-green-accent transition-colors"
                >
                  +57 322 844 8362
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-earth-brown/5 p-6 text-center">
          <p className="text-earth-brown font-medium text-sm">
            ¡Hablemos sobre cómo podemos mejorar tu producción de forma sostenible!
          </p>
        </div>
      </div>
    </div>
  );
}
