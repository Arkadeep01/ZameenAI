import React from 'react';
import { TRANSPARENCY_KPIS } from '../../utils/portalData';
import { Language } from '../../utils/types';
import {
  FileCheck2,
  IndianRupee,
  Compass,
  ShieldCheck,
  ShieldAlert,
  ArrowRight,
} from 'lucide-react';

interface TransparencyStatsProps {
  lang: Language;
  onOpenCitizenModal: () => void;
}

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

export default function TransparencyStats({ lang, onOpenCitizenModal }: TransparencyStatsProps) {
  const isHi = lang === 'hi';
  const isBn = lang === 'bn';

  return (
    <section id="transparency-stats" className="py-16 lg:py-20 px-4 sm:px-6 lg:px-10 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-blue-700">
              Live Telemetry Feed
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-slate-900 mt-1">
              National Transparency &amp; Impact Metrics
            </h2>
            <p className="text-slate-600 text-sm mt-1">
              {isHi
                ? 'केंद्रीय पीएफएमएस ट्रेजरी, राज्य भू-अभिलेख रजिस्ट्रियों और इसरो भूवन जीआईएस सर्वरों से सीधे सिंक्रोनाइज़्ड।'
                : isBn
                ? 'সেন্ট্রাল পিএফএমএস ট্রেজারি, রাজ্য ভূমি রেজিস্ট্রি এবং ইসরো ভূভান জিআইএস সার্ভারের সাথে সরাসরি সিঙ্ক্রোনাইজড।'
                : 'Directly synchronized with Central PFMS Treasury, State Land Registries, and ISRO Bhuvan GIS servers.'}
            </p>
          </div>
          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-mono font-semibold self-start">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Central Server: Live Synced</span>
          </div>
        </div>

        {/* 4 Tabular-Numeral Impact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {TRANSPARENCY_KPIS.map((kpi, idx) => {
            const color = KPI_COLORS[kpi.id];
            return (
              <div
                key={kpi.id}
                className="p-6 rounded-2xl bg-paper-50 border border-paper-200"
              >
                <div className="flex items-center justify-between text-xs font-mono text-slate-500 mb-2">
                  <span>{isHi ? kpi.unitHi : isBn ? kpi.unitBn : kpi.unit}</span>
                  {KPI_ICONS[kpi.id]}
                </div>
                <div className={`font-display font-extrabold text-3xl sm:text-4xl text-${color}-700 font-mono`}>
                  {kpi.value}
                </div>
                <p className={`text-xs text-slate-600 mt-2`}>
                  {isHi ? kpi.subtextHi : isBn ? kpi.subtextBn : kpi.subtext}
                </p>
              </div>
            );
          })}
        </div>

        {/* Citizen Verification Callout Banner */}
        <div className="p-6 sm:p-7 rounded-2xl bg-gradient-to-r from-sovereign-900 via-sovereign-850 to-sovereign-900 text-white border border-slate-700 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 shadow-xl">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400 shrink-0">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg text-white">
                Zero-Leakage Direct Benefit Transfer (DBT) Guarantee
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">
                {isHi
                  ? 'सभी भूमि क्षतिपूर्ति पुरस्कार इलेक्ट्रॉनिक रूप से आरबीआई और पीएफएमएस के माध्यम से सत्यापित भूमि मालिक बैंक खातों में सीधे वितरित किए जाते हैं। अपना खसरा स्थिति कभी भी सत्यापित करें।'
                  : isBn
                  ? 'সমস্ত ভূমি ক্ষতিপূরণ অওয়ার্ড ইলেকট্রনিকভাবে আরবিআই এবং পিএফএমএস-এর মাধ্যমে যাচাইকৃত ভূমিমালিকের ব্যাংক অ্যাকাউন্টে সরাসরি বিতরণ করা হয়। اپন খসরা standing যাচাই করুন।'
                  : 'All land compensation awards are disbursed electronically through RBI & PFMS directly into verified landowner bank accounts. Verify your Khasra status anytime.'}
              </p>
            </div>
          </div>
          <button
            onClick={onOpenCitizenModal}
            className="px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-sovereign-950 font-bold text-xs sm:text-sm inline-flex items-center gap-2 shrink-0 shadow-lg"
          >
            <span>{isHi ? 'मेरी भूमि पुरस्कार सत्यापित करें' : isBn ? 'আমার ভূমি পুরস্কার যাচাই করুন' : 'Verify My Land Award'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
