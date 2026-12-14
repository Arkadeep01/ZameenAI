import React, { useState, useMemo } from 'react';
import { motion, cubicBezier } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Language } from '../../utils/types';
import { STAKEHOLDER_PERSONAS } from '../../data/zameenaiHomeData';
import { ScrollReveal } from './ScrollReveal';

interface StakeholderPathwaysProps {
  lang: Language;
  onOpenOfficialLogin: (roleId: string) => void;
  onOpenCitizenModal: () => void;
}

const CATEGORY_LABELS: Record<string, { en: string; hi: string; bn: string }> = {
  gov: { en: 'Government & Revenue Officials', hi: 'सरकारी एवं राजस्व अधिकारी', bn: 'সরকারি ও রাজস্ব কর্মকর্তা' },
  public: { en: 'Citizens & System Audits', hi: 'नागरिक एवं सिस्टम ऑडिट', bn: 'নাগরিক ও সিস্টেম অডিট' },
};

interface RoleTheme {
  bg: string;
  hover: string;
  border: string;
  text: string;
  badgeBg: string;
  badgeBorder: string;
  badgeText: string;
}

const DEFAULT_ROLE_THEME: RoleTheme = {
  bg: 'bg-slate-700',
  hover: 'hover:bg-slate-600',
  border: 'border-slate-500',
  text: 'text-slate-700',
  badgeBg: 'bg-slate-50',
  badgeBorder: 'border-slate-200',
  badgeText: 'text-slate-800',
};

const ACCENT_TAILWIND: Record<string, RoleTheme> = {
  blue:   { bg: 'bg-blue-700', hover: 'hover:bg-blue-600', border: 'border-blue-500', text: 'text-blue-700', badgeBg: 'bg-blue-50', badgeBorder: 'border-blue-200', badgeText: 'text-blue-800' },
  indigo: { bg: 'bg-indigo-700', hover: 'hover:bg-indigo-600', border: 'border-indigo-500', text: 'text-indigo-700', badgeBg: 'bg-indigo-50', badgeBorder: 'border-indigo-200', badgeText: 'text-indigo-800' },
  teal:   { bg: 'bg-teal-700', hover: 'hover:bg-teal-600', border: 'border-teal-500', text: 'text-teal-700', badgeBg: 'bg-teal-50', badgeBorder: 'border-teal-200', badgeText: 'text-teal-800' },
  orange: { bg: 'bg-amber-700', hover: 'hover:bg-amber-600', border: 'border-amber-500', text: 'text-amber-700', badgeBg: 'bg-amber-50', badgeBorder: 'border-amber-200', badgeText: 'text-amber-800' },
  navy:   { bg: 'bg-sovereign-900', hover: 'hover:bg-sovereign-800', border: 'border-sovereign-800', text: 'text-sovereign-900', badgeBg: 'bg-sovereign-900/20', badgeBorder: 'border-sovereign-800/50', badgeText: 'text-sovereign-900' },
  emerald:{ bg: 'bg-emerald-700', hover: 'hover:bg-emerald-600', border: 'border-emerald-500', text: 'text-emerald-700', badgeBg: 'bg-emerald-50', badgeBorder: 'border-emerald-200', badgeText: 'text-emerald-800' },
  slate:  { bg: 'bg-slate-700', hover: 'hover:bg-slate-600', border: 'border-slate-500', text: 'text-slate-700', badgeBg: 'bg-slate-50', badgeBorder: 'border-slate-200', badgeText: 'text-slate-800' },
};

const curve = cubicBezier(0.22, 1, 0.36, 1);

const CITIZEN_PANELS: Array<{ heading: string; headingHi: string; headingBn: string; body: string; bodyHi: string; bodyBn: string }> = [
  {
    heading: 'Khasra Status',
    headingHi: 'खसरा स्थिति',
    headingBn: 'খসরা স্ট্যাটাস',
    body: 'Live stage & RoR digitization check',
    bodyHi: 'लाइव चरण एवं आरओआर डिजिटलीकरण जांच',
    bodyBn: 'লাইভ পর্যায় ও আরওর ডিজিটাইজেশন যাচাই',
  },
  {
    heading: 'Sec 15 Objection',
    headingHi: 'धारा 15 आपत्ति',
    headingBn: 'ধারা ১৫ আপত্তি',
    body: 'File digital claims & upload deeds',
    bodyHi: 'डिजिटल दावे दर्ज करें एवं दस्तावेज़ अपलोड करें',
    bodyBn: 'ডিজিটাল দাবি জমা দিন ও নথি আপলোড করুন',
  },
  {
    heading: 'PFMS Credit',
    headingHi: 'पीएफएमएस क्रेडिट',
    headingBn: 'পিএফএমএস ক্রেডিট',
    body: 'Real-time bank DBT payout tracker',
    bodyHi: 'रियल-टाइम बैंक डीबीटी भुगतान ट्रैकर',
    bodyBn: 'রিয়েল-টাইম ব্যাংক ডিবিটি পেমেন্ট ট্র্যাকার',
  },
];

export default function StakeholderPathways({ lang, onOpenOfficialLogin, onOpenCitizenModal }: StakeholderPathwaysProps) {
  const isHi = lang === 'hi';
  const isBn = lang === 'bn';
  const [filter, setFilter] = useState<'all' | 'gov' | 'public'>('all');

  const filteredPersonas = useMemo(() => {
    return STAKEHOLDER_PERSONAS.filter((p) => filter === 'all' || p.category === filter);
  }, [filter]);

  const govCount = STAKEHOLDER_PERSONAS.filter((p) => p.category === 'gov').length;
  const publicCount = STAKEHOLDER_PERSONAS.filter((p) => p.category === 'public').length;

  const personaCategory = (id: string): 'gov' | 'public' => {
    const p = STAKEHOLDER_PERSONAS.find((x) => x.id === id);
    return p ? p.category : 'gov';
  };

  const isCitizen = (id: string) => id === 'citizen';

  // Matches the exact 4-column card sizing from "all" state while eliminating orphan/empty slots:
  // - all (7): 4 top + [command(1), citizen(2), audit(1)]
  // - gov (5): 4 top + [command(1) spanning remaining width or centered in 4-col grid]
  // - public (2): citizen(2) + audit(2) inside a 4-col grid so each keeps its exact "all"-state footprint
  const getCardSpanClass = (id: string) => {
    if (filter === 'all') {
      return isCitizen(id) ? 'lg:col-span-2 md:col-span-2' : 'lg:col-span-1';
    }
    if (filter === 'gov') {
      // Keeps first 4 cards at 1 col each; 5th card (command) spans across to remove the orphan gap
      // without shrinking the 4-col card proportions.
      if (id === 'command' || id === 'mord' || filteredPersonas.length === 5 && STAKEHOLDER_PERSONAS.filter(p => p.category === 'gov').indexOf(STAKEHOLDER_PERSONAS.find(p => p.id === id)!) === 4) {
        return 'md:col-span-2 lg:col-span-4';
      }
      return 'lg:col-span-1';
    }
    // filter === 'public' (2 cards): both span 2 cols in the 4-col grid so citizen keeps its exact width
    return 'md:col-span-2 lg:col-span-2';
  };

  return (
    <section id="stakeholder-pathways" className="py-16 lg:py-20 px-4 sm:px-6 lg:px-10 bg-sovereign-900/30 border-b border-slate-800/50">
      <div>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: curve }}
          >
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-emerald-400">
              Jan Parichay National Single Sign-On
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-white mt-1">
              Stakeholder Pathways
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-2xl">
              Role-specific authenticated workspaces via Jan Parichay SSO for revenue officials and transparent self-service tracking for landowners.
            </p>
          </motion.div>

          <motion.div
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: curve }}
            className="inline-flex flex-wrap p-1 rounded-xl bg-sovereign-800 border border-slate-700 shadow-sm self-start" role="tablist"
          >
            <button
              onClick={() => setFilter('all')}
              className={`stakeholder-filter-btn px-3.5 py-2 rounded-lg text-xs font-semibold ${filter === 'all' ? 'bg-sovereign-900 text-white' : 'text-slate-400 hover:text-white'}`}
            >
              All Stakeholders ({STAKEHOLDER_PERSONAS.length})
            </button>
            <button
              onClick={() => setFilter('gov')}
              className={`stakeholder-filter-btn px-3.5 py-2 rounded-lg text-xs font-semibold ${filter === 'gov' ? 'bg-sovereign-900 text-white' : 'text-slate-400 hover:text-white'}`}
            >
              {CATEGORY_LABELS.gov[isHi ? 'hi' : isBn ? 'bn' : 'en']} ({govCount})
            </button>
            <button
              onClick={() => setFilter('public')}
              className={`stakeholder-filter-btn px-3.5 py-2 rounded-lg text-xs font-semibold ${filter === 'public' ? 'bg-sovereign-900 text-white' : 'text-slate-400 hover:text-white'}`}
            >
              {CATEGORY_LABELS.public[isHi ? 'hi' : isBn ? 'bn' : 'en']} ({publicCount})
            </button>
          </motion.div>
        </div>

        <ScrollReveal once={false} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredPersonas.map((persona) => {
            const cat = personaCategory(persona.id);
            const citizen = isCitizen(persona.id);
            const accent = ACCENT_TAILWIND[persona.accentColor] ?? DEFAULT_ROLE_THEME;
            const spanClass = getCardSpanClass(persona.id);
            const isGovWideRowCard = filter === 'gov' && spanClass.includes('lg:col-span-4');

            return (
              <motion.div
                key={persona.id}
                layout
                whileHover={{ y: -4 }}
                data-category={cat}
                className={`
                  stakeholder-card
                  rounded-2xl
                  p-5 sm:p-6
                  shadow-sm
                  flex flex-col
                  transition-colors duration-300
                  ${spanClass}
                  ${citizen
                    ? 'bg-emerald-900 border-emerald-700 text-white border shadow-md'
                    : 'bg-sovereign-850/50 border-slate-700/50 text-slate-200 border hover:border-slate-500/60'
                  }
                `}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-[10px] font-mono font-bold uppercase tracking-wider ${citizen ? 'text-emerald-300' : 'text-slate-400'}`}>
                    {persona.categoryLabel}
                  </span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border ${accent.badgeBg} ${accent.badgeBorder} ${accent.badgeText}`}>
                    {persona.badge}
                  </span>
                </div>

                <h3 className={`font-display font-bold text-base sm:text-lg ${citizen ? 'text-white' : 'text-white'} leading-snug mb-2`}>
                  {isHi ? persona.titleHi : isBn ? persona.titleBn : persona.title}
                </h3>

                <p className={`text-xs sm:text-sm ${citizen ? 'text-emerald-200/90' : 'text-slate-400'} leading-relaxed mb-4`}>
                  {isHi ? persona.descriptionHi : isBn ? persona.descriptionBn : persona.description}
                </p>

                <div className="flex-1 mb-4 space-y-3">
                  {citizen ? (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {CITIZEN_PANELS.map((panel, idx) => (
                        <div
                          key={idx}
                          className="p-3 sm:p-3.5 rounded-xl bg-emerald-950/50 border border-emerald-800/50"
                        >
                          <h4 className={`text-[10px] sm:text-xs font-bold uppercase tracking-wider text-emerald-300 mb-1`}>
                            {isHi ? panel.headingHi : isBn ? panel.headingBn : panel.heading}
                          </h4>
                          <p className="text-xs sm:text-sm text-emerald-200">
                            {isHi ? panel.bodyHi : isBn ? panel.bodyBn : panel.body}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <ul className={isGovWideRowCard ? 'grid grid-cols-1 md:grid-cols-3 gap-3' : 'space-y-1.5'}>
                      {(isHi ? persona.keyResponsibilitiesHi : isBn ? persona.keyResponsibilitiesBn : persona.keyResponsibilities).map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className={`w-1.5 h-1.5 rounded-full bg-${persona.accentColor}-400 shrink-0 mt-1.5`} />
                          <span className="text-xs sm:text-sm text-slate-400">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (citizen) {
                      onOpenCitizenModal();
                    } else {
                      onOpenOfficialLogin(persona.roleCode);
                    }
                  }}
                  className={`w-full py-2.5 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${citizen
                    ? 'bg-emerald-500 hover:bg-emerald-400 text-sovereign-950 font-bold shadow-lg shadow-emerald-900/30'
                    : `${accent.bg} ${accent.hover} text-white shadow-sm`}
                  `}
                >
                  <span>
                    {citizen
                      ? (isHi ? 'खसरा / सर्वे संख्या खोजें एवं ट्रैक अवार्ड' : isBn ? 'খসরা / সার্ভে নম্বর খুঁজুন ও ট্র্যাক awarded' : 'Search Survey / Khasra No. & Track Award')
                      : (isHi ? `${persona.roleCode} परिचय लॉगिन (SSO)` : isBn ? `${persona.roleCode} পরিচয় লগইন (SSO)` : `Parichay SSO (${persona.badge})`)}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            );
          })}
        </ScrollReveal>
      </div>
    </section>
  );
}