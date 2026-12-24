import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { EnrollmentModal } from './components/ui/EnrollmentModal';
import { BatchSelectionModal } from './components/ui/BatchSelectionModal';
import { PWFloatingCall } from './components/ui/PWFloatingCall';
import { FloatingBackground } from './components/ui/FloatingBackground';

import { Home } from './pages/Home';
import { AboutUs } from './pages/AboutUs';
import { GalleryPage } from './pages/GalleryPage';
import { ContactUs } from './pages/ContactUs';
import { BatchPage } from './pages/BatchPage';
import { AcademicBatchesPage } from './pages/AcademicBatchesPage';
import { VerifyCertificate } from './pages/VerifyCertificate';
import { AdminLogin } from './pages/AdminLogin';
import { AdminDashboard } from './pages/AdminDashboard';
import { useLocation } from 'react-router-dom';
import { useEffect } from 'react';

function ScrollToTopRoute() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}


export function App() {
  const [enrollModalOpen, setEnrollModalOpen] = useState(false);
  const [batchModalOpen, setBatchModalOpen] = useState(false);
  const [selectedCourseId, setSelectedCourseId] = useState<string | undefined>(undefined);

  const handleOpenEnrollModal = (courseId?: string) => {
    setSelectedCourseId(courseId);
    setEnrollModalOpen(true);
  };

  return (
    <BrowserRouter>
      <ScrollToTopRoute />
      <div className="min-h-screen overflow-x-hidden selection:bg-[#facc15] selection:text-black transition-colors duration-300 bg-white dark:bg-black">
        <FloatingBackground />
        
        {/* Top Navigation Header */}
        <Navbar 
          onOpenEnrollModal={handleOpenEnrollModal} 
          onOpenBatchModal={() => setBatchModalOpen(true)} 
        />

        {/* Main Page Routing */}
        <main id="main-content" role="main">
          <Routes>
            <Route path="/" element={<Home onOpenEnrollModal={handleOpenEnrollModal} />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/batch" element={<BatchPage onOpenEnrollModal={handleOpenEnrollModal} />} />
            <Route path="/academic-batches" element={<AcademicBatchesPage onOpenEnrollModal={handleOpenEnrollModal} />} />
            <Route path="/verify/:certId" element={<VerifyCertificate />} />
            <Route path="/admin" element={<AdminLogin />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
          </Routes>
        </main>

        {/* Footer */}
        <Footer onOpenEnrollModal={handleOpenEnrollModal} />

        {/* Floating Utilities */}
        <PWFloatingCall />

        {/* Quick Course Enrollment Modal */}
        <EnrollmentModal
          isOpen={enrollModalOpen}
          initialCourseId={selectedCourseId}
          onClose={() => setEnrollModalOpen(false)}
        />

        {/* Batch Selection Category Modal */}
        <BatchSelectionModal
          isOpen={batchModalOpen}
          onClose={() => setBatchModalOpen(false)}
        />
      </div>
    </BrowserRouter>
  );
}

export default App;
