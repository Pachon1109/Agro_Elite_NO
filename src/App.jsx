import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/sections/Footer';
import { Home } from './pages/Home';
import { Nosotros } from './pages/Nosotros';
import { Soluciones } from './pages/Soluciones';
import { Impacto } from './pages/Impacto';
import { Proyectos } from './pages/Proyectos';
import { PorqueElegirnos } from './pages/PorqueElegirnos';

function App() {
  return (
    <Router>
      <main className="w-full text-deep-green selection:bg-light-green-accent/30 selection:text-deep-green flex flex-col min-h-screen">
        <Navbar />
        
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/nosotros" element={<Nosotros />} />
            <Route path="/soluciones" element={<Soluciones />} />
            <Route path="/impacto" element={<Impacto />} />
            <Route path="/proyectos" element={<Proyectos />} />
            <Route path="/porque-elegirnos" element={<PorqueElegirnos />} />
          </Routes>
        </div>

        <Footer />
      </main>
    </Router>
  );
}

export default App;
