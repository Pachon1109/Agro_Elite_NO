import React, { useState } from 'react';
import { ContactModal } from '../ui/ContactModal';

export function Footer() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <footer className="bg-deep-green text-earth-beige/80 pt-16 pb-8 px-6 lg:px-12 border-t border-light-green-accent/20">
      <div className="max-w-7xl mx-auto">


        <div className="border-t border-light-green-accent/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm font-sans">
          <div>© Agro Elite Nutrición Orgánica S.A.S. BIC</div>
          <div className="font-heading italic text-natural-cream text-lg">
            "Regenerar la tierra para alimentar el futuro"
          </div>
        </div>
      </div>

      <ContactModal 
        isOpen={isContactOpen} 
        onClose={() => setIsContactOpen(false)} 
      />
    </footer>
  );
}
