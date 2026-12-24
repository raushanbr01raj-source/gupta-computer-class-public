import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import type { Certificate } from '../types';
import { certificateService } from '../services/certificateService';
import { CertificateTemplate } from '../components/certificate/CertificateTemplate';
import { CheckCircle2, XCircle, ShieldCheck, ArrowLeft, Building2, Calendar, FileText, Award, UserCheck } from 'lucide-react';

export const VerifyCertificate: React.FC = () => {
  const { certId } = useParams<{ certId: string }>();
  const [certificate, setCertificate] = useState<Certificate | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function loadCert() {
      if (!certId) {
        setLoading(false);
        setError(true);
        return;
      }

      setLoading(true);
      setError(false);
      try {
        const found = await certificateService.getCertificateById(certId);
        if (found) {
          setCertificate(found);
        } else {
          setError(true);
        }
      } catch (err) {
        console.error('Error verifying certificate:', err);
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    loadCert();
  }, [certId]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-12 px-4 sm:px-6 lg:px-8 pt-28">
      <div className="max-w-4xl mx-auto">
        {/* Header Breadcrumb */}
        <div className="mb-6 flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 font-medium transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-1" /> Back to Home
          </Link>
          <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            Official Verification Portal
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl p-12 text-center border border-slate-200 dark:border-slate-800">
            <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Verifying Certificate Credentials...
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Checking official Gupta Computer Class registry for Certificate ID: <span className="font-mono">{certId}</span>
            </p>
          </div>
        )}

        {/* Invalid / Not Found State */}
        {!loading && (error || !certificate) && (
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl p-8 border-2 border-red-500/30 text-center space-y-4">
            <div className="w-16 h-16 bg-red-100 dark:bg-red-950/60 text-red-600 dark:text-red-400 rounded-full flex items-center justify-center mx-auto">
              <XCircle className="w-10 h-10" />
            </div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-slate-100">
              Certificate Not Found or Invalid
            </h2>
            <p className="text-slate-600 dark:text-slate-300 max-w-md mx-auto text-sm leading-relaxed">
              We could not find any active certificate matching ID <span className="font-mono font-bold text-red-600">{certId}</span> in our official database.
            </p>

            <div className="bg-amber-50 dark:bg-amber-950/40 p-4 rounded-xl border border-amber-200 dark:border-amber-800 text-left max-w-lg mx-auto text-xs text-amber-900 dark:text-amber-200 space-y-1">
              <p className="font-bold">Need Help Verifying?</p>
              <p>Please re-check the Certificate ID or contact Gupta Computer Class directly:</p>
              <p>📍 Main Campus: Gupta Computer Class, Bihar</p>
              <p>📞 Phone: +91 91225 56667 / Official Support</p>
            </div>
          </div>
        )}

        {/* Valid Verified Certificate State */}
        {!loading && certificate && certificate.status === 'valid' && (
          <div className="space-y-8">
            {/* Status Banner */}
            <div className="bg-emerald-500/10 border-2 border-emerald-500/40 rounded-2xl p-6 md:p-8 backdrop-blur-md shadow-lg">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-emerald-500 text-white rounded-full flex items-center justify-center shadow-lg shrink-0">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="bg-emerald-600 text-white text-[10px] uppercase font-bold tracking-widest px-2.5 py-0.5 rounded-full">
                        Verified & Authentic
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                        ID: {certificate.id}
                      </span>
                    </div>
                    <h2 className="text-xl md:text-2xl font-black text-slate-900 dark:text-slate-100 mt-1">
                      Official Certificate Issued by Gupta Computer Class
                    </h2>
                    <p className="text-xs text-emerald-800 dark:text-emerald-300 font-medium">
                      MSME Govt. Recognized Institution
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Details Grid */}
              <div className="grid grid-[#12] grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-emerald-500/20 text-slate-800 dark:text-slate-200">
                <div className="space-y-0.5">
                  <span className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold flex items-center gap-1">
                    <UserCheck className="w-3.5 h-3.5 text-blue-600" /> Student Name
                  </span>
                  <p className="font-bold text-sm text-slate-900 dark:text-slate-100 truncate">{certificate.studentName}</p>
                </div>

                <div className="space-y-0.5">
                  <span className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold flex items-center gap-1">
                    <Award className="w-3.5 h-3.5 text-amber-600" /> Course Name
                  </span>
                  <p className="font-bold text-sm text-slate-900 dark:text-slate-100 truncate">{certificate.courseName}</p>
                </div>

                <div className="space-y-0.5">
                  <span className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-emerald-600" /> Issue Date
                  </span>
                  <p className="font-bold text-sm text-slate-900 dark:text-slate-100">{certificate.issueDate}</p>
                </div>

                <div className="space-y-0.5">
                  <span className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold flex items-center gap-1">
                    <FileText className="w-3.5 h-3.5 text-purple-600" /> Ref Number
                  </span>
                  <p className="font-bold text-sm text-slate-900 dark:text-slate-100 truncate">{certificate.referenceNo}</p>
                </div>
              </div>
            </div>

            {/* Certificate Preview */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl p-4 md:p-8 border border-slate-200 dark:border-slate-800">
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-6 flex items-center gap-2">
                <Building2 className="w-5 h-5 text-blue-600" /> Verified Certificate Record Preview
              </h3>

              <CertificateTemplate certificate={certificate} showActions={true} />
            </div>
          </div>
        )}

        {/* Revoked State */}
        {!loading && certificate && certificate.status === 'revoked' && (
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl p-8 border-2 border-amber-500/40 text-center space-y-4">
            <div className="w-16 h-16 bg-amber-100 dark:bg-amber-950/60 text-amber-600 rounded-full flex items-center justify-center mx-auto">
              <XCircle className="w-10 h-10" />
            </div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-slate-100">
              Certificate Has Been Revoked
            </h2>
            <p className="text-slate-600 dark:text-slate-300 max-w-md mx-auto text-sm">
              This certificate (<span className="font-mono font-bold">{certificate.id}</span>) was previously issued to <strong className="text-slate-900 dark:text-slate-100">{certificate.studentName}</strong> but has been marked as revoked by the institution.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
