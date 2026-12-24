import type { Certificate } from '../types';
import { supabase, isSupabaseConfigured } from './supabase';

const LOCAL_STORAGE_KEY = 'gcc_certificates_db_v1';

// Sample seed data to ensure instant out-of-the-box demo functionality
const SEED_CERTIFICATES: Certificate[] = [
  {
    id: 'GCC-2026-8942',
    referenceNo: 'REF/GCC/2026/08942',
    studentName: 'Rahul Kumar Singh',
    courseName: 'Advanced Diploma in Computer Applications (ADCA)',
    session: 'July 2025 - Jan 2026',
    issueDate: '20 August 2026',
    grade: 'A+ (Distinction)',
    roles: 'Project Leader & Lab Coordinator',
    status: 'valid',
    createdAt: new Date().toISOString()
  },
  {
    id: 'GCC-2026-8943',
    referenceNo: 'REF/GCC/2026/08943',
    studentName: 'Priya Sharma',
    courseName: 'Tally Prime with GST & Financial Accounting',
    session: 'Jan 2026 - June 2026',
    issueDate: '15 August 2026',
    grade: 'A (Excellent)',
    roles: 'Senior Accountant Intern',
    status: 'valid',
    createdAt: new Date().toISOString()
  }
];

// Helper to get local data
function getLocalCertificates(): Certificate[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(SEED_CERTIFICATES));
      return SEED_CERTIFICATES;
    }
    return JSON.parse(raw);
  } catch (e) {
    console.error('Error reading certificates from localStorage:', e);
    return SEED_CERTIFICATES;
  }
}

// Helper to save local data
function saveLocalCertificates(certs: Certificate[]): void {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(certs));
  } catch (e) {
    console.error('Error saving certificates to localStorage:', e);
  }
}

export const certificateService = {
  /**
   * Fetch all certificates (Admin view)
   */
  async getAllCertificates(): Promise<Certificate[]> {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase
        .from('certificates')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && data) {
        return data.map((item) => ({
          id: item.id,
          referenceNo: item.reference_no,
          studentName: item.student_name,
          courseName: item.course_name,
          session: item.session,
          issueDate: item.issue_date,
          grade: item.grade,
          roles: item.roles,
          status: item.status || 'valid',
          createdAt: item.created_at,
        }));
      }
    }
    return getLocalCertificates();
  },

  /**
   * Fetch a single certificate by ID or Reference Number
   */
  async getCertificateById(idOrRef: string): Promise<Certificate | null> {
    const queryId = idOrRef.trim().toUpperCase();

    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase
        .from('certificates')
        .select('*')
        .or(`id.eq.${queryId},reference_no.eq.${queryId}`)
        .single();

      if (!error && data) {
        return {
          id: data.id,
          referenceNo: data.reference_no,
          studentName: data.student_name,
          courseName: data.course_name,
          session: data.session,
          issueDate: data.issue_date,
          grade: data.grade,
          roles: data.roles,
          status: data.status || 'valid',
          createdAt: data.created_at,
        };
      }
    }

    // Fallback to local storage
    const certs = getLocalCertificates();
    const found = certs.find(
      (c) => c.id.toUpperCase() === queryId || c.referenceNo.toUpperCase() === queryId
    );
    return found || null;
  },

  /**
   * Create a new Certificate
   */
  async createCertificate(data: {
    studentName: string;
    courseName: string;
    session: string;
    issueDate: string;
    grade?: string;
    roles?: string;
    customId?: string;
    customRefNo?: string;
  }): Promise<Certificate> {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const year = new Date().getFullYear();
    const id = data.customId || `GCC-${year}-${randomNum}`;
    const referenceNo = data.customRefNo || `REF/GCC/${year}/${randomNum}`;

    const newCert: Certificate = {
      id,
      referenceNo,
      studentName: data.studentName,
      courseName: data.courseName,
      session: data.session,
      issueDate: data.issueDate,
      grade: data.grade || 'Passed',
      roles: data.roles || '',
      status: 'valid',
      createdAt: new Date().toISOString(),
    };

    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.from('certificates').insert([
        {
          id: newCert.id,
          reference_no: newCert.referenceNo,
          student_name: newCert.studentName,
          course_name: newCert.courseName,
          session: newCert.session,
          issue_date: newCert.issueDate,
          grade: newCert.grade,
          roles: newCert.roles,
          status: newCert.status,
        },
      ]);
      if (error) {
        console.error('Supabase error inserting certificate:', error);
      }
    }

    // Save to local storage as well
    const certs = getLocalCertificates();
    certs.unshift(newCert);
    saveLocalCertificates(certs);

    return newCert;
  },

  /**
   * Revoke or toggle status of a certificate
   */
  async toggleStatus(id: string, status: 'valid' | 'revoked'): Promise<boolean> {
    if (isSupabaseConfigured && supabase) {
      await supabase.from('certificates').update({ status }).eq('id', id);
    }

    const certs = getLocalCertificates();
    const index = certs.findIndex((c) => c.id === id);
    if (index !== -1) {
      certs[index].status = status;
      saveLocalCertificates(certs);
      return true;
    }
    return false;
  },

  /**
   * Delete a certificate
   */
  async deleteCertificate(id: string): Promise<boolean> {
    if (isSupabaseConfigured && supabase) {
      await supabase.from('certificates').delete().eq('id', id);
    }

    const certs = getLocalCertificates();
    const filtered = certs.filter((c) => c.id !== id);
    saveLocalCertificates(filtered);
    return true;
  }
};
