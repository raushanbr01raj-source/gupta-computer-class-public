import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, KeyRound, ShieldAlert, ArrowLeft, Mail, CheckCircle, X, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export const AdminLogin: React.FC = () => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Forgot Password State
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotStep, setForgotStep] = useState<'email' | 'otp' | 'new-password'>('email');
  const [otp, setOtp] = useState('');
  const [userOtp, setUserOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [forgotError, setForgotError] = useState('');
  const [forgotSuccess, setForgotSuccess] = useState('');
  const [isSending, setIsSending] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const defaultPassword = import.meta.env.VITE_ADMIN_PASSCODE || 'demo1234';
    const savedPassword = localStorage.getItem('gcc_admin_password') || defaultPassword;
    
    // Admin passcode check (configure VITE_ADMIN_PASSCODE in .env)
    if (password === savedPassword) {
      sessionStorage.setItem('gcc_admin_auth', 'true');
      navigate('/admin/dashboard');
    } else {
      setError('Invalid Administrator Passcode. Please try again.');
    }
  };

  const handleSendOtp = async () => {
    setIsSending(true);
    setForgotError('');
    setForgotSuccess('');

    try {
      const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();
      setOtp(generatedOtp);

      const html = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
          <h2 style="color: #3b82f6;">GCC Admin Password Reset</h2>
          <p>You requested a password reset for the Gupta Computer Class Admin Portal.</p>
          <p>Your One-Time Password (OTP) is:</p>
          <h1 style="font-size: 36px; letter-spacing: 5px; color: #f59e0b; background: #fffbeb; padding: 10px 20px; border-radius: 8px; text-align: center;">${generatedOtp}</h1>
          <p>If you did not request this, please ignore this email.</p>
        </div>
      `;

      const adminEmail = import.meta.env.VITE_ADMIN_EMAIL || 'admin@example.com';
      const res = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          to: adminEmail,
          subject: 'GCC Admin Portal - Password Reset OTP',
          html: html,
        }),
      });

      if (res.ok) {
        setForgotSuccess(`OTP has been sent to ${adminEmail}`);
        setTimeout(() => {
          setForgotSuccess('');
          setForgotStep('otp');
        }, 2000);
      } else {
        const data = await res.json();
        setForgotError(data.message || 'Failed to send OTP. Please try again later.');
      }
    } catch (err: any) {
      setForgotError(err.message || 'Network error. Could not send OTP.');
    } finally {
      setIsSending(false);
    }
  };

  const handleVerifyOtp = () => {
    setForgotError('');
    if (userOtp === otp) {
      setForgotSuccess('OTP Verified!');
      setTimeout(() => {
        setForgotSuccess('');
        setForgotStep('new-password');
      }, 1000);
    } else {
      setForgotError('Invalid OTP. Please try again.');
    }
  };

  const handleSetNewPassword = () => {
    setForgotError('');
    if (newPassword !== confirmPassword) {
      setForgotError('Passwords do not match.');
      return;
    }
    if (newPassword.length < 6) {
      setForgotError('Password must be at least 6 characters long.');
      return;
    }

    localStorage.setItem('gcc_admin_password', newPassword);
    setForgotSuccess('Password successfully reset!');
    setTimeout(() => {
      setShowForgotModal(false);
      setForgotStep('email');
      setOtp('');
      setUserOtp('');
      setNewPassword('');
      setConfirmPassword('');
      setForgotSuccess('');
      setPassword(''); // clear login password field
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-slate-900 p-8 rounded-2xl border border-slate-800 shadow-2xl relative overflow-hidden">
        {/* Decorative Top Accent Bar */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-amber-500 via-blue-600 to-amber-500" />

        <div className="text-center">
          <Link to="/" className="inline-flex items-center text-xs text-slate-400 hover:text-white mb-4">
            <ArrowLeft className="w-3.5 h-3.5 mr-1" /> Back to Website
          </Link>
          <div className="w-16 h-16 bg-blue-600/20 text-blue-500 border border-blue-500/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Lock className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-black text-white tracking-wide">
            GCC Admin Access
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Gupta Computer Class • Certificate Management System
          </p>
        </div>

        {error && (
          <div className="bg-red-950/60 border border-red-500/50 rounded-xl p-3.5 text-xs text-red-300 flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 shrink-0 text-red-400" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Administrator Passcode
            </label>
            <div className="relative">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter passcode"
                required
                autoComplete="new-password"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all pl-10"
              />
              <KeyRound className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-bold py-3 px-4 rounded-xl text-sm transition-all shadow-lg hover:shadow-amber-500/20 active:scale-95"
            >
              Access Admin Dashboard
            </button>

            <button
              type="button"
              onClick={() => {
                setShowForgotModal(true);
                setForgotStep('email');
                setForgotError('');
                setForgotSuccess('');
              }}
              className="text-xs text-slate-400 hover:text-amber-500 transition-colors self-center"
            >
              Forgot Password?
            </button>
          </div>
        </form>
      </div>

      {/* FORGOT PASSWORD MODAL */}
      {showForgotModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-sm w-full p-6 shadow-2xl relative">
            <button
              onClick={() => setShowForgotModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X className="w-6 h-6" />
            </button>

            <h2 className="text-lg font-black text-white mb-6 flex items-center gap-2">
              <Lock className="w-5 h-5 text-amber-500" /> Reset Password
            </h2>

            {forgotError && (
              <div className="mb-4 bg-red-950/60 border border-red-500/50 rounded-xl p-3 text-xs text-red-300 flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>{forgotError}</span>
              </div>
            )}

            {forgotSuccess && (
              <div className="mb-4 bg-emerald-950/60 border border-emerald-500/50 rounded-xl p-3 text-xs text-emerald-300 flex items-center gap-2">
                <CheckCircle className="w-4 h-4 shrink-0" />
                <span>{forgotSuccess}</span>
              </div>
            )}

            {forgotStep === 'email' && (
              <div className="space-y-4">
                <p className="text-xs text-slate-400">
                  An OTP will be sent to the administrator's registered email address.
                </p>
                <button
                  onClick={handleSendOtp}
                  disabled={isSending}
                  className="w-full bg-amber-500 hover:bg-amber-600 disabled:bg-amber-500/50 disabled:cursor-not-allowed text-slate-950 font-bold py-2.5 px-4 rounded-xl text-sm transition-all flex items-center justify-center gap-2"
                >
                  {isSending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Mail className="w-4 h-4" />}
                  {isSending ? 'Sending OTP...' : 'Send OTP via Email'}
                </button>
              </div>
            )}

            {forgotStep === 'otp' && (
              <div className="space-y-4">
                <p className="text-xs text-slate-400">
                  Please enter the 6-digit OTP sent to your email.
                </p>
                <div>
                  <input
                    type="text"
                    value={userOtp}
                    onChange={(e) => setUserOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    placeholder="Enter 6-digit OTP"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-center tracking-[0.5em] text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
                <button
                  onClick={handleVerifyOtp}
                  className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-2.5 px-4 rounded-xl text-sm transition-all"
                >
                  Verify OTP
                </button>
                <button
                  onClick={handleSendOtp}
                  disabled={isSending}
                  className="w-full text-xs text-slate-400 hover:text-white"
                >
                  {isSending ? 'Resending...' : 'Resend OTP'}
                </button>
              </div>
            )}

            {forgotStep === 'new-password' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                    New Password
                  </label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                    Confirm New Password
                  </label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
                <button
                  onClick={handleSetNewPassword}
                  className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold py-2.5 px-4 rounded-xl text-sm transition-all"
                >
                  Save New Password
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
