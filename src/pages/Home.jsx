import React from 'react';
import { Hero } from '../components/sections/Hero';
import { Manifesto } from '../components/sections/Manifesto';
import { SustainableSystem } from '../components/sections/SustainableSystem';
import { ImpactMetrics } from '../components/sections/ImpactMetrics';
import { ImageCarousel } from '../components/sections/ImageCarousel';
import { Process } from '../components/sections/Process';

export function Home() {
  return (
    <>
      <Hero />
      <Manifesto />
      <SustainableSystem />
      <ImpactMetrics />
      <ImageCarousel />
      <Process />
    </>
  );
}
