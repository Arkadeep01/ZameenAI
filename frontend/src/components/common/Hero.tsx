import React, { useState } from 'react';
import { motion, cubicBezier } from 'framer-motion';
import {
  BadgeCheck,
  Search,
  UserCheck,
  ArrowRight,
  Lock,
  Building2,
  MapPin,
  FileSearch,
  Satellite,
  ShieldCheck,
} from 'lucide-react';
import { Language } from '../../utils/types';
import { CADASTRAL_PARCELS, ZAMEENAI_BRAND } from '../../data/zameenaiHomeData';
import CadastralCommandDeck from './CadastralCommandDeck';

interface HeroProps {
  lang: Language;
  onOpenCitizenModal: () => void;
  onOpenOfficialLogin: () => void;
}


export default function Hero({ lang, onOpenCitizenModal, onOpenOfficialLogin }: HeroProps) {
  const isHi = lang === 'hi';
  const isBn = lang === 'bn';
  const [quickKhasra, setQuickKhasra] = useState('');

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenCitizenModal();
  };

  return (
    <section id="hero" className="relative bg-sovereign-900 cadastral-grid-dark text-white overflow-hidden border-b border-slate-800">
      {/* Radial Spotlight & Static SVG Topographic Contours */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 -left-24 w-[540px] h-[540px] rounded-full bg-emerald-500/10 blur-[120px]" />
        <div className="absolute top-1/3 right-0 w-[480px] h-[480px] rounded-full bg-blue-600/10 blur-[120px]" />
        <svg className="w-full h-full opacity-25" viewBox="0 0 1440 760" fill="none" preserveAspectRatio="xMidYMid slice">
          <path d="M-80 180 C 220 90, 440 320, 760 220 C 1080 120, 1280 280, 1540 160" stroke="#10B981" strokeWidth="1.1" strokeDasharray="6 6" />
          <path d="M-60 320 C 260 240, 490 460, 820 350 C 1150 240, 1310 410, 1560 310" stroke="#38BDF8" strokeWidth="1.1" />
          <path d="M-90 480 C 290 410, 520 600, 880 490 C 1180 390, 1340 540, 1560 470" stroke="#10B981" strokeWidth="0.9" />
          <path d="M180 -40 C 240 210, 110 460, 260 790" stroke="#F59E0B" strokeWidth="0.85" strokeDasharray="3 8" />
          <path d="M1160 -40 C 1080 240, 1240 490, 1110 790" stroke="#38BDF8" strokeWidth="0.85" strokeDasharray="4 6" />
        </svg>
      </div>

      {/* Live Gazette Ticker Sub-Strip */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: cubicBezier(0.22, 1, 0.36, 1) }}
        className="relative border-b border-slate-800/80 bg-sovereign-950/60 backdrop-blur-sm"
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-300 font-mono text-[11px] font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              GAZETTE SYNC
            </span>
            <span className="text-slate-300 truncate">
              RFCTLARR Sec 19(1) Notification Auto-Validated: <strong className="text-white font-mono">NH-44 Freight Corridor (Pkg-IV)</strong> â€” 148 Khasras Cleared for PFMS Award
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-[11px] font-mono text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>NIC MEGHRAJ CLUSTER: ACTIVE (99.98% UPTIME)</span>
          </div>
        </div>
      </motion.div>

      {/* Main Hero Grid */}
      <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-8 lg:py-10 xl:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 xl:gap-8 items-center">

          {/* LEFT COLUMN */}
          <motion.div
            initial={{ x: -40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease: cubicBezier(0.22, 1, 0.36, 1), delay: 0.1 }}
            className="lg:col-span-6 space-y-6"
          >
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, ease: cubicBezier(0.22, 1, 0.36, 1), delay: 0.2 }}
              className="inline-flex flex-wrap items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-500/35 text-emerald-300 text-xs font-mono"
            >
              <BadgeCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>DILRMP 2.0 â€¢ RFCTLARR ACT 2013 COMPLIANT</span>
            </motion.div>

            <motion.h1
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, ease: cubicBezier(0.22, 1, 0.36, 1), delay: 0.3 }}
              className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[44px] leading-[1.12] text-white"
            >
              <span className="block">Bringing Statutory Clarity to</span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-sky-400">
                National Land Acquisition
              </span>
              <span className="block">&amp; Digital Records</span>
            </motion.h1>

            {/* Official Project Full Title Callout */}
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, ease: cubicBezier(0.22, 1, 0.36, 1), delay: 0.4 }}
              className="p-3.5 rounded-xl bg-sovereign-850/90 border-l-4 border-emerald-500 text-slate-200 text-sm leading-relaxed shadow-sm"
            >
              <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-400 block mb-1">
                Official System Mandate â€” ZAMEENAI
              </span>
              {ZAMEENAI_BRAND.mandateEn}
            </motion.div>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, ease: cubicBezier(0.22, 1, 0.36, 1), delay: 0.5 }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <button
                onClick={onOpenOfficialLogin}
                className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-sovereign-950 font-bold text-sm shadow-lg shadow-amber-950/40 transition-colors"
              >
                <UserCheck className="w-4 h-4" />
                <span>Official Parichay Login</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenCitizenModal}
                className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-xl bg-sovereign-800 hover:bg-sovereign-700 text-white font-semibold text-sm border border-slate-600/80 transition-colors"
              >
                <FileSearch className="w-4 h-4 text-emerald-400" />
                <span>Start Record Digitization</span>
              </button>
            </motion.div>

            {/* Quick Instant Parcel Lookup Bar */}
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, ease: cubicBezier(0.22, 1, 0.36, 1), delay: 0.6 }}
              className="pt-2"
            >
              <div className="p-3 rounded-2xl bg-sovereign-950/90 border border-slate-800 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                <div className="flex items-center gap-2 flex-1 px-2">
                  <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
                  <input
                    id="hero-parcel-input"
                    type="text"
                    value={quickKhasra}
                    aria-label="Parcel or Notification ID"
                    className="w-full bg-transparent text-xs font-mono text-white focus:outline-none"
                    placeholder="Enter Khasra / Survey / Notification ID..."
                    onChange={(e) => setQuickKhasra(e.target.value)}
                  />
                </div>
                <button onClick={onOpenCitizenModal} className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shrink-0 transition-colors">
                  Track Parcel Live
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-2 mt-2 text-[11px] text-slate-400">
                <span>Quick Demo Cases:</span>
                {CADASTRAL_PARCELS.map((parcel: typeof CADASTRAL_PARCELS[number]) => (
                  <React.Fragment key={parcel.id}>
                    <span key={`sep-${parcel.id}`} className="text-slate-500">â€¢</span>
                    <button
                      key={parcel.id}
                      onClick={() => onOpenCitizenModal()}
                      className="font-mono text-emerald-400 hover:underline cursor-pointer transition-colors"
                    >
                      {parcel.khasra} ({parcel.village.split(',')[0]})
                    </button>
                  </React.Fragment>
                ))}
              </div>
            </motion.div>

            {/* Statutory Trust Badges */}
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, ease: cubicBezier(0.22, 1, 0.36, 1), delay: 0.7 }}
              className="pt-2 border-t border-slate-800/80 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-400"
            >
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                STQC Certified Portal
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-sky-400" />
                DPDP Act 2023 Compliant
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-amber-400" />
                PFMS DBT Integrated
              </span>
            </motion.div>
          </motion.div>

          {/* RIGHT COLUMN: INTERACTIVE NATIONAL LAND ACQUISITION COMMAND DECK */}
          <motion.div
            initial={{ x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease: cubicBezier(0.22, 1, 0.36, 1), delay: 0.2 }}
            className="lg:col-span-6"
          >
            <CadastralCommandDeck />
          </motion.div>
        </div>
      </div>
    </section>
  );
}








