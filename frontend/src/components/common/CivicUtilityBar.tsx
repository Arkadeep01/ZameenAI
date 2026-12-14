import React, { useCallback } from 'react';
import { ArrowDownToLine, Contrast, Languages } from 'lucide-react';
import { Language } from '../../utils/types';

interface CivicUtilityBarProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  fontSize: 'normal' | 'large' | 'larger';
  onFontSizeChange: (size: 'normal' | 'large' | 'larger') => void;
  highContrast: boolean;
  onToggleHighContrast: () => void;
  onSkipToMain: (e: React.MouseEvent | React.KeyboardEvent) => void;
}

export default function CivicUtilityBar({
  lang,
  onLanguageChange,
  fontSize,
  onFontSizeChange,
  highContrast,
  onToggleHighContrast,
  onSkipToMain,
}: CivicUtilityBarProps) {
  const isHi = lang === 'hi';
  const isBn = lang === 'bn';
  const langLabel = isHi ? 'हिन्दी' : isBn ? 'বাংলা' : 'English';

  const handleFontSize = useCallback(
    (size: 'normal' | 'large' | 'larger') => {
      onFontSizeChange(size);
    },
    [onFontSizeChange],
  );

  return (
    <div
      id="civic-utility-bar"
      className="w-full border-b border-slate-800/80 bg-[#06131a]/95 backdrop-blur text-slate-300 text-xs"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-1.5 flex items-center justify-between gap-3">
        <div className="min-w-0 flex items-center gap-2.5 overflow-hidden whitespace-nowrap">
          <span className="inline-flex items-center gap-1.5 font-semibold text-white tracking-wide shrink-0">
            <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />
            <span data-i18n="gov_india">Government of India</span>
          </span>
          <span className="text-slate-600 shrink-0">|</span>
          <span className="hidden sm:inline text-slate-300 truncate">
            {isHi ? 'ग्रामीण विकास मंत्रालय' : isBn ? 'গ্রামীণ উন্নয়ন মন্ত্রক' : 'Ministry of Rural Development'}
          </span>
          <span className="hidden md:inline text-slate-600 shrink-0">|</span>
          <span className="hidden md:inline text-emerald-400 font-medium truncate">
            {isHi ? 'भूमि संसाधन विभाग (DoLR)' : isBn ? 'ভূমি সম্পদ বিভাগ (DoLR)' : 'Department of Land Resources (DoLR)'}
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0 whitespace-nowrap">
          <a
            id="skip-link"
            href="#main-content"
            onClick={onSkipToMain}
            className="inline-flex items-center gap-1 text-slate-400 hover:text-white shrink-0"
          >
            <ArrowDownToLine className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">Skip to Main Content</span>
            <span className="sm:hidden">Skip</span>
          </a>
          <span className="hidden lg:inline text-slate-700 shrink-0">|</span>

          <div className="inline-flex items-center bg-sovereign-900 border border-slate-800 rounded-md overflow-hidden shrink-0" role="group" aria-label="Text Size">
            <button
              onClick={() => handleFontSize('normal')}
              className="px-2 py-0.5 text-[11px] hover:bg-slate-800 text-slate-300"
              title="Decrease Font Size"
            >
              A-
            </button>
            <button
              onClick={() => handleFontSize('large')}
              className={`px-2 py-0.5 text-[11px] ${
                fontSize === 'large' ? 'bg-slate-800 text-white font-semibold border-x border-slate-700' : 'hover:bg-slate-800 text-slate-300'
              }`}
              title="Default Font Size"
            >
              A
            </button>
            <button
              onClick={() => handleFontSize('larger')}
              className="px-2 py-0.5 text-[11px] hover:bg-slate-800 text-slate-300"
              title="Increase Font Size"
            >
              A+
            </button>
          </div>

          <button
            onClick={onToggleHighContrast}
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-sovereign-900 border border-slate-800 hover:border-amber-500/60 text-slate-300 hover:text-amber-300 text-[11px] shrink-0"
            title="Toggle High Contrast Mode"
          >
            <Contrast className="w-3 h-3 shrink-0" />
            <span className="hidden sm:inline">{highContrast ? 'Normal' : 'Contrast'}</span>
          </button>

          <button
            onClick={() => onLanguageChange(lang === 'en' ? 'hi' : 'en')}
            className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-emerald-950/80 border border-emerald-700/60 text-emerald-300 hover:bg-emerald-900/70 font-medium text-[11px] shrink-0"
          >
            <Languages className="w-3 h-3 shrink-0" />
            <span id="lang-label">{langLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
