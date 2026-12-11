import { createFileRoute, useNavigate, useRouterState } from '@tanstack/react-router';
import { useState } from 'react';

import Header from '../components/common/header';
import Hero from '../components/common/Hero';
import ProblemToSolution from '../components/common/ProblemToSolution';
import KeyModules from '../components/common/KeyModules';
import ModuleDetailModal from '../components/common/ModuleDetailModal';
import StakeholderPathways from '../components/common/StakeholderPathways';
import TransparencyStats from '../components/common/TransparencyStats';
import Footer from '../components/common/Footer';
import OfficialLoginModal from '../components/common/OfficialLoginModal';
import { X } from 'lucide-react';
import { useAuth } from '../auth/AuthProvider';
import { roleHome } from '../auth/permissions';
import { KeyModuleInfo } from '../utils/types';

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const redirectTo = useRouterState({
    select: (s) => new URLSearchParams(s.location.searchStr).get('redirect'),
  });
  const [lang, setLang] = useState<'en' | 'hi' | 'bn'>('en');
  const [selectedModule, setSelectedModule] = useState<KeyModuleInfo | null>(null);

  // Official Login / Signup modal state — shared across Header, Hero,
  // StakeholderPathways and Footer so they all open the SAME modal.
  // A guard's "Sign in" link arrives as /?redirect=... and opens it directly.
  const [authModalOpen, setAuthModalOpen] = useState(() => Boolean(redirectTo));
  const [authView, setAuthView] = useState<"login" | "signup">("login");

  // Parcel dossier drawer state
  const [dossierOpen, setDossierOpen] = useState(false);
  const [dossierCaseId, setDossierCaseId] = useState<string>('LA-UP-2025-0842');

  const openOfficialLogin = (_roleId?: string) => {
    setAuthView("login");
    setAuthModalOpen(true);
  };

  const handleAuthSuccess = (userType: "government" | "citizen", role?: string) => {
    setAuthModalOpen(false);
    const authenticatedRole = role ?? user?.role;
    const home = roleHome(authenticatedRole);
    const safeReturn =
      redirectTo && home && (redirectTo === home || redirectTo.startsWith(`${home}/`))
        ? redirectTo
        : null;
    if (home || safeReturn) {
      navigate({ to: (safeReturn ?? home) as string });
    } else if (userType === 'citizen') {
      navigate({ to: '/citizen/dashboard' });
    } else {
      navigate({ to: '/desk-validator' });
    }
  };

  const openDossierDrawer = (caseId?: string) => {
    setDossierCaseId(caseId || 'LA-UP-2025-0842');
    setDossierOpen(true);
  };

  return (
    <div className="overflow-x-clip bg-paper-50 text-slate-900">
      <Header
        lang={lang}
        onLanguageChange={setLang}
        onOpenCitizenModal={() => {}}
        onOpenOfficialLogin={openOfficialLogin}
        fontSize="normal"
        onFontSizeChange={() => {}}
        highContrast={false}
        onToggleHighContrast={() => {}}
      />
      <main id="main-content">
        <Hero
          lang={lang}
          onOpenCitizenModal={() => navigate({ to: '/citizen/dashboard' })}
          onOpenOfficialLogin={openOfficialLogin}
        />
        <ProblemToSolution lang={lang} />
        <KeyModules
          lang={lang}
          onSelectModule={(module: KeyModuleInfo) => setSelectedModule(module)}
        />
        <StakeholderPathways
          lang={lang}
          onOpenOfficialLogin={openOfficialLogin}
        />
        <TransparencyStats
          lang={lang}
          onOpenCitizenModal={() => openDossierDrawer()}
        />
      </main>
      <Footer
        lang={lang}
        onOpenCitizenModal={() => openDossierDrawer()}
        onOpenOfficialLogin={openOfficialLogin}
      />

      {/* Overlay: System Module Specification & Live Sandbox Modal */}
      <ModuleDetailModal
        module={selectedModule}
        onClose={() => setSelectedModule(null)}
        lang={lang}
      />

      {/* Overlay: Parcel Dossier & Citizen Award Verification Drawer */}
      <div
        id="dossier-drawer"
        className={`modal-backdrop fixed inset-0 z-50 bg-sovereign-950/75 backdrop-blur-sm justify-end ${dossierOpen ? 'open' : ''}`}
        onClick={(e) => {
          if ((e.target as HTMLElement).id === 'dossier-drawer') setDossierOpen(false);
        }}
      >
        <div className="w-full max-w-lg bg-white h-full shadow-2xl border-l border-slate-200 flex flex-col justify-between overflow-y-auto" onClick={(e) => e.stopPropagation()}>
          <div>
            <div className="px-6 py-4 bg-sovereign-900 text-white flex items-center justify-between sticky top-0 z-10">
              <div>
                <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider">Verified Cadastral &amp; PFMS Dossier</span>
                <h3 id="drawer-title" className="font-display font-bold text-base text-white">Parcel Case: {dossierCaseId}</h3>
              </div>
              <button
                onClick={() => setDossierOpen(false)}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Interactive Lookup Inside Drawer */}
            <div className="p-5 bg-paper-50 border-b border-slate-200">
              <label className="block text-[11px] font-mono font-semibold text-slate-600 mb-1.5">Verify Another Khasra / LA Notification ID</label>
              <div className="flex gap-2">
                <input
                  id="drawer-search-input"
                  type="text"
                  defaultValue={dossierCaseId}
                  className="flex-1 px-3 py-2 rounded-xl bg-white border border-slate-300 font-mono text-xs focus:outline-none focus:border-emerald-600"
                />
                <button
                  onClick={() => setDossierCaseId('LA-UP-2025-0842')}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold"
                >
                  Verify
                </button>
              </div>
            </div>

            {/* Dossier Report Content */}
            <div id="drawer-report-body" className="p-6 space-y-5">
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between">
                <div>
                  <div className="text-[11px] font-mono font-bold text-emerald-800">Verification Status: Authentic</div>
                  <div className="text-xs text-emerald-700 mt-0.5">Digitally Signed by CALA &amp; Synced with PFMS</div>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-mono text-xs font-bold shadow-sm">Verified</span>
              </div>
              <div className="space-y-2.5 text-xs">
                <div className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-500">Khasra / Survey No.</span>
                  <span className="font-mono font-bold text-slate-900">{dossierCaseId}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-500">Revenue Village &amp; District</span>
                  <span className="font-semibold text-slate-900 text-right">Jewar Khurd, Gautam Buddh Nagar (UP)</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-500">Recorded Landowner(s)</span>
                  <span className="font-semibold text-slate-900 text-right">Rameshwar Singh &amp; Co-sharers</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-500">Acquired Area &amp; Class</span>
                  <span className="font-mono text-slate-900">1.84 Hectares (Irrigated Agricultural)</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-500">AI OCR Confidence / GIS Drift</span>
                  <span className="font-mono text-blue-700 font-semibold">99.6% • 0.42m (Aligned)</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-slate-500">PFMS Award &amp; Disbursement</span>
                  <span className="font-mono font-bold text-emerald-700">₹1,48,20,000 (PFMS Cleared)</span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 bg-paper-50 border-t border-slate-200 flex items-center justify-between text-[11px] font-mono text-slate-500">
            <span>SHA-256 Hash: 9f84c2...e71b</span>
            <button onClick={() => setDossierOpen(false)} className="px-4 py-2 rounded-xl bg-sovereign-900 text-white font-sans font-semibold text-xs">Done</button>
          </div>
        </div>
      </div>

      <OfficialLoginModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        view={authView}
        onViewChange={setAuthView}
        onAuthSuccess={handleAuthSuccess}
      />
    </div>
  );
}
