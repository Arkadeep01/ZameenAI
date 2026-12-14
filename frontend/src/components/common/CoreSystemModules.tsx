import React from 'react';
import { motion, cubicBezier } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Language } from '../../utils/types';
import { CORE_MODULES } from '../../data/zameenaiHomeData';
import { ScrollReveal } from './ScrollReveal';

interface CoreSystemModulesProps {
  lang: Language;
  onSelectModule: (module: typeof CORE_MODULES[number]) => void;
}

const MODULE_ACCENTS: Record<string, string> = {
  'ai-extraction': 'emerald',
  'rbac-workflow': 'blue',
  'gis-spatial': 'indigo',
  'exec-dashboard': 'amber',
};

const getModuleIcon = (iconName: string, className: string) => {
  switch (iconName) {
    case 'FileSearch':
      return <FileSearchIcon className={className} />;
    case 'ShieldCheck':
      return <ShieldCheckIcon className={className} />;
    case 'MapPin':
      return <MapPinIcon className={className} />;
    case 'BarChart3':
      return <BarChart3Icon className={className} />;
    default:
      return <FileSearchIcon className={className} />;
  }
};

const FileSearchIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M21 21l-6-6m2-4a7 7 0 1 1-7-7 7 7 0 0 1 7 7Z" />
    <rect x="1" y="11" width="7" height="7" />
  </svg>
);
const ShieldCheckIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
    <path d="M12 14l2 2 4-4" />
  </svg>
);
const MapPinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);
const BarChart3Icon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <line x1="18" y1="20" x2="18" y2="10" />
    <line x1="12" y1="20" x2="12" y2="4" />
    <line x1="6" y1="20" x2="6" y2="14" />
  </svg>
);

export default function CoreSystemModules({ lang, onSelectModule }: CoreSystemModulesProps) {
  const isHi = lang === 'hi';
  const isBn = lang === 'bn';

  return (
    <section id="modules" className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 xl:px-10 bg-sovereign-900/30 border-t border-slate-800/50 border-b border-slate-800/50">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: cubicBezier(0.22, 1, 0.36, 1) }}
            className="min-w-0 flex-1 text-left"
          >
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-blue-400">
              Sovereign Architecture
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-white mt-1">
              Core System Modules
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-2 leading-relaxed max-w-4xl">
              {isHi
                ? 'स्वचालित RoR/Jamabandi पार्सिंग, RBAC अनुमोदन वर्कफ़्लो, PFMS DBT एकीकरण, और रीयल-टाइम इंटरैक्टिव GIS पाइपलाइन। लाइव इंटरैक्टिव सैंडबॉक्स लॉन्च करने के लिए किसी भी मॉड्यूल पर क्लिक करें।'
                : isBn
                ? 'স্বয়ংক্রিয় RoR/Jamabandi পার্সিং, RBAC অনুমোদন ওয়ার্কফ্লো, PFMS DBT ইন্টিগ্রেশন এবং রিয়েল-টাইম ইন্টারঅ্যাক্টিভ GIS পাইপলাইন। লাইভ ইন্টারঅ্যাক্টিভ স্যান্ডবক্স চালু করতে যেকোনো মডিউলে ক্লিক করুন।'
                : 'Automated RoR/Jamabandi parsing, RBAC approval workflows, PFMS DBT integration, and real-time interactive GIS pipelines. Click any module to launch its live interactive sandbox.'}
            </p>
          </motion.div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-sovereign-800 border border-slate-700 text-xs font-mono text-slate-300 shrink-0 self-start md:self-end max-w-full">
            <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
            <span className="min-w-0">ISO 27001 &amp; STQC Certified Stack</span>
          </div>
        </div>

        {/* 4 Module Cards */}
        <ScrollReveal once={false} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CORE_MODULES.map((module: typeof CORE_MODULES[number]) => {
            const accent = MODULE_ACCENTS[module.id] ?? 'blue';
            return (
              <motion.div
                key={module.id}
                whileHover={{ y: -6 }}
                className={`bg-sovereign-850/50 rounded-2xl border border-slate-700/50 shadow-sm p-6 flex flex-col justify-between text-left group hover:border-${accent}-400/70 transition-colors duration-300`}
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center bg-${accent}-900/20 border border-${accent}-500/30 text-${accent}-400 group-hover:bg-${accent}-500/25 group-hover:border-${accent}-400 group-hover:text-${accent}-300 transition-colors duration-300`}>
                      {getModuleIcon(module.icon, 'w-5 h-5')}
                    </div>
                    <span className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-sovereign-800 border border-slate-700 text-slate-300 group-hover:bg-${accent}-500/20 group-hover:text-${accent}-300 group-hover:border-${accent}-500/40 transition-colors duration-300`}>
                      {isHi ? module.tagHi : isBn ? module.tagBn : module.tag}
                    </span>
                  </div>

                  <h3 className={`font-display font-bold text-lg text-slate-100 leading-snug mb-2 group-hover:text-white transition-colors duration-300`}>
                    {isHi ? module.titleHi : isBn ? module.titleBn : module.title}
                  </h3>

                  <p className="text-xs text-slate-400 leading-relaxed mb-5 group-hover:text-slate-300 transition-colors duration-300">
                    {isHi ? module.descriptionHi : isBn ? module.descriptionBn : module.description}
                  </p>

                  <div className="p-3 rounded-xl bg-sovereign-800 border border-slate-700 mb-4">
                    <div className="font-mono font-bold text-lg text-white">
                      {module.sampleMetric}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      {isHi ? module.sampleMetricLabelHi : isBn ? module.sampleMetricLabelBn : module.sampleMetricLabel}
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/50">
                  <button
                    type="button"
                    onClick={() => onSelectModule(module)}
                    className={`w-full py-2.5 px-3 rounded-xl bg-${accent}-600 hover:bg-${accent}-500 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors duration-300 cursor-pointer`}
                  >
                    <span>
                      {isHi ? 'विशेष विवरण और सैंडबॉक्स देखें' : isBn ? 'স্পেসিফিকেশন ও স্যান্ডবক্স দেখুন' : 'Inspect Spec & Sandbox'}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </ScrollReveal>
      </div>
    </section>
  );
}
