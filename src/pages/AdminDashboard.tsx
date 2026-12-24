import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Certificate } from '../types';
import { certificateService } from '../services/certificateService';
import { isSupabaseConfigured } from '../services/supabase';
import { CertificateTemplate } from '../components/certificate/CertificateTemplate';
import { PlusCircle, Search, LogOut, CheckCircle, AlertTriangle, Trash2, Eye, ExternalLink, ShieldCheck, Database, RefreshCw, X, KeyRound } from 'lucide-react';

const COMMON_COURSES = [
  'Advanced Diploma in Computer Applications (ADCA)',
  'Diploma in Computer Applications (DCA)',
  'Tally Prime with GST & Financial Accounting',
  'Data Science & Analytics Certification',
  'Full Stack Web Development Diploma',
  'Basic Computer Course (BCC / CCC)',
  'Graphic Designing & DTP Specialist',
  'Python Programming & AI Basics',
];

export const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [previewCert, setPreviewCert] = useState<Certificate | null>(null);

  // Change Password state
  const [showChangePasswordModal, setShowChangePasswordModal] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState('');

  // Form fields for new certificate
  const [studentName, setStudentName] = useState('');
  const [courseName, setCourseName] = useState(COMMON_COURSES[0]);
  const [customCourse, setCustomCourse] = useState('');
  const [customId, setCustomId] = useState('');
  const [customRefNo, setCustomRefNo] = useState('');
  const [session, setSession] = useState('2025-2026');
  const [issueDate, setIssueDate] = useState(
    new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
  );
  const [grade, setGrade] = useState('A+ (Distinction)');
  const [roles, setRoles] = useState('');

  // Check auth on load
  useEffect(() => {
    const isAuth = sessionStorage.getItem('gcc_admin_auth');
    if (!isAuth) {
      navigate('/admin/login');
      return;
    }
    loadCertificates();
  }, [navigate]);

  const loadCertificates = async () => {
    setLoading(true);
    try {
      const data = await certificateService.getAllCertificates();
      setCertificates(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('gcc_admin_auth');
    navigate('/admin/login');
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError('');
    setPasswordSuccess('');

    const defaultPassword = import.meta.env.VITE_ADMIN_PASSCODE || 'demo1234';
    const savedPassword = localStorage.getItem('gcc_admin_password') || defaultPassword;

    if (currentPassword !== savedPassword) {
      setPasswordError('Current password is incorrect.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError('New passwords do not match.');
      return;
    }

    if (newPassword.length < 6) {
      setPasswordError('Password must be at least 6 characters long.');
      return;
    }

    localStorage.setItem('gcc_admin_password', newPassword);
    setPasswordSuccess('Password successfully updated!');
    setTimeout(() => {
      setShowChangePasswordModal(false);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setPasswordSuccess('');
    }, 2000);
  };

  const handleCreateCertificate = async (e: React.FormEvent) => {
    e.preventDefault();
    const selectedCourse = courseName === 'Custom' ? customCourse : courseName;

    if (!studentName || !selectedCourse) {
      alert('Please fill in Student Name and Course Name.');
      return;
    }

    const created = await certificateService.createCertificate({
      studentName,
      courseName: selectedCourse,
      session,
      issueDate,
      grade,
      roles,
      customId: customId.trim() || undefined,
      customRefNo: customRefNo.trim() || undefined,
    });

    setShowCreateModal(false);
    // Reset form
    setStudentName('');
    setCustomId('');
    setCustomRefNo('');
    setRoles('');
    await loadCertificates();
    setPreviewCert(created);
  };

  const handleToggleStatus = async (id: string, currentStatus: 'valid' | 'revoked') => {
    const newStatus = currentStatus === 'valid' ? 'revoked' : 'valid';
    if (confirm(`Are you sure you want to change certificate ${id} status to ${newStatus}?`)) {
      await certificateService.toggleStatus(id, newStatus);
      await loadCertificates();
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm(`Are you sure you want to PERMANENTLY DELETE certificate ${id}?`)) {
      await certificateService.deleteCertificate(id);
      await loadCertificates();
    }
  };

  const filteredCerts = certificates.filter(
    (c) =>
      c.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.courseName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.referenceNo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Admin Header Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-amber-500/20 text-amber-400 border border-amber-500/30 rounded-xl flex items-center justify-center font-bold">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-white tracking-wide">
                GCC Certificate Portal Dashboard
              </h1>
              <p className="text-xs text-slate-400">
                Gupta Computer Class • Manage, Issue & Verify Student Certificates
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Database indicator */}
            <div className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 ${
              isSupabaseConfigured
                ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300'
                : 'bg-amber-950/60 border-amber-500/40 text-amber-300'
            }`}>
              <Database className="w-3.5 h-3.5" />
              <span>{isSupabaseConfigured ? 'Supabase Live Sync' : 'Local Storage Mode'}</span>
            </div>

            <button
              onClick={() => setShowCreateModal(true)}
              className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-bold px-4 py-2 rounded-xl text-sm flex items-center gap-2 shadow-lg hover:shadow-amber-500/20 transition-all active:scale-95"
            >
              <PlusCircle className="w-4 h-4" /> Issue New Certificate
            </button>

            <button
              onClick={() => setShowChangePasswordModal(true)}
              className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-3.5 py-2 rounded-xl text-sm font-semibold flex items-center gap-1.5 transition-colors"
            >
              <KeyRound className="w-4 h-4" /> Change Password
            </button>

            <button
              onClick={handleLogout}
              className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-3.5 py-2 rounded-xl text-sm font-semibold flex items-center gap-1.5 transition-colors"
            >
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        </div>

        {/* Search & Statistics Bar */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-3 bg-slate-900 border border-slate-800 p-4 rounded-xl flex items-center gap-3">
            <Search className="w-5 h-5 text-slate-500 shrink-0" />
            <input
              type="text"
              placeholder="Search certificates by Student Name, Cert ID, Ref No, or Course..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
            />
            {searchTerm && (
              <button onClick={() => setSearchTerm('')} className="text-slate-400 hover:text-white text-xs">
                Clear
              </button>
            )}
          </div>

          <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex items-center justify-between">
            <div>
              <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Total Certificates</p>
              <p className="text-2xl font-black text-amber-400">{certificates.length}</p>
            </div>
            <button
              onClick={loadCertificates}
              title="Refresh"
              className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Certificates Table */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-300">
              <thead className="bg-slate-950 text-xs uppercase font-bold text-slate-400 border-b border-slate-800">
                <tr>
                  <th className="py-4 px-4">Certificate ID & Ref</th>
                  <th className="py-4 px-4">Student Name</th>
                  <th className="py-4 px-4">Course & Session</th>
                  <th className="py-4 px-4">Issue Date</th>
                  <th className="py-4 px-4">Status</th>
                  <th className="py-4 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {loading ? (
                  <tr>
                    <td colSpan={6} className="text-center py-12 text-slate-500">
                      Loading certificate database...
                    </td>
                  </tr>
                ) : filteredCerts.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center py-12 text-slate-500">
                      No certificates found matching criteria.
                    </td>
                  </tr>
                ) : (
                  filteredCerts.map((cert) => (
                    <tr key={cert.id} className="hover:bg-slate-800/40 transition-colors">
                      <td className="py-4 px-4">
                        <div className="font-mono font-bold text-amber-400 text-xs">{cert.id}</div>
                        <div className="text-[11px] text-slate-500">{cert.referenceNo}</div>
                      </td>
                      <td className="py-4 px-4 font-bold text-white">
                        {cert.studentName}
                        {cert.grade && (
                          <div className="text-[10px] text-emerald-400 font-normal">{cert.grade}</div>
                        )}
                      </td>
                      <td className="py-4 px-4">
                        <div className="font-medium text-slate-200">{cert.courseName}</div>
                        <div className="text-[11px] text-slate-500">Session: {cert.session}</div>
                      </td>
                      <td className="py-4 px-4 text-xs text-slate-400">{cert.issueDate}</td>
                      <td className="py-4 px-4">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase ${
                            cert.status === 'valid'
                              ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-500/30'
                              : 'bg-red-950/80 text-red-400 border border-red-500/30'
                          }`}
                        >
                          {cert.status === 'valid' ? (
                            <>
                              <CheckCircle className="w-3 h-3" /> Valid
                            </>
                          ) : (
                            <>
                              <AlertTriangle className="w-3 h-3" /> Revoked
                            </>
                          )}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          {/* Preview / Print */}
                          <button
                            onClick={() => setPreviewCert(cert)}
                            title="Preview & Print Certificate"
                            className="p-1.5 bg-blue-950 hover:bg-blue-900 text-blue-300 rounded-lg border border-blue-800 transition-colors"
                          >
                            <Eye className="w-4 h-4" />
                          </button>

                          {/* Verification URL Link */}
                          <a
                            href={`/verify/${cert.id}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            title="Open Public Verification Link"
                            className="p-1.5 bg-amber-950 hover:bg-amber-900 text-amber-300 rounded-lg border border-amber-800 transition-colors"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>

                          {/* Toggle Revoke */}
                          <button
                            onClick={() => handleToggleStatus(cert.id, cert.status)}
                            title={cert.status === 'valid' ? 'Revoke Certificate' : 'Reactivate Certificate'}
                            className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors text-xs font-bold px-2"
                          >
                            {cert.status === 'valid' ? 'Revoke' : 'Activate'}
                          </button>

                          {/* Delete */}
                          <button
                            onClick={() => handleDelete(cert.id)}
                            title="Delete Permanently"
                            className="p-1.5 bg-red-950 hover:bg-red-900 text-red-400 rounded-lg border border-red-900/50 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* CREATE CERTIFICATE MODAL */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-xl w-full p-6 shadow-2xl max-h-[90vh] overflow-y-auto relative">
            <button
              onClick={() => setShowCreateModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X className="w-6 h-6" />
            </button>

            <h2 className="text-xl font-black text-white mb-1 flex items-center gap-2">
              <PlusCircle className="w-5 h-5 text-amber-500" /> Issue New Certificate
            </h2>
            <p className="text-xs text-slate-400 mb-6">
              Enter student credentials. A unique QR code and reference ID will be generated automatically.
            </p>

            <form onSubmit={handleCreateCertificate} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                  Student Name *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Amit Kumar Sharma"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  required
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                  Course Name *
                </label>
                <select
                  value={courseName}
                  onChange={(e) => setCourseName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500 mb-2"
                >
                  {COMMON_COURSES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                  <option value="Custom">+ Other / Custom Course...</option>
                </select>

                {courseName === 'Custom' && (
                  <input
                    type="text"
                    placeholder="Type custom course title..."
                    value={customCourse}
                    onChange={(e) => setCustomCourse(e.target.value)}
                    required
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                  />
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                    Custom Cert ID (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="Auto-generated if empty"
                    value={customId}
                    onChange={(e) => setCustomId(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                    Custom Ref No (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="Auto-generated if empty"
                    value={customRefNo}
                    onChange={(e) => setCustomRefNo(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                    Academic Session *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 2025-2026 or July-Dec 2025"
                    value={session}
                    onChange={(e) => setSession(e.target.value)}
                    required
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                    Issue Date *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 25 August 2026"
                    value={issueDate}
                    onChange={(e) => setIssueDate(e.target.value)}
                    required
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                    Grade / Performance
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Grade A+ (Distinction)"
                    value={grade}
                    onChange={(e) => setGrade(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                    Special Roles / Notes
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Lab Co-ordinator"
                    value={roles}
                    onChange={(e) => setRoles(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 rounded-xl text-slate-400 hover:text-white text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-6 py-2.5 rounded-xl text-sm shadow-lg transition-all"
                >
                  Generate & Save Certificate
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* PREVIEW / PRINT MODAL */}
      {previewCert && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-4xl w-full p-6 shadow-2xl relative my-8">
            <button
              onClick={() => setPreviewCert(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white z-20"
            >
              <X className="w-6 h-6" />
            </button>

            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <Eye className="w-5 h-5 text-amber-500" /> Certificate Live Print Preview
            </h3>

            <div className="bg-white/5 p-4 rounded-xl border border-white/10 overflow-x-auto">
              <CertificateTemplate certificate={previewCert} showActions={true} />
            </div>
          </div>
        </div>
      )}
      {/* CHANGE PASSWORD MODAL */}
      {showChangePasswordModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl relative">
            <button
              onClick={() => {
                setShowChangePasswordModal(false);
                setPasswordError('');
                setPasswordSuccess('');
                setCurrentPassword('');
                setNewPassword('');
                setConfirmPassword('');
              }}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X className="w-6 h-6" />
            </button>

            <h2 className="text-xl font-black text-white mb-6 flex items-center gap-2">
              <KeyRound className="w-5 h-5 text-amber-500" /> Change Password
            </h2>

            {passwordError && (
              <div className="mb-4 bg-red-950/60 border border-red-500/50 rounded-xl p-3 text-xs text-red-300 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{passwordError}</span>
              </div>
            )}

            {passwordSuccess && (
              <div className="mb-4 bg-emerald-950/60 border border-emerald-500/50 rounded-xl p-3 text-xs text-emerald-300 flex items-center gap-2">
                <CheckCircle className="w-4 h-4 shrink-0" />
                <span>{passwordSuccess}</span>
              </div>
            )}

            <form onSubmit={handleChangePassword} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                  Current Password
                </label>
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  required
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                  New Password
                </label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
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
                  required
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowChangePasswordModal(false);
                    setPasswordError('');
                    setPasswordSuccess('');
                    setCurrentPassword('');
                    setNewPassword('');
                    setConfirmPassword('');
                  }}
                  className="px-4 py-2 rounded-xl text-slate-400 hover:text-white text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-6 py-2.5 rounded-xl text-sm shadow-lg transition-all"
                >
                  Update Password
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
