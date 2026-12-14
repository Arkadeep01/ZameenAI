import React from 'react';
import { PROBLEM_SOLUTION_STEPS } from '../../utils/portalData';
import { Language } from '../../utils/types';
import {
  FileWarning,
  BrainCircuit,
  LayoutDashboard,
  ArrowRight,
  Check,
  XCircle,
  CheckCircle2,
} from 'lucide-react';

interface ProblemToSolutionProps {
  lang: Language;
}

const STAGE_CONFIG: Record<string, { icon: React.ReactNode; bg: string; border: string; text: string; titleColor: string; listColor: string; borderBottom: string }> = {
  '01': {
    icon: <FileWarning className="w-5 h-5" />,
    bg: 'bg-rose-50',
    border: 'border-rose-200',
    text: 'text-rose-600',
    titleColor: 'text-slate-900',
    listColor: 'text-slate-600',
    borderBottom: 'border-slate-100',
  },
  '02': {
    icon: <BrainCircuit className="w-5 h-5" />,
    bg: 'bg-sovereign-900',
    border: 'border-2 border-blue-500/60',
    text: 'text-blue-300 border-blue-400/40 bg-blue-500/20',
    titleColor: 'text-white',
    listColor: 'text-slate-300',
    borderBottom: 'border-slate-800',
  },
  '03': {
    icon: <LayoutDashboard className="w-5 h-5" />,
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    text: 'text-emerald-600',
    titleColor: 'text-slate-900',
    listColor: 'text-slate-600',
    borderBottom: 'border-slate-100',
  },
};

const STAGE_META: Record<string, { badge: string; sub: string; icon: React.ReactNode; accentColor: string }> = {
  '01': {
    badge: 'STEP 01 • LEGACY BURDEN',
    sub: 'Avg. Acquisition Cycle: 28+ Months',
    icon: <ArrowRight className="w-4 h-4" />,
    accentColor: 'text-rose-700',
  },
  '02': {
    badge: 'STEP 02 • ZAMEENAI CORE',
    sub: '99.4% Extraction F1 • 1.1m GIS Accuracy',
    icon: <ArrowRight className="w-4 h-4" />,
    accentColor: 'text-sky-300',
  },
  '03': {
    badge: 'STEP 03 • UNIFIED COMMAND',
    sub: '52% Faster Statutory Turnaround',
    icon: <Check className="w-4 h-4" />,
    accentColor: 'text-emerald-700',
  },
};

export default function ProblemToSolution({ lang }: ProblemToSolutionProps) {
  const isHi = lang === 'hi';
  const isBn = lang === 'bn';

  return (
    <section id="paradigm" className="py-16 lg:py-20 px-4 sm:px-6 lg:px-10 cadastral-grid-light border-b border-paper-200">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <span className="inline-block px-3 py-1 rounded-full bg-emerald-900/10 text-emerald-800 font-mono text-xs font-semibold mb-3">
            The Strategic Paradigm Shift
          </span>
          <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-slate-900">
            From Fragmented Revenue Silos to a Unified Sovereign Grid
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
            {isHi
              ? 'ज़मीन एआई सदियों पुरानी प्रांतीय राजस्व लेज़रों को न्यूरल एआई पार्सिंग, उपग्रह सीमा सत्यापन और वैधानिक आरएफसीटीएलएआरआर निर्णय समर्थन से जोड़ता है।'
              : isBn
              ? 'জামিন এআই শতাধিক বছর পúrনো প্রদ territoriale রাজस्व লেজারকে নিউরাল এআই পার্সিং, উপগ্রহ সীমা যাচাইকরণ এবং বৈधानিক আরএফসিটিএলএআরআর সিদ্ধান্ত-Sahayak থেকে 연결 করে।'
              : 'ZAMEENAI bridges centuries-old vernacular revenue ledgers with neural AI parsing, satellite boundary validation, and statutory RFCTLARR decision support.'}
          </p>
        </div>

        {/* Progression Ruler */}
        <div className="hidden lg:flex items-center justify-between max-w-4xl mx-auto mb-8 px-12">
          {[
            { step: '01', label: 'LEGACY BOTTLENECK', color: 'text-rose-700', dot: 'bg-rose-600' },
            { step: '02', label: 'ZAMEENAI ENGINE', color: 'text-blue-700', dot: 'bg-blue-600' },
            { step: '03', label: 'UNIFIED GOVERNANCE', color: 'text-emerald-700', dot: 'bg-emerald-600' },
          ].map((item, idx) => (
            <React.Fragment key={item.step}>
              <div className="flex items-center gap-2 text-xs font-mono font-semibold">
                <span className={`w-3 h-3 rounded-full ${item.dot}`} />
                <span className={item.color}>{`0${parseInt(item.step)}. ${item.label}`}</span>
              </div>
              {idx < 2 && (
                <div className="flex-1 h-1 mx-4 rounded-full bg-slate-200 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-rose-500 via-blue-600 to-emerald-500" />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* 3-Column Comparison Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PROBLEM_SOLUTION_STEPS.map((step, idx) => {
            const isCore = step.stepNumber === '02';
            const config = STAGE_CONFIG[step.stepNumber];
            const meta = STAGE_META[step.stepNumber];
            const points = isHi ? step.pointsHi : isBn ? step.pointsBn : step.points;
            const checkIcon = isCore ? <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" /> : <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />;

            return (
              <div
                key={step.stepNumber}
                className={`p-6 sm:p-7 rounded-2xl border shadow-sm hover:border-${isCore ? 'blue-400' : isHi || isBn ? 'emerald-400' : 'rose-300'}/50 transition-colors ${
                  isCore
                    ? 'bg-sovereign-900 text-white border-2 border-blue-500/60 shadow-xl shadow-sovereign-900/15 relative overflow-hidden'
                    : 'bg-white border-slate-200/90'
                } ${isCore ? '' : 'hover:border-rose-300 hover:border-emerald-400'}`}
              >
                {isCore && (
                  <div className="absolute top-0 right-0 w-36 h-36 bg-blue-500/15 rounded-full blur-2xl pointer-events-none" />
                )}
                <div className="flex items-center justify-between mb-5 relative z-10">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${config.bg} ${config.border} ${config.text}`}>
                    {config.icon}
                  </div>
                  <span className={`px-2.5 py-1 rounded-md font-mono-code text-[11px] font-semibold ${isCore ? 'bg-blue-500/20 text-blue-300 border-blue-400/30' : isCore ? '' : 'bg-rose-50 text-rose-700 border-rose-200'}`}>
                    {meta.badge}
                  </span>
                </div>
                <h3 className={`font-display font-bold text-xl mb-3 ${config.titleColor}`}>
                  {isHi ? step.titleHi : isBn ? step.titleBn : step.title}
                </h3>
                <ul className="space-y-3 text-sm ${config.listColor}">
                  {points.map((point: string, pIdx: number) => (
                    <li key={pIdx} className="flex items-start gap-2.5">
                      {checkIcon}
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <div className={`mt-6 pt-4 border-t ${config.borderBottom} flex items-center justify-between text-xs font-mono-code ${isCore ? 'text-sky-300' : isCore ? '' : 'text-rose-700'}`}>
                  <span>{meta.sub}</span>
                  {meta.icon}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}






