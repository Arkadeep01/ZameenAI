import { createFileRoute, useNavigate, useRouterState } from '@tanstack/react-router';
import { useState, useEffect, useCallback, useRef } from 'react';
import { MotionConfig, AnimatePresence } from 'framer-motion';

import { useAuth } from '../auth/AuthProvider';
import { roleHome } from '../auth/permissions';
import { KeyModuleInfo } from '../utils/types';

/* Shared overlays */
import SsoModal from '../components/common/SsoModal';
import ModuleSandboxModal from '../components/common/ModuleSandboxModal';

/* Sections */
import CivicUtilityBar from '../components/common/CivicUtilityBar';
import CommandHeader from '../components/common/CommandHeader';
import Hero from '../components/common/Hero';
import InstitutionalFrameworkRail from '../components/common/InstitutionalFrameworkRail';
import StrategicParadigmShift from '../components/common/StrategicParadigmShift';
import CoreSystemModules from '../components/common/CoreSystemModules';
import StakeholderPathways from '../components/common/StakeholderPathways';
import TransparencyStats from '../components/common/TransparencyStats';
import Footer from '../components/common/Footer';

export const Route = createFileRoute('/')({
  component: HomePage,
});

function HomePage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const redirectTo = useRouterState({
    select: (s) => new URLSearchParams(s.location.searchStr).get('redirect'),
  });
  const mainContentRef = useRef<HTMLElement>(null);

  const [lang, setLang] = useState<'en' | 'hi' | 'bn'>('en');
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'larger'>('normal');
  const [highContrast, setHighContrast] = useState(false);

  const handleSkipToMain = useCallback((e: React.MouseEvent | React.KeyboardEvent) => {
    e.preventDefault();
    const el = mainContentRef.current ?? document.getElementById('main-content');
    if (el) {
      el.tabIndex = -1;
      el.focus({ preventScroll: true });
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  /* Shared modal/drawer state */
  const [authModalOpen, setAuthModalOpen] = useState(() => Boolean(redirectTo));
  const [authView, setAuthView] = useState<'login' | 'signup'>('login');
  const [selectedModule, setSelectedModule] = useState<KeyModuleInfo | null>(null);

  /* Auth handlers */
  const openOfficialLogin = useCallback((_roleId?: string) => {
    setAuthView('login');
    setAuthModalOpen(true);
  }, []);

  const handleAuthSuccess = useCallback(
    (userType: 'government' | 'citizen', role?: string) => {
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
    },
    [navigate, redirectTo, user?.role],
  );

  const handleModuleSelect = useCallback((module: KeyModuleInfo) => {
    setSelectedModule(module);
  }, []);

  /* Close modals on Escape */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setAuthModalOpen(false);
        setSelectedModule(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="overflow-x-clip bg-sovereign-950 text-slate-100 min-h-screen">
        {/* 1. Civic Utility Bar */}
        <CivicUtilityBar
          lang={lang}
          onLanguageChange={setLang}
          fontSize={fontSize}
          onFontSizeChange={setFontSize}
          highContrast={highContrast}
          onToggleHighContrast={() => setHighContrast((p) => !p)}
          onSkipToMain={handleSkipToMain}
        />

        {/* 2. Sticky Command Header */}
        <CommandHeader
          lang={lang}
          onLanguageChange={setLang}
          onOpenCitizenModal={() => navigate({ to: '/citizen/dashboard' })}
          onOpenOfficialLogin={openOfficialLogin}
          fontSize={fontSize}
          onFontSizeChange={setFontSize}
          highContrast={highContrast}
          onToggleHighContrast={() => setHighContrast((p) => !p)}
        />

        <main id="main-content" ref={mainContentRef} tabIndex={-1}>
          <Hero
            lang={lang}
            onOpenCitizenModal={() => navigate({ to: '/citizen/dashboard' })}
            onOpenOfficialLogin={openOfficialLogin}
          />
          <InstitutionalFrameworkRail lang={lang} />
          <StrategicParadigmShift lang={lang} />
          <CoreSystemModules lang={lang} onSelectModule={handleModuleSelect} />
          <StakeholderPathways
            lang={lang}
            onOpenOfficialLogin={openOfficialLogin}
            onOpenCitizenModal={() => navigate({ to: '/citizen/dashboard' })}
          />
          <TransparencyStats lang={lang} onOpenCitizenModal={() => navigate({ to: '/citizen/dashboard' })} />
        </main>

        <Footer
          lang={lang}
          onOpenCitizenModal={() => navigate({ to: '/citizen/dashboard' })}
          onOpenOfficialLogin={openOfficialLogin}
        />

        <AnimatePresence>
          {authModalOpen && (
            <SsoModal
              isOpen={authModalOpen}
              onClose={() => setAuthModalOpen(false)}
              view={authView}
              onViewChange={setAuthView}
              onAuthSuccess={handleAuthSuccess}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {selectedModule && (
            <ModuleSandboxModal
              module={selectedModule}
              onClose={() => setSelectedModule(null)}
              lang={lang}
            />
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

export default HomePage;
