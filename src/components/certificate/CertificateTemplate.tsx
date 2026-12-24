import React, { useState, useEffect, useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import type { Certificate } from '../../types';
import { GCCOfficialStamp, VikasSirSignature } from './CertificateAssets';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { Download, Printer, Loader2 } from 'lucide-react';

interface CertificateTemplateProps {
  certificate: Certificate;
  showActions?: boolean;
  signatureUrl?: string;
}

export const CertificateTemplate: React.FC<CertificateTemplateProps> = ({
  certificate,
  showActions = true,
  signatureUrl,
}) => {
  const [downloading, setDownloading] = useState(false);
  const [scale, setScale] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);
  const verifyUrl = `${window.location.origin}/verify/${certificate.id}`;

  useEffect(() => {
    const updateScale = () => {
      if (containerRef.current) {
        const parentWidth = containerRef.current.parentElement?.offsetWidth || window.innerWidth;
        const availableWidth = parentWidth - 32; // 32px padding buffer
        if (availableWidth < 920) {
          setScale(availableWidth / 920);
        } else {
          setScale(1);
        }
      }
    };
    
    // Initial calculation after a small delay to ensure modal is rendered
    setTimeout(updateScale, 50);
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  const handleDownloadPDF = async () => {
    const certElement = document.getElementById(`certificate-${certificate.id}`);
    if (!certElement) return;

    setDownloading(true);
    try {
      // High-resolution canvas capture
      const canvas = await html2canvas(certElement, {
        scale: 2.5,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        logging: false,
        onclone: (clonedDoc) => {
          const printContainer = clonedDoc.getElementById(`print-container-${certificate.id}`);
          if (printContainer) {
            printContainer.style.transform = 'none';
          }
        }
      });

      const imgData = canvas.toDataURL('image/png');
      
      // Create A4 Landscape PDF (297mm x 210mm)
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4',
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();

      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight, undefined, 'FAST');
      
      const fileName = `GCC_Certificate_${certificate.studentName.replace(/\s+/g, '_')}_${certificate.id}.pdf`;
      pdf.save(fileName);
    } catch (err) {
      console.error('Error generating PDF:', err);
      alert("Failed to generate PDF. Please try printing instead.");
    } finally {
      setDownloading(false);
    }
  };

  const handlePrint = async () => {
    const certElement = document.getElementById(`certificate-${certificate.id}`);
    if (!certElement) return;
    
    setDownloading(true);
    try {
      // Capture perfect pixel layout using html2canvas
      const canvas = await html2canvas(certElement, {
        scale: 2.5,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        logging: false,
        onclone: (clonedDoc) => {
          const printContainer = clonedDoc.getElementById(`print-container-${certificate.id}`);
          if (printContainer) {
            printContainer.style.transform = 'none';
          }
        }
      });
      const imgData = canvas.toDataURL('image/png');

      const printWindow = window.open('', '_blank');
      if (!printWindow) {
        alert("Please allow popups to print the certificate.");
        return;
      }
      
      printWindow.document.write(`
        <!DOCTYPE html>
        <html>
          <head>
            <title>Print Certificate - ${certificate.studentName}</title>
            <style>
              @page { size: A4 landscape; margin: 6mm; }
              body { 
                margin: 0; 
                padding: 0;
                display: flex; 
                justify-content: center; 
                align-items: center; 
                height: 100vh;
                background: white;
                box-sizing: border-box;
              }
              img { 
                max-width: 100%; 
                max-height: 100%; 
                object-fit: contain; 
              }
            </style>
          </head>
          <body>
            <img src="${imgData}" onload="setTimeout(() => { window.print(); window.close(); }, 300);" />
          </body>
        </html>
      `);
      printWindow.document.close();
    } catch (err) {
      console.error('Error preparing print:', err);
      alert("Failed to prepare print. Please try downloading instead.");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="flex flex-col items-center w-full max-w-full" ref={containerRef}>
      {/* Scaled Wrapper to perfectly fit screen without scrolling or cutoff */}
      <div 
        id={`print-container-${certificate.id}`}
        className="w-full flex justify-center origin-top transition-transform duration-200" 
        style={{ 
          transform: `scale(${scale})`,
          height: `${scale * 620}px`,
          marginBottom: '20px'
        }}
      >
        {/* Printable / Rendered Certificate Container */}
        <div
          id={`certificate-${certificate.id}`}
          className="relative shrink-0 w-[920px] h-[620px] mx-auto bg-[#fffdf5] dark:bg-slate-900 px-8 py-5 md:px-10 md:py-5 shadow-2xl text-slate-900 dark:text-slate-100 font-serif selection:bg-amber-200 overflow-hidden flex flex-col justify-between border-[8px] border-slate-900"
        style={{
          backgroundImage: `radial-gradient(circle at 50% 50%, rgba(254, 243, 199, 0.35) 0%, rgba(255, 255, 255, 0.98) 75%)`
        }}
      >
        {/* Double Inner Filigree Gold & Navy Lines */}
        <div className="absolute inset-1.5 border-2 border-[#b45309]/60 pointer-events-none" />
        <div className="absolute inset-3 border border-[#1e3a8a]/30 pointer-events-none" />

        {/* Corner Ornaments */}
        <div className="absolute top-2.5 left-2.5 w-8 h-8 md:w-10 md:h-10 border-t-4 border-l-4 border-[#b45309]" />
        <div className="absolute top-2.5 right-2.5 w-8 h-8 md:w-10 md:h-10 border-t-4 border-r-4 border-[#b45309]" />
        <div className="absolute bottom-2.5 left-2.5 w-8 h-8 md:w-10 md:h-10 border-b-4 border-l-4 border-[#b45309]" />
        <div className="absolute bottom-2.5 right-2.5 w-8 h-8 md:w-10 md:h-10 border-b-4 border-r-4 border-[#b45309]" />

        {/* Ultra-Light Center Logo Watermark */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[400px] h-[320px] sm:h-[400px] pointer-events-none z-0 opacity-[0.06] dark:opacity-[0.08] mix-blend-multiply dark:mix-blend-soft-light flex items-center justify-center">
          <img
            src="/logo.jpg"
            alt="GCC Logo Watermark"
            className="w-full h-full object-contain filter grayscale select-none"
          />
        </div>

        {/* Header Grid: Logos & Title */}
        <div className="relative z-10 flex items-center justify-between border-b border-amber-600/30 pb-2 mb-1.5">
          {/* GCC Logo */}
          <div className="flex items-center">
            <img
              src="/logo.png"
              alt="Gupta Computer Class Logo"
              className="h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-16 object-cover rounded-full border border-amber-500/40 shadow-sm"
            />
          </div>

          {/* Center Institution Title */}
          <div className="text-center px-2">
            <h2 className="text-base sm:text-2xl md:text-3xl font-black tracking-wider text-[#0f172a] dark:text-blue-400 font-sans uppercase">
              Gupta Computer Class
            </h2>
            <p className="text-[10px] sm:text-xs text-[#92400e] dark:text-amber-400 font-sans font-bold tracking-wide mt-0.5">
              Govt. of India MSME Registered Vocational Education Centre
            </p>
            <p className="text-[9px] sm:text-[10px] text-slate-600 dark:text-slate-400 font-sans">
              Premier Computer Education & Skill Development Institute
            </p>
          </div>

          {/* MSME Logo */}
          <div className="flex items-center">
            <img
              src="/msme-hd-logo.png"
              alt="MSME Govt India Registered Logo"
              className="h-10 sm:h-12 md:h-14 w-auto object-contain rounded border border-amber-500/40 shadow-sm"
            />
          </div>
        </div>

        {/* Reference & Cert ID Band */}
        <div className="relative z-10 flex flex-wrap justify-between items-center text-[10.5px] sm:text-xs font-sans text-slate-700 dark:text-slate-300 px-1 mb-1.5 gap-2">
          <div className="inline-flex items-center justify-center leading-normal text-center">
            <span className="text-slate-900 dark:text-slate-100 font-bold mr-1 self-center">Ref No:</span>
            <span className="self-center">{certificate.referenceNo}</span>
          </div>
          <div className="inline-flex items-center justify-center leading-normal text-center">
            <span className="text-slate-900 dark:text-slate-100 font-bold mr-1 self-center">Certificate ID:</span>
            <span className="self-center">{certificate.id}</span>
          </div>
        </div>

        {/* Main Certificate Title */}
        <div className="relative z-10 text-center my-1">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold tracking-widest text-[#92400e] dark:text-amber-500 uppercase drop-shadow-sm font-serif leading-normal py-0.5">
            Certificate of Completion
          </h1>
        </div>

        {/* Certificate Body Text */}
        <div className="relative z-10 text-center space-y-2 my-1 px-2">
          <p className="text-xs sm:text-sm italic text-slate-700 dark:text-slate-300">
            Awarded to
          </p>

          {/* Student Name */}
          <div className="py-1 text-center">
            <div className="inline-block px-6">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-[#0f172a] dark:text-blue-200 tracking-wide font-sans m-0">
                {certificate.studentName}
              </h3>
              <div className="w-full h-[1.5px] bg-slate-400 dark:bg-slate-500 mt-2 sm:mt-2.5"></div>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 max-w-2xl mx-auto leading-normal">
            upon successful completion of the curriculum as prescribed by the Institute for
          </p>

          <div className="text-sm sm:text-base md:text-lg font-bold text-[#78350f] dark:text-amber-300 font-sans tracking-wide uppercase">
            {certificate.courseName}
          </div>

          <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-1 text-[11px] sm:text-xs text-slate-700 dark:text-slate-300 font-sans font-medium">
            <span>
              <strong className="text-slate-900 dark:text-slate-100">Course Session:</strong> {certificate.session}
            </span>
            <span>
              <strong className="text-slate-900 dark:text-slate-100">Issue Date:</strong> {certificate.issueDate}
            </span>
            {certificate.grade && (
              <>
                <span>
                  <strong className="text-slate-900 dark:text-slate-100">Grade:</strong>{' '}
                  <span className="text-emerald-700 dark:text-emerald-400 font-bold">{certificate.grade}</span>
                </span>
              </>
            )}
          </div>

          {certificate.roles && (
            <p className="text-[10.5px] sm:text-xs text-slate-600 dark:text-slate-400 italic">
              Responsibilities & Recognition: <span className="font-semibold text-slate-800 dark:text-slate-200">{certificate.roles}</span>
            </p>
          )}
        </div>

        {/* Footer Grid: Dynamic QR Code, Official Stamp, Signature */}
        <div className="relative z-10 grid grid-cols-3 items-end pt-2 border-t border-amber-600/30 mt-2">
          {/* Column 1: Verification QR Code */}
          <div className="flex flex-col items-start gap-0.5 font-sans">
            <div className="bg-white p-1 rounded border border-amber-500/60 shadow">
              <QRCodeSVG value={verifyUrl} size={58} level="H" includeMargin={false} />
            </div>
            <span className="text-[8px] sm:text-[9px] text-slate-600 dark:text-slate-400 font-semibold tracking-tight mt-0.5">
              Scan to Verify Online
            </span>
          </div>

          {/* Column 2: Official GCC Rubber Stamp */}
          <div className="flex justify-center items-center">
            <GCCOfficialStamp className="w-14 h-14 sm:w-18 sm:h-18 md:w-20 md:h-20" />
          </div>

          {/* Column 3: Vikas Kumar Gupta Signature */}
          <div className="flex flex-col items-end text-right font-sans">
            <VikasSirSignature className="w-24 h-7 sm:w-28 sm:h-9 md:w-32 md:h-10" signatureUrl={signatureUrl} />
            <div className="border-t-2 border-slate-900 dark:border-slate-100 pt-0.5 mt-0.5 w-28 sm:w-36 md:w-40 text-center">
              <p className="text-xs sm:text-sm font-bold text-[#0f172a] dark:text-blue-300">
                Vikas Kumar Gupta
              </p>
              <p className="text-[8px] sm:text-[9px] text-amber-800 dark:text-amber-400 font-semibold uppercase tracking-wider">
                Founder & CEO, GCC
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

      {/* Action Buttons for Printing & Download */}
      {showActions && (
        <div className="flex flex-wrap items-center justify-center gap-3 mt-5 print:hidden">
          <button
            onClick={handleDownloadPDF}
            disabled={downloading}
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-800 text-white px-5 py-2.5 rounded-xl font-sans font-extrabold text-xs sm:text-sm shadow-lg transition-all hover:scale-105 active:scale-95 cursor-pointer"
          >
            {downloading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Generating High-Res PDF...</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span>Download High-Res PDF</span>
              </>
            )}
          </button>

          <button
            onClick={handlePrint}
            className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white px-5 py-2.5 rounded-xl font-sans font-semibold text-xs sm:text-sm shadow-md transition-all hover:scale-105 active:scale-95 cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Print Certificate</span>
          </button>
        </div>
      )}
    </div>
  );
};

