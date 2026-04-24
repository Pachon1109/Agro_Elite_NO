import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Button } from '../ui/Button';
import { ContactModal } from '../ui/ContactModal';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Nosotros', href: '/nosotros' },
    { name: 'Soluciones', href: '/soluciones' },
    { name: 'Impacto', href: '/impacto' },
    { name: 'Proyectos', href: '/proyectos' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-deep-green/90 backdrop-blur-md shadow-md py-4' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex justify-between items-center">
        
        {/* Logo/Brand */}
        <Link to="/" className="flex flex-col">
          <span className="text-2xl font-heading text-natural-cream font-bold leading-none tracking-wide">
            Agro Elite
          </span>
          <span className="text-[0.6rem] font-sans text-light-green-accent font-medium tracking-widest mt-1 uppercase">
            Nutrición Orgánica
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          <ul className="flex space-x-8">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link 
                  to={link.href} 
                  className="text-earth-beige hover:text-white font-sans text-sm font-medium transition-colors link-underline"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
          <Button variant="primary" className="py-2 px-5 text-sm" onClick={() => setIsContactOpen(true)}>
            Hablemos
          </Button>
        </div>

        {/* Mobile menu button */}
        <button 
          className="md:hidden text-natural-cream focus:outline-none"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

      </div>

      {/* Mobile Navigation */}
      <div 
        className={`md:hidden absolute top-full left-0 right-0 bg-deep-green border-t border-white/10 shadow-soft transition-all duration-300 overflow-hidden ${
          mobileMenuOpen ? 'max-h-96 py-4' : 'max-h-0'
        }`}
      >
        <ul className="flex flex-col px-6 space-y-4">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link 
                to={link.href} 
                className="block text-earth-beige hover:text-white font-sans text-base transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            </li>
          ))}
          <li className="pt-4 border-t border-white/10">
            <Button 
              variant="primary" 
              className="w-full justify-center"
              onClick={() => {
                setMobileMenuOpen(false);
                setIsContactOpen(true);
              }}
            >
              Hablemos
            </Button>
          </li>
        </ul>
      </div>

      <ContactModal 
        isOpen={isContactOpen} 
        onClose={() => setIsContactOpen(false)} 
      />
    </nav>
  );
}
