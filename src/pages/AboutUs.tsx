import React from 'react';
import { About } from '../features/about/About';
import { Facilities } from '../features/gallery/Facilities';

export const AboutUs: React.FC = () => {
  return (
    <main className="pt-24">
      <About />
      <Facilities />
    </main>
  );
};
