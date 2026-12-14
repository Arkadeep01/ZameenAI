import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, cubicBezier } from 'framer-motion';
import { X, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../auth/AuthProvider';
import { Language } from '../../utils/types';


interface SsoModalProps {
  isOpen: boolean;
  onClose: () => void;
  view: 'login' | 'signup';
  onViewChange: (view: 'login' | 'signup') => void;
  onAuthSuccess: (userType: 'government' | 'citizen', role?: string) => void;
}

const ROLE_LABELS: Record<string, string> = {
  'District Collector / CALA': 'District Collector / CALA',
  'Tehsildar / Revenue Officer': 'Tehsildar / Revenue Officer',
  'GIS & Survey Engineer': 'GIS & Survey Engineer',
  'State Nodal Officer (PIA)': 'State Nodal Officer (PIA)',
  'Central MoRD / DoLR Executive': 'Central MoRD / DoLR Executive',
  'Audit & Grievance Administrator': 'Audit & Grievance Administrator',
  'Helpdesk Support Ticket': 'Helpdesk Support Ticket',
};

export default function SsoModal({ isOpen, onClose, view, onViewChange, onAuthSuccess }: SsoModalProps) {
  const { login, requestOtp, verifyOtp } = useAuth();
  const [roleLabel, setRoleLabel] = useState('District Collector / CALA');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [feedbackType, setFeedbackType] = useState<'success' | 'error' | null>(null);
  const [otpStep, setOtpStep] = useState<'request' | 'verify'>('request');
  const [citizenUsername, setCitizenUsername] = useState('');

  useEffect(() => {
    if (view === 'signup') {
      setRoleLabel('Citizen / Landowner (OTP)');
    } else {
      setRoleLabel('District Collector / CALA');
    }
  }, [view]);

  const handleOfficialLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget as HTMLFormElement);
    const username = formData.get('username') as string;
    const password = formData.get('password') as string;

    setFeedback(null);
    try {
      await login(username, password);
      onAuthSuccess('government', undefined);
      onClose();
    } catch {
      setFeedback('Invalid credentials. Please try again.');
      setFeedbackType('error');
    }
  };

  const handleCitizenOtpRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    try {
      await requestOtp(citizenUsername);
      setOtpStep('verify');
      setFeedback(`OTP sent to ${citizenUsername}`);
      setFeedbackType('success');
    } catch {
      setFeedback('Failed to send OTP. Please try again.');
      setFeedbackType('error');
    }
  };

  const handleCitizenOtpVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget as HTMLFormElement);
    const otp = formData.get('otp') as string;

    setFeedback(null);
    try {
      await verifyOtp(citizenUsername, otp);
      onAuthSuccess('citizen', undefined);
      onClose();
    } catch {
      setFeedback('Invalid OTP. Please try again.');
      setFeedbackType('error');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="sso-modal" className="modal-backdrop fixed inset-0 z-50 bg-sovereign-950/80 backdrop-blur-sm items-center justify-center p-4 open" onClick={onClose}>
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3, ease: cubicBezier(0.22, 1, 0.36, 1) }}
            className="w-full max-w-md rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 bg-sovereign-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <h3 className="font-display font-bold text-base">Jan Parichay National SSO</h3>
              </div>
              <button onClick={onClose} className="p-1 rounded-lg bg-slate-800 text-slate-300 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form
              onSubmit={view === 'login' ? handleOfficialLogin : handleCitizenOtpRequest}
              className="p-6 space-y-4"
            >
              <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-900">
                Authenticating Role Pathway: <strong className="font-mono">{roleLabel}</strong>
              </div>

              {view === 'login' ? (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      NIC / Parichay Official Email or Mobile
                    </label>
                    <input
                      name="username"
                      type="text"
                      required
                      defaultValue="cala.gbnagar@nic.in"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-mono focus:outline-none focus:border-emerald-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      2FA e-Pramaan Token / OTP
                    </label>
                    <input
                      name="password"
                      type="password"
                      required
                      defaultValue="••••••••"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-mono focus:outline-none focus:border-emerald-600"
                    />
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Mobile Number (Aadhaar-linked)
                    </label>
                    <input
                      name="username"
                      type="text"
                      required
                      defaultValue=""
                      placeholder="9876543210"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-mono focus:outline-none focus:border-emerald-600"
                      onChange={(e) => setCitizenUsername(e.target.value)}
                    />
                  </div>
                  {otpStep === 'request' ? (
                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow transition-colors"
                    >
                      Send OTP via e-Pramaan
                    </button>
                  ) : (
                    <>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Enter 6-digit OTP
                        </label>
                        <input
                          name="otp"
                          type="text"
                          required
                          maxLength={6}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-mono focus:outline-none focus:border-emerald-600"
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow transition-colors"
                      >
                        Verify OTP &amp; Launch Workspace
                      </button>
                    </>
                  )}
                </>
              )}

              {feedback && (
                <div
                  id="sso-feedback"
                  className={`p-3 rounded-xl text-xs font-medium ${
                    feedbackType === 'success'
                      ? 'bg-emerald-50 border border-emerald-200 text-emerald-800'
                      : 'bg-rose-50 border border-rose-200 text-rose-800'
                  }`}
                >
                  {feedback}
                </div>
              )}
            </form>

            <div className="px-6 py-3 bg-paper-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5 text-emerald-600 font-mono">
                AES-256 • TLS 1.3 Encrypted Session
              </span>
              <button
                onClick={() => onViewChange(view === 'login' ? 'signup' : 'login')}
                className="text-emerald-600 font-semibold hover:text-emerald-800 transition-colors"
              >
                {view === 'login' ? 'Citizen OTP Login' : 'Official SSO Login'}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}






