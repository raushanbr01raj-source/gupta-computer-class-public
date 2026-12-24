import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send, 
  CheckCircle2, 
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { instituteInfo, coursesData } from '../../data/instituteData';
import type { ContactFormData } from '../../types';
import { notifyAdmin, notifyUser } from '../../services/emailService';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    phone: '',
    email: '',
    course: '',
    message: ''
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.name.trim() || !formData.phone.trim() || !formData.email.trim()) {
      setErrorMessage('Please provide your name, email, and contact phone number.');
      setStatus('error');
      return;
    }

    if (formData.phone.trim().length < 10) {
      setErrorMessage('Please enter a valid 10-digit mobile number.');
      setStatus('error');
      return;
    }

    setStatus('submitting');

    try {
      await notifyAdmin(formData);
      // Send confirmation email to the user
      await notifyUser(formData);

      setStatus('success');
      setFormData({ name: '', phone: '', email: '', course: '', message: '' });
      setTimeout(() => setStatus('idle'), 6000);
    } catch (err: any) {
      setErrorMessage(err.message || "Failed to send request. Please try again.");
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-12 bg-white dark:bg-black border-t border-slate-200 dark:border-white/5 transition-colors duration-300 relative overflow-hidden">
      
      {/* Glow */}
      <div className="absolute top-1/4 left-0 w-[400px] h-[400px] bg-red-800/5 dark:bg-[#facc15]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Contact Details */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="lg:col-span-5 space-y-6"
          >
            
            <div className="p-6 rounded-3xl bg-slate-50 dark:bg-black/60 dark:backdrop-blur-xl border border-slate-200 dark:border-white/10 shadow-xl dark:shadow-[0_0_30px_rgba(34,197,94,0.1)] space-y-5 group hover:border-red-700/30 dark:hover:border-[#22c55e]/30 transition-all">
              
              <div className="border-b border-slate-200 dark:border-white/10 pb-4">
                <h3 className="text-2xl font-black text-slate-900 dark:text-white">{instituteInfo.name}</h3>
                <p className="text-xs text-red-800 dark:text-[#facc15] font-bold mt-0.5">Premier Computer Education Institute</p>
              </div>

              {/* Exact User Address */}
              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-2xl bg-indigo-100 dark:bg-white/5 text-red-800 dark:text-[#facc15] border border-red-200 dark:border-white/10 shrink-0 group-hover:scale-110 transition-transform">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Campus Address</h4>
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-200 mt-1 leading-relaxed">
                    {instituteInfo.address}
                  </p>
                </div>
              </div>

              {/* Exact User Phone */}
              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-2xl bg-emerald-100 dark:bg-white/5 text-emerald-700 dark:text-neon-green border border-emerald-200 dark:border-white/10 shrink-0 group-hover:scale-110 transition-transform">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Direct Admission Helpline</h4>
                  <div className="text-base font-black text-slate-900 dark:text-white mt-1">
                    <a href={`tel:${instituteInfo.rawPhone}`} className="text-red-800 dark:text-[#facc15] hover:underline">
                      {instituteInfo.phonePrimary}
                    </a>
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-2xl bg-cyan-100 dark:bg-white/5 text-cyan-700 dark:text-[#22c55e] border border-cyan-200 dark:border-white/10 shrink-0 group-hover:scale-110 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Email Inquiry</h4>
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-300 mt-1">
                    <a href={`mailto:${instituteInfo.email}`} className="hover:text-red-800 dark:hover:text-[#22c55e] transition-colors">
                      {instituteInfo.email}
                    </a>
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4 pt-2 border-t border-slate-200 dark:border-white/10">
                <div className="p-2.5 rounded-2xl bg-amber-100 dark:bg-white/5 text-amber-700 dark:text-white border border-amber-200 dark:border-white/10 shrink-0 group-hover:scale-110 transition-transform">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Class Timings</h4>
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-200 mt-1">{instituteInfo.openingHours}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{instituteInfo.sundayHours}</p>
                </div>
              </div>

            </div>

            {/* Google Maps Card */}
            <div className="rounded-3xl bg-slate-50 dark:bg-black/40 dark:backdrop-blur-md border border-slate-200 dark:border-white/10 overflow-hidden shadow-xl p-4 hover:border-red-500/30 dark:hover:border-[#facc15]/30 transition-all">
              <div className="flex items-center justify-between mb-3 px-2">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-300 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-red-800 dark:text-[#facc15]" />
                  <span>Google Maps Location</span>
                </span>
                <span className="text-[11px] font-mono text-slate-500">Rohini Phase 2</span>
              </div>

              <div 
                className="relative h-40 rounded-2xl border border-slate-200 dark:border-white/10 flex flex-col items-center justify-center p-4 text-center overflow-hidden"
                style={{
                  backgroundImage: 'url("https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=800&q=80")',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              >
                <div className="absolute inset-0 bg-white/80 dark:bg-black/80 backdrop-blur-[2px]" />
                
                <div className="relative z-10 space-y-2">
                  <div className="w-10 h-10 mx-auto rounded-full bg-indigo-100 dark:bg-white/10 border border-indigo-300 dark:border-white/20 flex items-center justify-center text-red-800 dark:text-[#facc15] shadow-md animate-bounce">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <h5 className="text-xs font-bold text-slate-900 dark:text-white">{instituteInfo.name} Campus</h5>
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href={`https://maps.google.com/?q=${encodeURIComponent(instituteInfo.name + ' ' + instituteInfo.address)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 mt-2 rounded-lg bg-red-800 hover:bg-red-700 dark:bg-[#facc15] dark:hover:bg-[#00d0dd] text-white dark:text-black text-xs font-bold transition-colors shadow dark:shadow-[0_0_10px_rgba(250,204,21,0.4)]"
                  >
                    <span>Open Directions</span>
                  </motion.a>
                </div>
              </div>
            </div>

          </motion.div>

          {/* Right Column: Inquiry Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="lg:col-span-7"
          >
            <div className="p-6 sm:p-8 rounded-3xl bg-slate-50 dark:bg-black/60 dark:backdrop-blur-xl border border-slate-200 dark:border-white/10 shadow-xl dark:shadow-[0_0_30px_rgba(250,204,21,0.1)] space-y-5">
              
              <div>
                <h3 className="text-2xl font-black text-slate-900 dark:text-white">Send Us a Direct Message</h3>
              </div>

              {/* Status Notifications */}
              <AnimatePresence>
                {status === 'success' && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-[#22c55e]/30 text-emerald-800 dark:text-[#22c55e] text-xs sm:text-sm flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-red-800 dark:text-[#22c55e] shrink-0 mt-0.5" />
                    <div>
                      <h5 className="font-bold">Message Sent Successfully!</h5>
                      <p className="mt-0.5">Thank you for reaching out. The Gupta Computer Class admissions team will call you shortly.</p>
                    </div>
                  </motion.div>
                )}

                {status === 'error' && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-500/30 text-rose-800 dark:text-rose-400 text-xs sm:text-sm flex items-start gap-3"
                  >
                    <AlertCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                    <div>
                      <h5 className="font-bold">Incomplete Information</h5>
                      <p className="mt-0.5">{errorMessage}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* Name */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                    Your Full Name <span className="text-rose-500 dark:text-rose-400">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                    className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-black/50 border border-slate-300 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 focus:outline-none focus:border-red-700 dark:focus:border-amber-400 focus:ring-1 focus:ring-red-700 dark:focus:ring-amber-400 text-sm transition-all shadow-sm"
                  />
                </div>

                {/* Phone & Email Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                      Mobile Number <span className="text-rose-500 dark:text-rose-400">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="10 digit mobile number"
                      required
                      className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-black/50 border border-slate-300 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 focus:outline-none focus:border-red-700 dark:focus:border-amber-400 focus:ring-1 focus:ring-red-700 dark:focus:ring-amber-400 text-sm transition-all shadow-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                      Email Address <span className="text-rose-500 dark:text-rose-400">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@example.com"
                      required
                      className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-black/50 border border-slate-300 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 focus:outline-none focus:border-red-700 dark:focus:border-amber-400 focus:ring-1 focus:ring-red-700 dark:focus:ring-amber-400 text-sm transition-all shadow-sm"
                    />
                  </div>
                </div>

                {/* Course Selection */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                    Interested Course
                  </label>
                  <select
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-black/50 border border-slate-300 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-red-700 dark:focus:border-amber-400 focus:ring-1 focus:ring-red-700 dark:focus:ring-amber-400 text-sm transition-all shadow-sm"
                  >
                    <option value="" className="dark:bg-black">Select a Course (Optional)</option>
                    {coursesData.map(c => (
                      <option key={c.id} value={c.name} className="dark:bg-black">{c.name}</option>
                    ))}
                    <option value="Other" className="dark:bg-black font-bold">Other / Not Sure Yet</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                    Your Message
                  </label>
                  <textarea
                    name="message"
                    rows={3}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-black/50 border border-slate-300 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 focus:outline-none focus:border-red-700 dark:focus:border-amber-400 focus:ring-1 focus:ring-red-700 dark:focus:ring-amber-400 text-sm transition-all resize-none shadow-sm"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full py-3 rounded-xl bg-red-800 hover:bg-red-700 dark:bg-[#facc15] dark:hover:bg-amber-400 text-white dark:text-black font-extrabold text-sm shadow-xl shadow-red-800/30 dark:shadow-[0_0_15px_rgba(250,204,21,0.4)] transition-all flex items-center justify-center gap-2 disabled:opacity-50 mt-2 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Send className="w-4 h-4" />
                  <span>{status === 'submitting' ? 'Sending Message...' : 'Submit Query'}</span>
                </button>

              </form>

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
