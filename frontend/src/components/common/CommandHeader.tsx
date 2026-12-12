import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { Search, LayoutDashboard, ChevronDown, Compass, ShieldCheck, UserCheck } from 'lucide-react';
import { Language } from '../../utils/types';
import logo from '../../../assets/logo.png';
import { PORTAL_LINKS } from '../../utils/portals';
import { useAuth } from '../../auth/AuthProvider';

interface CommandHeaderProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  onOpenCitizenModal: () => void;
  onOpenOfficialLogin: (roleId?: string) => void;
  fontSize: 'normal' | 'large' | 'larger';
  onFontSizeChange: (size: 'normal' | 'large' | 'larger') => void;
  highContrast: boolean;
  onToggleHighContrast: () => void;
}

export default function CommandHeader({
  lang,
  onLanguageChange,
  onOpenCitizenModal,
  onOpenOfficialLogin,
  fontSize,
  onFontSizeChange,
  highContrast,
  onToggleHighContrast,
}: CommandHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [portalsOpen, setPortalsOpen] = useState(false);
  const [navQuery, setNavQuery] = useState('');
  const portalsRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { user } = useAuth();
  const isHi = lang === 'hi';
  const isBn = lang === 'bn';

  const submitNavSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = navQuery.trim();
    setMobileMenuOpen(false);
    setPortalsOpen(false);
    navigate({ to: '/find-my-land', search: q ? { q } : {} });
  };

  const handlePortalClick = (e: React.MouseEvent, route: string) => {
    e.preventDefault();
    onOpenOfficialLogin('');
  };

  useEffect(() => {
    if (!portalsOpen) return;
    const onClick = (e: MouseEvent) => {
      if (portalsRef.current && !portalsRef.current.contains(e.target as Node)) {
        setPortalsOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPortalsOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [portalsOpen]);

  return (
    <header id="sticky-shell" className="sticky top-0 z-50 w-full">
      {/* Main Sovereign Command Navbar */}
      <nav id="main-navbar" className="bg-sovereign-900/95 backdrop-blur-md border-b border-slate-800/90 px-4 sm:px-6 lg:px-8 xl:px-10 py-3">
        <div className="max-w-[1400px] mx-auto flex items-center justify-between gap-4">
          {/* Brand Crest & Wordmark */}
          <Link to="/" hash="hero" className="flex items-center gap-3 shrink-0 group">
            <img
              src={logo}
              alt="ZameenAI logo"
              className="w-10 h-10 object-contain rounded-xl ring-1 ring-emerald-400/25 shadow-[0_0_14px_rgba(16,185,129,0.18)]"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display font-extrabold text-xl tracking-tight text-white">
                  Zameen<span className="text-emerald-400">AI</span>
                </span>
                <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                  v2.4 GOV
                </span>
              </div>
              <p className="text-[11px] text-slate-400 leading-tight hidden sm:block">
                {isHi ? 'à¤°à¤¾à¤·à¥à¤Ÿà¥à¤°à¥€à¤¯ à¤­à¥‚à¤®à¤¿ à¤…à¤§à¤¿à¤—à¥à¤°à¤¹à¤£ à¤à¤µà¤‚ à¤¡à¤¿à¤œà¤¿à¤Ÿà¤²à¥€à¤•à¤°à¤£ à¤—à¥à¤°à¤¿à¤¡' : isBn ? 'à¦œà¦¾à¦¤à§€à¦¯à¦¼ à¦­à§‚à¦®à¦¿ à¦…à¦°à§à¦œà¦¨ à¦“ à¦¡à¦¿à¦œà¦¿à¦Ÿà¦¾à¦²à¦¾à¦‡à¦œà§‡à¦¶à¦¨ à¦—à§à¦°à¦¿à¦¡' : 'National Land Acquisition & Digitization Grid'}
              </p>
            </div>
          </Link>

          {/* Interactive Khasra / LA Case Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md mx-4">
            <div className="relative w-full">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="global-khasra-input"
                type="text"
                placeholder="Search Khasra, Gazette ID or LA Case (e.g. LA-UP-2025-0842)..."
                className="w-full bg-sovereign-950/90 border border-slate-700/80 focus:border-emerald-500 rounded-xl pl-10 pr-24 py-2 text-xs text-white placeholder-slate-400 font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500/25"
                onChange={(e) => setNavQuery(e.target.value)}
              />
              <button
                type="button"
                onClick={() => setNavQuery('LA-UP-2025-0842')}
                className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 hover:bg-emerald-900/60 text-emerald-300 border border-slate-700 absolute right-2 top-1/2 -translate-y-1/2"
                title="Auto-fill Sample Case"
              >
                Sample
              </button>
              <kbd className="hidden xl:inline-block text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-700 absolute right-[70px] top-1/2 -translate-y-1/2">
                âŒ˜K
              </kbd>
            </div>
          </div>

          {/* Right Navigation & SSO Actions */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <div className="hidden xl:flex items-center gap-5 text-xs font-medium text-slate-300 mr-2">
              <a href="#paradigm" className="hover:text-emerald-400">
                Architecture
              </a>
              <a href="#modules" className="hover:text-emerald-400">
                Core Modules
              </a>
              <a href="#stakeholder-pathways" className="hover:text-emerald-400">
                Role Portals
              </a>
              <a href="#transparency-stats" className="hover:text-emerald-400">
                Live Metrics
              </a>
            </div>

            <button
              type="button"
              onClick={() => onOpenCitizenModal()}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-medium"
            >
              <Compass className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">Public Portal</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenOfficialLogin()}
              className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-lg shadow-emerald-950/50 border border-emerald-400/30"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Parichay SSO Login</span>
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}








