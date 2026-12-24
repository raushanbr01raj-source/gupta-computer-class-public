import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';
import { coursesData } from '../../data/instituteData';
import { academicBatchesData } from '../../data/academicData';
import type { EnrollmentFormData } from '../../types';
import { notifyAdmin, notifyUser } from '../../services/emailService';

interface EnrollmentModalProps {
  isOpen: boolean;
  initialCourseId?: string;
  onClose: () => void;
}

export const EnrollmentModal: React.FC<EnrollmentModalProps> = ({ isOpen, initialCourseId, onClose }) => {
  const getInitialCourse = (id?: string) => {
    if (!id) return coursesData[0].name;
    const academicMatch = academicBatchesData.find(a => a.id === id);
    if (academicMatch) return academicMatch.title;
    const computerMatch = coursesData.find(c => c.id === id);
    if (computerMatch) return computerMatch.name;
    return coursesData[0].name;
  };

  const [formData, setFormData] = useState<Partial<EnrollmentFormData> & { botField?: string }>({
    name: '',
    phone: '',
    email: '',
    course: getInitialCourse(initialCourseId),
    botField: '',
  });

  useEffect(() => {
    if (initialCourseId) {
      setFormData(prev => ({ ...prev, course: getInitialCourse(initialCourseId) }));
    }
  }, [initialCourseId]);

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name?.trim() || !formData.phone?.trim() || !formData.email?.trim()) {
      setError('Please provide your name, email, and 10-digit mobile number.');
      return;
    }

    if (formData.phone.trim().length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    setError('');
    setIsSubmitting(true);

    try {
      // Data matches what emailService expects
      const submissionData = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        course: formData.course,
        botField: formData.botField // included for honeypot check
      };

      // Send admin notification
      await notifyAdmin(submissionData);
      // Send confirmation email to the user
      await notifyUser(submissionData);

      setSubmitted(true);
    } catch (err: any) {
      setError(err.message || "Failed to send request. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 dark:bg-slate-950/80 bg-slate-900/60 backdrop-blur-sm overflow-y-auto animate-fade-in">
      <div 
        className="relative w-full max-w-md rounded-2xl dark:bg-slate-900 bg-white shadow-2xl overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="pt-8 pb-4 px-6 flex items-start justify-between">
          <div>
            <h3 className="text-2xl font-extrabold dark:text-white text-slate-900 tracking-tight">
              Secure Your Seat Today
            </h3>
          </div>
          <button
            onClick={handleResetAndClose}
            className="p-2 rounded-full dark:bg-slate-800 bg-slate-100 dark:text-slate-400 text-slate-500 hover:text-red-700 transition-colors -mt-2 -mr-2"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="px-6 pb-8 space-y-6">
          
          {submitted ? (
            <div className="text-center py-4 space-y-4 animate-fade-in">
              <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <h4 className="text-xl font-bold dark:text-white text-slate-900">Request Received!</h4>
                <p className="text-sm dark:text-slate-400 text-slate-600 max-w-sm mx-auto leading-relaxed">
                  Thank you <strong className="dark:text-white text-slate-900">{formData.name}</strong>. Our career counselor will call you shortly on <strong>{formData.phone}</strong>.
                </p>
              </div>

              <button
                onClick={handleResetAndClose}
                className="w-full py-3 mt-4 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-white text-slate-900 font-bold text-sm transition-all"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {error && (
                <div className="p-3 rounded-lg bg-red-50 dark:bg-red-500/10 text-red-600 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Honeypot Field for Bot Protection */}
              <input
                type="text"
                name="botField"
                value={formData.botField}
                onChange={handleChange}
                style={{ display: 'none' }}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              {/* Course Selection */}
              <div>
                <label className="block text-[13px] font-semibold dark:text-slate-300 text-slate-700 mb-1.5">
                  Which course are you interested in? <span className="text-red-500">*</span>
                </label>
                <select
                  name="course"
                  value={formData.course}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl dark:bg-slate-950 bg-slate-50 border dark:border-slate-800 border-slate-200 dark:text-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-red-700/50 focus:border-red-700 text-sm transition-all shadow-sm"
                >
                  <optgroup label="✨ Academic Batches (Online + Offline)">
                    {academicBatchesData.map(a => (
                      <option key={a.id} value={a.title}>{a.title} — Online + Offline</option>
                    ))}
                  </optgroup>
                  <optgroup label="💻 Computer & IT Courses">
                    {coursesData.map(c => (
                      <option key={c.id} value={c.name}>{c.name} — {c.duration}</option>
                    ))}
                  </optgroup>
                  <option value="Other">Other / Not Sure Yet</option>
                </select>
              </div>

              {/* Student Name */}
              <div>
                <label className="block text-[13px] font-semibold dark:text-slate-300 text-slate-700 mb-1.5">
                  Your Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Rahul Kumar"
                  required
                  className="w-full px-4 py-3 rounded-xl dark:bg-slate-950 bg-slate-50 border dark:border-slate-800 border-slate-200 dark:text-white text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-700/50 focus:border-red-700 text-sm transition-all shadow-sm"
                />
              </div>

              {/* Email Address */}
              <div>
                <label className="block text-[13px] font-semibold dark:text-slate-300 text-slate-700 mb-1.5">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. rahul@example.com"
                  required
                  className="w-full px-4 py-3 rounded-xl dark:bg-slate-950 bg-slate-50 border dark:border-slate-800 border-slate-200 dark:text-white text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-700/50 focus:border-red-700 text-sm transition-all shadow-sm"
                />
              </div>

              {/* Mobile */}
              <div>
                <label className="block text-[13px] font-semibold dark:text-slate-300 text-slate-700 mb-1.5">
                  WhatsApp / Mobile Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="10 digit number"
                  required
                  className="w-full px-4 py-3 rounded-xl dark:bg-slate-950 bg-slate-50 border dark:border-slate-800 border-slate-200 dark:text-white text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-700/50 focus:border-red-700 text-sm transition-all shadow-sm"
                />
              </div>

              {/* Submit */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-xl bg-red-800 dark:bg-[#facc15] hover:bg-red-700 dark:hover:bg-[#fef08a] disabled:opacity-70 text-white dark:text-black font-bold text-sm shadow-lg shadow-red-800/20 dark:shadow-[#facc15]/20 transition-all flex items-center justify-center gap-2 group"
                >
                  <span>{isSubmitting ? 'Sending Request...' : 'Secure My Seat'}</span>
                  {!isSubmitting && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
                </button>
                <p className="text-[11px] text-center mt-3 text-slate-500 dark:text-slate-400">
                  By submitting, you agree to receive course updates via WhatsApp.
                </p>
              </div>

            </form>
          )}

        </div>

      </div>
    </div>
  );
};
