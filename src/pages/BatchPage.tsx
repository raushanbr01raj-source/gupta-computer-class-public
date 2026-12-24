import React from 'react';
import { Courses } from '../features/batch/Courses';

interface BatchPageProps {
  onOpenEnrollModal: (courseId?: string) => void;
}

export const BatchPage: React.FC<BatchPageProps> = ({ onOpenEnrollModal }) => {
  return (
    <main className="pt-24 min-h-screen">
      <Courses onOpenEnrollModal={onOpenEnrollModal} />
    </main>
  );
};
