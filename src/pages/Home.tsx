import React from 'react';
import { Hero } from '../features/home/Hero';
import { SocialConnect } from '../features/home/SocialConnect';
import { WhyChooseUs } from '../features/home/WhyChooseUs';
import { FAQ } from '../features/home/FAQ';
import { AdmissionCTA } from '../features/home/AdmissionCTA';
import { MentorshipBanner } from '../features/home/MentorshipBanner';
import { Courses } from '../features/batch/Courses';

interface HomeProps {
  onOpenEnrollModal: (courseId?: string) => void;
}

export const Home: React.FC<HomeProps> = ({ onOpenEnrollModal }) => {
  return (
    <main className="relative">
      {/* Global 3D Perspective Grid for Dark Mode Home Page */}
      <div className="fixed inset-0 z-[-1] pointer-events-none hidden dark:block overflow-hidden">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), 
              linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
            transform: 'perspective(500px) rotateX(45deg) scale(2)',
            transformOrigin: 'top center'
          }}
        />
        {/* Subtle gradient overlay to blend the grid smoothly */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black" />
      </div>

      <Hero onOpenEnrollModal={onOpenEnrollModal} />
      <Courses 
        onOpenEnrollModal={onOpenEnrollModal} 
        limit={8} 
        hideFilters={true} 
        showExploreMore={true}
        customPadding="pt-4 sm:pt-12 pb-6"
      />
      <WhyChooseUs />
      <SocialConnect />
      <AdmissionCTA onOpenEnrollModal={onOpenEnrollModal} />
      <MentorshipBanner onOpenEnrollModal={onOpenEnrollModal} />
      <FAQ />
    </main>
  );
};
