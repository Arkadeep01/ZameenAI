import React, { useState } from 'react';
import { KeyModuleInfo, Language } from '../../utils/types';
import GisMap from '../../features/gis/GisMap';
import { X, CheckCircle2, Cpu, Lock, ArrowRight, ShieldCheck } from 'lucide-react';

interface ModuleDetailModalProps {
  module: KeyModuleInfo | null;
  onClose: () => void;
  lang: Language;
}

export default function ModuleDetailModal({ module, onClose, lang }: ModuleDetailModalProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'demo'>('overview');

  if (!module) return null;
  const isHi = lang === 'hi';
  const isBn = lang === 'bn';

  return (
    <div id="module-modal" className="modal-backdrop fixed inset-0 z-50 bg-sovereign-950/80 backdrop-blur-sm items-center justify-center p-4 open" onClick={onClose}>
      <div className="w-full max-w-2xl rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="px-6 py-4 bg-sovereign-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-emerald-400" />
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
                  {(isHi ? module.detailsHi : isBn ? module.detailsBn : module.details).map((s, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-emerald-600 font-bold">✦</span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between">
                <span className="text-xs font-semibold text-emerald-900">Certified Quality SLA</span>
                <span className="font-mono font-bold text-xs sm:text-sm text-emerald-700">{module.sampleMetric}</span>
              </div>
            </div>
          ) : (
            <div className="space-y-3 text-xs">
              {module.id === 'ai-extraction' && (
                <div className="space-y-4">
                  <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                    <strong>Interactive Vernacular RoR Parser:</strong> Structured JSON & co-sharer fractions extracted from raw Hindi Khatauni ledger.
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-xl bg-paper-100 border border-slate-300 font-mono text-xs">
                      <div className="text-[10px] text-slate-500 mb-1">Raw Vernacular Ledger Input</div>
                      <p className="text-slate-800 leading-relaxed">
                        ग्राम: जेवर खुर्द | खाता सं: 00148<br />
                        खसरा: 142/1 | क्षेत्रफल: 1.8400 हे.<br />
                        खातेदार: रामेश्वर सिंह (अंश 1/2), महेश पाल (अंश 1/2)
                      </p>
                    </div>
                    <div id="ocr-demo-output" className="p-3.5 rounded-xl bg-sovereign-900 text-emerald-300 font-mono text-xs">
                      <div className="text-[10px] text-slate-400 mb-1">Structured Sovereign JSON</div>
                      <pre className="whitespace-pre-wrap text-[11px]">{`{
  "khasra": "142/1",
  "area_ha": 1.84,
  "shares": [
    {"name": "Rameshwar Singh", "pct": 50},
    {"name": "Mahesh Pal", "pct": 50}
  ],
  "encumbrance": "CLEAR"
}`}</pre>
                    </div>
                  </div>
                </div>
              )}
              {module.id === 'rbac-workflow' && (
                <div className="space-y-3 text-xs">
                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between">
                    <span className="font-semibold text-emerald-900">Sec 11(1) Preliminary Notification</span>
                    <span className="font-mono text-emerald-700">Cleared • 04 Jan 2025</span>
                  </div>
                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between">
                    <span className="font-semibold text-emerald-900">Sec 15 Objection Hearing (14 Claims)</span>
                    <span className="font-mono text-emerald-700">Disposed • 29 Jan 2025</span>
                  </div>
                  <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-between">
                    <span className="font-semibold text-blue-900">Sec 19(1) Final Declaration Gazette</span>
                    <span className="font-mono text-blue-700">Published • 15 Feb 2025</span>
                  </div>
                </div>
              )}
              {module.id === 'gis-spatial' && (
                <div className="space-y-3">
                  <div className="text-slate-700 text-xs">Live Parcel Map — Color-Coded by Acquisition Status:</div>
                  <GisMap compact />
                  <p className="text-[10px] text-slate-400">{isHi ? 'यह पूर्वावलोकन नमूना भूखंड डेटा दिखाता है।' : 'This preview shows sample parcel data.'}</p>
                </div>
              )}
              {module.id === 'exec-dashboard' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Area Acquired (Ha)</label>
                      <input type="number" step="0.1" defaultValue="1.5" className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono" />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Circle Rate (₹ Lakh/Ha)</label>
                      <input type="number" defaultValue="40" className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono" />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Rural Factor</label>
                      <select className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono bg-white" defaultValue="2">
                        <option value="1">1.0x (Urban)</option>
                        <option value="1.5">1.5x (Semi-Urban)</option>
                        <option value="2">2.0x (Rural)</option>
                      </select>
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-sovereign-900 text-white font-mono space-y-1.5 text-xs">
                    <div className="flex justify-between text-slate-300">
                      <span>Total Net PFMS Award:</span>
                      <span id="calc-total" className="font-bold">₹2,40,00,000</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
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
      </div>
    </div>
  );
}






