import React, { useState, useEffect, useRef } from 'react';
import { motion, cubicBezier } from 'framer-motion';
import { X, CheckCircle2, ShieldCheck } from 'lucide-react';
import { KeyModuleInfo, Language } from '../../utils/types';
import { MODULE_SANDBOX_CONFIGS } from '../../data/zameenaiHomeData';


interface ModuleSandboxModalProps {
  module: KeyModuleInfo | null;
  onClose: () => void;
  lang: Language;
}

const LUCIDE_ICONS: Record<string, React.ReactNode> = {
  FileSearch: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 21l-6-6m2-4a7 7 0 1 1-7-7 7 7 0 0 1 7 7Z"/><rect x="1" y="11" width="7" height="7"/></svg>,
  ShieldCheck: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="M12 14l2 2 4-4"/></svg>,
  MapPin: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z"/><circle cx="12" cy="10" r="3"/></svg>,
  BarChart3: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
};

export default function ModuleSandboxModal({ module, onClose, lang }: ModuleSandboxModalProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'demo'>('overview');
  const isHi = lang === 'hi';
  const isBn = lang === 'bn';

  if (!module) return null;

  const sandboxConfig = MODULE_SANDBOX_CONFIGS.find((m: typeof MODULE_SANDBOX_CONFIGS[number]) => m.id === module.id);
  const specs = isHi ? module.detailsHi : isBn ? module.detailsBn : module.details;

  return (
    <div id="module-modal" className="modal-backdrop fixed inset-0 z-50 bg-sovereign-950/80 backdrop-blur-sm items-center justify-center p-4 open" onClick={onClose}>
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3, ease: cubicBezier(0.22, 1, 0.36, 1) }}
        className="w-full max-w-2xl rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-6 py-4 bg-sovereign-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded bg-sovereign-800 text-emerald-400 border border-slate-700">
              {LUCIDE_ICONS[module.icon] || <svg className="w-5 h-5" />}
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400">
                System Module Specification
              </span>
              <h3 id="modal-module-title" className="font-display font-bold text-lg text-white">
                {isHi ? module.titleHi : isBn ? module.titleBn : module.title}
              </h3>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white" aria-label="Close Modal">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="px-6 pt-3 border-b border-slate-200 bg-paper-50 flex items-center gap-6">
          <button
            onClick={() => setActiveTab('overview')}
            className={`pb-3 text-xs font-semibold border-b-2 ${activeTab === 'overview' ? 'border-emerald-600 text-emerald-700' : 'border-transparent text-slate-500 hover:text-slate-900'}`}
          >
            Architectural Overview
          </button>
          <button
            onClick={() => setActiveTab('demo')}
            className={`pb-3 text-xs font-semibold border-b-2 border-transparent flex items-center gap-1.5 ${activeTab === 'demo' ? 'border-emerald-600 text-emerald-700' : 'text-slate-500 hover:text-slate-900'}`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span>Live Interactive Sandbox Demo</span>
          </button>
        </div>

        {/* Modal Dynamic Body */}
        <div id="modal-module-body" className="p-6 max-h-[72vh] overflow-y-auto">
          {activeTab === 'overview' ? (
            <div className="space-y-5">
              <div>
                <span className="text-[11px] font-mono font-bold uppercase text-slate-500">
                  Core Operational Purpose
                </span>
                <p className="text-sm text-slate-800 mt-1 leading-relaxed">
                  {isHi ? module.descriptionHi : isBn ? module.descriptionBn : module.description}
                </p>
              </div>
              <div>
                <span className="text-[11px] font-mono font-bold uppercase text-slate-500">
                  Statutory & Technical Specifications
                </span>
                <ul className="mt-2 space-y-2 text-xs sm:text-sm text-slate-700">
                  {specs.map((s: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-emerald-600 font-bold">✦</span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between">
                <span className="text-xs font-semibold text-emerald-900">Certified Quality SLA</span>
                <span className="font-mono font-bold text-xs sm:text-sm text-emerald-700">{sandboxConfig?.sla ?? module.sampleMetric}</span>
              </div>
            </div>
          ) : (
            <div className="space-y-3 text-xs dangerouslySetInnerHTML={{ __html: sandboxConfig?.demoHtml ?? '' }}"></div>
          )}
        </div>

        <div className="px-6 py-3.5 bg-paper-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            Government of India Digital Public Infrastructure
          </span>
          <button onClick={onClose} className="px-4 py-1.5 rounded-lg bg-sovereign-900 text-white font-semibold hover:bg-slate-800">
            Close
          </button>
        </div>
      </motion.div>
    </div>
  );
}






