import React from 'react';
import { motion, cubicBezier } from 'framer-motion';
import {
  Layers,
  Database,
  CloudCog,
  Globe,
  Landmark,
} from 'lucide-react';
import { Language } from '../../utils/types';
import { INFRASTRUCTURE_NODES } from '../../data/zameenaiHomeData';
import { ScrollReveal } from './ScrollReveal';


const INFRA_ICONS: Record<string, React.ReactNode> = {
  layers: <Layers className="w-4 h-4 text-slate-400" />,
  database: <Database className="w-4 h-4 text-slate-400" />,
  cloud: <CloudCog className="w-4 h-4 text-slate-400" />,
  globe: <Globe className="w-4 h-4 text-slate-400" />,
  landmark: <Landmark className="w-4 h-4 text-slate-400" />,
};

interface InstitutionalFrameworkRailProps {
  lang: Language;
}

export default function InstitutionalFrameworkRail({ lang }: InstitutionalFrameworkRailProps) {
  const isHi = lang === 'hi';
  const isBn = lang === 'bn';

  return (
    <section className="bg-sovereign-900/30 border-t border-slate-800/50 border-b border-slate-800/50 py-12 px-4 sm:px-6 lg:px-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-8">
        <motion.div
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: cubicBezier(0.22, 1, 0.36, 1) }}
        >
          <span className="text-[11px] font-mono font-semibold uppercase tracking-widest text-emerald-400">
            Sovereign Interoperability Backbone
          </span>
          <h2 className="font-display font-bold text-lg sm:text-xl text-white">
            Institutional Framework &amp; Digital Public Infrastructure
          </h2>
        </motion.div>
        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400 self-start sm:self-center">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          Real-Time API Bridges Active (28 States &amp; 8 UTs)
        </span>
      </div>

      {/* Connected Architectural Ledger Rail */}
      <ScrollReveal once={false} className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {INFRASTRUCTURE_NODES.map((node: typeof INFRASTRUCTURE_NODES[number], idx: number) => {
          const isLast = idx === INFRASTRUCTURE_NODES.length - 1;
          const Icon = INFRA_ICONS[node.iconKey] || <Layers className="w-4 h-4 text-slate-400" />;
          return (
            <motion.div
              key={node.id}
              whileHover={{ y: -4 }}
              className={`group p-4 rounded-xl bg-sovereign-850/50 border border-slate-700/50 hover:border-${node.accent}-500/60 transition-colors duration-300 flex flex-col justify-between ${isLast ? 'sm:col-span-2 lg:col-span-1' : ''}`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-sovereign-800 border border-slate-700 text-${node.accent}-400 group-hover:bg-${node.accent}-500/20 group-hover:text-${node.accent}-300 group-hover:border-${node.accent}-500/40 transition-colors duration-300`}>
                  {node.label}
                </span>
                {Icon}
              </div>
              <h3 className="font-display font-bold text-sm text-slate-200 group-hover:text-white transition-colors duration-300">
                {node.title}
              </h3>
              <p className="text-xs text-slate-500 group-hover:text-slate-300 mt-1 transition-colors duration-300">
                {isHi ? node.descHi : isBn ? node.descBn : node.desc}
              </p>
            </motion.div>
          );
        })}
      </ScrollReveal>
    </section>
  );
}
