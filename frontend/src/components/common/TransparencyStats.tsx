import React from 'react';
import { motion, cubicBezier } from 'framer-motion';
import {
  FileCheck2,
  IndianRupee,
  Compass,
  ShieldCheck,
  ShieldAlert,
  ArrowRight,
} from 'lucide-react';
import { Language } from '../../utils/types';
import { TRANSPARENCY_KPIS } from '../../data/zameenaiHomeData';
import { ScrollReveal } from './ScrollReveal';


const KPI_ICONS: Record<string, React.ReactNode> = {
  'area-notified': <FileCheck2 className="w-4 h-4 text-blue-600" />,
  'comp-disbursed': <IndianRupee className="w-4 h-4 text-emerald-600" />,
  'cases-resolved': <Compass className="w-4 h-4 text-indigo-600" />,
  'sync-rate': <ShieldCheck className="w-4 h-4 text-amber-600" />,
};

const KPI_COLORS: Record<string, string> = {
  'area-notified': 'blue',
  'comp-disbursed': 'emerald',
  'cases-resolved': 'indigo',
  'sync-rate': 'amber',
};

interface TransparencyStatsProps {
  lang: Language;
  onOpenCitizenModal: () => void;
}

export default function TransparencyStats({ lang, onOpenCitizenModal }: TransparencyStatsProps) {
  const isHi = lang === 'hi';
  const isBn = lang === 'bn';

  return (
    <section id="transparency-stats" className="py-16 lg:py-20 px-4 sm:px-6 lg:px-10 bg-sovereign-900/30 border-t border-slate-800/50 border-b border-slate-800/50">
      <div>
        <motion.div
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: cubicBezier(0.22, 1, 0.36, 1) }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
        >
          <div>
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-blue-400">
              Live Telemetry Feed
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-white mt-1">
              National Transparency &amp; Impact Metrics
            </h2>
            <p className="text-slate-400 text-sm mt-1">
              Directly synchronized with Central PFMS Treasury, State Land Registries, and ISRO Bhuvan GIS servers.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-emerald-900/20 border border-emerald-700/40 text-emerald-300 text-xs font-mono font-semibold self-start sm:self-center">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Central Server: Live Synced</span>
          </div>
        </motion.div>

        {/* 4 Tabular-Numeral Impact Cards */}
        <ScrollReveal once={false} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {TRANSPARENCY_KPIS.map((kpi: typeof TRANSPARENCY_KPIS[number], idx: number) => {
            const color = KPI_COLORS[kpi.id];
            return (
              <motion.div
                key={kpi.id}
                whileHover={{ y: -4 }}
                className="p-6 rounded-2xl bg-sovereign-850/50 border border-slate-700/50"
              >
                <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
                  <span>{isHi ? kpi.unitHi : isBn ? kpi.unitBn : kpi.unit}</span>
                  {KPI_ICONS[kpi.id]}
                </div>
                <div className={`font-display font-extrabold text-3xl sm:text-4xl text-${color}-400 font-mono`}>
                  {kpi.value}
                </div>
                <p className={`text-xs text-slate-400 mt-2`}>
                  {isHi ? kpi.subtextHi : isBn ? kpi.subtextBn : kpi.subtext}
                </p>
              </motion.div>
            );
          })}
        </ScrollReveal>

        {/* Citizen Verification Callout Banner */}
        <motion.div
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: cubicBezier(0.22, 1, 0.36, 1) }}
          className="p-6 sm:p-7 rounded-2xl bg-gradient-to-r from-sovereign-900 via-sovereign-850 to-sovereign-900 text-white border border-slate-700 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 shadow-xl"
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400 shrink-0">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg text-white">
                Zero-Leakage Direct Benefit Transfer (DBT) Guarantee
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">
                All land compensation awards are disbursed electronically through RBI &amp; PFMS directly into verified landowner bank accounts. Verify your Khasra status anytime.
              </p>
            </div>
          </div>
          <button
            onClick={onOpenCitizenModal}
            className="px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-sovereign-950 font-bold text-xs sm:text-sm inline-flex items-center gap-2 shrink-0 shadow-lg transition-colors"
          >
            <span>Verify My Land Award</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}






