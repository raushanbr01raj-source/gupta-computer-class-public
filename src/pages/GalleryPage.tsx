import React from 'react';
import { Gallery } from '../features/gallery/Gallery';
import { Facilities } from '../features/gallery/Facilities';

export const GalleryPage: React.FC = () => {
  return (
    <main className="pt-24 min-h-screen">
      <Gallery />
      <Facilities />
    </main>
  );
};
