import React from "react";
import { motion, cubicBezier } from "framer-motion";
import {
  FileWarning,
  BrainCircuit,
  LayoutDashboard,
  ArrowRight,
  XCircle,
  CheckCircle2,
} from "lucide-react";
import { Language } from "../../utils/types";
import { PARADIGM_STEPS } from "../../data/zameenaiHomeData";
import { ScrollReveal } from "./ScrollReveal";

const STAGE_CONFIG: Record<
  string,
  {
    icon: React.ReactNode;
    bg: string;
    border: string;
    text: string;
    titleColor: string;
    listColor: string;
    borderBottom: string;
    cardBg: string;
    cardBorder: string;
    badge: string;
  }
> = {
  "01": {
    icon: <FileWarning className="w-5 h-5 text-rose-400" />,
    bg: "bg-rose-900/10",
    border: "border border-rose-900/20",
    text: "text-rose-400",
    titleColor: "text-white",
    listColor: "text-slate-400",
    borderBottom: "border-slate-800/50",
    cardBg: "bg-sovereign-850/50",
    cardBorder: "border-slate-700/50",
    badge: "bg-rose-900/20 text-rose-300 border border-rose-800/40",
  },
  "02": {
    icon: <BrainCircuit className="w-5 h-5 text-blue-400" />,
    bg: "bg-blue-900/15",
    border: "border-2 border-blue-500/60",
    text: "text-blue-300",
    titleColor: "text-white",
    listColor: "text-slate-300",
    borderBottom: "border-slate-800/50",
    cardBg: "bg-sovereign-900",
    cardBorder: "border-2 border-blue-500/60",
    badge: "bg-blue-500/20 text-blue-300 border-blue-400/30",
  },
  "03": {
    icon: <LayoutDashboard className="w-5 h-5 text-emerald-400" />,
    bg: "bg-emerald-900/10",
    border: "border border-emerald-900/20",
    text: "text-emerald-400",
    titleColor: "text-white",
    listColor: "text-slate-400",
    borderBottom: "border-slate-800/50",
    cardBg: "bg-sovereign-850/50",
    cardBorder: "border-slate-700/50",
    badge: "bg-emerald-900/20 text-emerald-300 border border-emerald-800/40",
  },
};

interface StrategicParadigmShiftProps {
  lang: Language;
}

export default function StrategicParadigmShift({
  lang,
}: StrategicParadigmShiftProps) {
  const isHi = lang === "hi";
  const isBn = lang === "bn";

  return (
    <section
      id="paradigm"
      className="py-16 lg:py-20 px-4 sm:px-6 lg:px-8 xl:px-10 cadastral-grid-dark border-b border-slate-800/50 bg-sovereign-900/30"
    >
      <div className="w-full mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: cubicBezier(0.22, 1, 0.36, 1) }}
            className="w-full text-center"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 text-emerald-400 font-mono text-xs font-semibold tracking-wide mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              The Strategic Paradigm Shift
            </span>

            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-white ">
              From Fragmented Revenue Silos to a Unified Sovereign Grid
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-3 leading-relaxed max-w-4xl mx-auto">
              ZAMEENAI bridges centuries-old vernacular revenue ledgers with
              neural AI parsing, satellite boundary validation, and statutory
              RFCTLARR decision support.
            </p>
          </motion.div>
        </div>

        {/* Progression Ruler */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            duration: 0.6,
            ease: cubicBezier(0.22, 1, 0.36, 1),
          }}
          className="hidden lg:flex w-full max-w-6xl mx-auto items-center justify-between mb-8 px-12"
        >
          {[
            {
              step: "01",
              label: "LEGACY BOTTLENECK",
              color: "text-rose-400",
              dot: "bg-rose-500",
            },
            {
              step: "02",
              label: "ZAMEENAI ENGINE",
              color: "text-blue-400",
              dot: "bg-blue-500",
            },
            {
              step: "03",
              label: "UNIFIED GOVERNANCE",
              color: "text-emerald-400",
              dot: "bg-emerald-500",
            },
          ].map((item, idx) => (
            <React.Fragment key={item.step}>
              <div className="flex shrink-0 items-center gap-2 whitespace-nowrap text-xs font-mono font-semibold">
                <span className={`w-3 h-3 shrink-0 rounded-full ${item.dot}`} />
                <span className={item.color}>
                  {`${item.step}. ${item.label}`}
                </span>
              </div>

              {idx < 2 && (
                <div className="flex-1 min-w-0 h-1 mx-4 rounded-full bg-slate-800 overflow-hidden">
                  <div className="h-full w-full bg-gradient-to-r from-rose-500 via-blue-600 to-emerald-500" />
                </div>
              )}
            </React.Fragment>
          ))}
        </motion.div>

        {/* 3-Column Comparison Cards */}
        <ScrollReveal
          once={false}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          {PARADIGM_STEPS.map((step: (typeof PARADIGM_STEPS)[number]) => {
            const isCore = step.stepNumber === "02";
            const config = STAGE_CONFIG[step.stepNumber];
            const points = isHi
              ? step.pointsHi
              : isBn
                ? step.pointsBn
                : step.points;
            const checkIcon = isCore ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            );

            return (
              <motion.div
                key={step.stepNumber}
                whileHover={{ y: -6 }}
                className={`p-6 sm:p-7 rounded-2xl ${config.cardBg} ${config.cardBorder} shadow-sm transition-colors duration-300 group ${isCore ? "shadow-xl shadow-sovereign-900/20 relative overflow-hidden" : ""}`}
              >
                {isCore && (
                  <div className="absolute top-0 right-0 w-36 h-36 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />
                )}
                <div className="flex items-center justify-between mb-5 relative z-10">
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center ${config.bg} ${config.border} ${config.text}`}
                  >
                    {config.icon}
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-md font-mono text-[11px] font-semibold ${config.badge}`}
                  >
                    {isCore ? "STEP 02 — ZAMEENAI CORE" : step.statusBadge}
                  </span>
                </div>
                <h3
                  className={`font-display font-bold text-xl mb-3 ${config.titleColor}`}
                >
                  {isHi ? step.titleHi : isBn ? step.titleBn : step.title}
                </h3>
                <ul className={`space-y-3 text-sm ${config.listColor}`}>
                  {points.map((point: string, pIdx: number) => (
                    <li key={pIdx} className="flex items-start gap-2.5">
                      {checkIcon}
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <div
                  className={`mt-6 pt-4 border-t ${config.borderBottom} flex items-center justify-between text-xs font-mono ${isCore ? "text-sky-300" : "text-rose-400"}`}
                >
                  <span>
                    {isCore ? step.sub : "Avg. Acquisition Cycle: 28+ Months"}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </motion.div>
            );
          })}
        </ScrollReveal>
      </div>
    </section>
  );
}
