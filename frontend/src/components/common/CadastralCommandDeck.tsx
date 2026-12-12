import React, { useState, useCallback } from 'react';
import { AnimatePresence, motion, cubicBezier } from 'framer-motion';
import {
  Satellite,
  Cpu,
  Clock,
  FileSearch,
  ChevronRight,
  Compass,
} from 'lucide-react';
import { CADASTRAL_PARCELS, STATUTORY_STAGES, STEP_PILLS, type CadastralParcel } from '../../data/zameenaiHomeData';


interface ParcelMarkerProps {
  parcel: CadastralParcel;
  isActive: boolean;
  onSelect: () => void;
}

function ParcelMarker({ parcel, isActive, onSelect }: ParcelMarkerProps) {
  return (
    <motion.g
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onSelect}
      className="cursor-pointer"
    >
      <polygon
        id={`poly-${CADASTRAL_PARCELS.indexOf(parcel)}`}
        points={
          parcel.id === 'LA-UP-2025-0842' ? '55,125 165,105 182,182 68,205' :
          parcel.id === 'LA-UP-2025-0843' ? '172,102 292,78 312,158 190,180' :
          parcel.id === 'LA-MH-2025-1109' ? '300,76 425,52 444,126 320,154' :
          '434,50 552,28 568,102 452,124'
        }
        fill={`rgba(${parcel.color.replace('#', '')}, ${isActive ? '0.35' : '0.16'})`}
        stroke={parcel.color}
        strokeWidth={isActive ? 2.6 : 1.4}
      />
      <text
        x={parcel.id === 'LA-UP-2025-0842' ? 92 : parcel.id === 'LA-UP-2025-0843' ? 215 : parcel.id === 'LA-MH-2025-1109' ? 346 : 478}
        y={parcel.id === 'LA-UP-2025-0842' ? 156 : parcel.id === 'LA-UP-2025-0843' ? 132 : parcel.id === 'LA-MH-2025-1109' ? 106 : 80}
        fill={isActive ? '#ECFDF5' : parcel.id === 'LA-UP-2025-0843' ? '#E0F2FE' : parcel.id === 'LA-MH-2025-1109' ? '#FEF3C7' : '#F3E8FF'}
        fontSize="11"
        fontWeight="700"
        fontFamily="JetBrains Mono"
      >
        {parcel.label}
      </text>
      <text
        x={parcel.id === 'LA-UP-2025-0842' ? 86 : parcel.id === 'LA-UP-2025-0843' ? 208 : parcel.id === 'LA-MH-2025-1109' ? 336 : 468}
        y={parcel.id === 'LA-UP-2025-0842' ? 170 : parcel.id === 'LA-UP-2025-0843' ? 146 : parcel.id === 'LA-MH-2025-1109' ? 120 : 94}
        fill={isActive ? '#6EE7B7' : parcel.id === 'LA-UP-2025-0843' ? '#7DD3FC' : parcel.id === 'LA-MH-2025-1109' ? '#FCD34D' : '#D8B4FE'}
        fontSize="8.5"
        fontFamily="JetBrains Mono"
      >
        {parcel.area.split(' ')[0]} Ha • {parcel.statusLabel}
      </text>
    </motion.g>
  );
}

export default function CadastralCommandDeck() {
  const [activeParcelIndex, setActiveParcelIndex] = useState(0);
  const [statutoryStageIdx, setStatutoryStageIdx] = useState(3);

  const parcel = CADASTRAL_PARCELS[activeParcelIndex];
  const stage = STATUTORY_STAGES[statutoryStageIdx];

  const selectParcel = useCallback((idx: number) => {
    setActiveParcelIndex(idx);
    setStatutoryStageIdx(CADASTRAL_PARCELS[idx].stageIdx);
  }, []);

  return (
    <div className="rounded-2xl bg-sovereign-850/95 border border-slate-700/90 shadow-2xl shadow-black/50 overflow-hidden backdrop-blur-md">
      {/* Deck Top Telemetry Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: cubicBezier(0.22, 1, 0.36, 1) }}
        className="px-4 sm:px-5 py-3 bg-sovereign-950/90 border-b border-slate-800 flex items-center justify-between gap-2"
      >
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-mono text-xs font-semibold tracking-wider text-white uppercase">National Land Acquisition Grid</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-mono text-slate-400 hidden sm:inline">{parcel.geoCoords}</span>
          <span className="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-mono text-[10px] font-semibold">BHUVAN GIS SYNC</span>
        </div>
      </motion.div>

      {/* Interactive SVG Cadastral Corridor Map */}
      <div className="relative p-4 sm:p-5 bg-gradient-to-b from-sovereign-900 to-sovereign-850 border-b border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <div className="text-xs font-semibold text-white flex items-center gap-1.5">
              <Satellite className="w-3.5 h-3.5 text-sky-400" />
              <span>NH-44 Corridor &amp; Freight Express Hub</span>
            </div>
            <p className="text-[11px] text-slate-400 font-mono">Click any cadastral parcel polygon below to inspect live RoR &amp; award status</p>
          </div>
          <span className={`px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-500/40 text-amber-300 font-mono text-xs font-semibold`}>
            {parcel.khasra} Selected
          </span>
        </div>

        {/* Interactive Vector Map Canvas */}
        <div className="relative rounded-xl bg-sovereign-950 border border-slate-800 overflow-hidden h-52 sm:h-56">
          <svg id="cadastral-svg" className="w-full h-full" viewBox="0 0 600 240" fill="none">
            {/* Coordinate Grid Lines */}
            <g stroke="#1E293B" strokeWidth="0.8">
              <line x1="0" y1="60" x2="600" y2="60" />
              <line x1="0" y1="120" x2="600" y2="120" />
              <line x1="0" y1="180" x2="600" y2="180" />
              <line x1="150" y1="0" x2="150" y2="240" />
              <line x1="300" y1="0" x2="300" y2="240" />
              <line x1="450" y1="0" x2="450" y2="240" />
            </g>

            {/* Proposed NH-44 Highway Right-of-Way (RoW) Corridor Band */}
            <path d="M-20 195 Q 240 140, 620 45" stroke="#F59E0B" strokeWidth="34" strokeOpacity="0.12" />
            <path d="M-20 195 Q 240 140, 620 45" stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="8 5" />
            <text x="415" y="74" fill="#FBBF24" fontSize="9" fontFamily="JetBrains Mono" transform="rotate(-13 415 74)">PROPOSED NH-44 RoW (60m)</text>

            {/* Clickable Parcels */}
            {CADASTRAL_PARCELS.map((p: (typeof CADASTRAL_PARCELS)[number], i: number) => (
              <ParcelMarker key={p.id} parcel={p} isActive={i === activeParcelIndex} onSelect={() => selectParcel(i)} />
            ))}

            {/* Active Parcel Radar Ping */}
            <motion.g
              id="map-ping"
              animate={{
                scale: [1, 1.4, 1],
                opacity: [0.6, 0, 0.6],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'linear',
              }}
              transform={`translate(${parcel.coords[0]}, ${parcel.coords[1]})`}
            >
              <circle r="14" fill="none" stroke="#10B981" strokeWidth="1.5" opacity="0.6" />
              <circle r="4" fill="#10B981" />
            </motion.g>
          </svg>

          {/* Bottom-Left Live Telemetry Readout Overlay */}
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: cubicBezier(0.22, 1, 0.36, 1) }}
            className="absolute bottom-2.5 left-2.5 right-2.5 px-3 py-1.5 rounded-lg bg-sovereign-900/90 backdrop-blur-md border border-slate-700/80 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono"
          >
            <span className="text-slate-300">Owner: <strong className="text-white">{parcel.owner}</strong></span>
            <span className="text-emerald-400">Award: <strong className="text-white">{parcel.award}</strong></span>
          </motion.div>
        </div>
      </div>

      {/* Interactive RFCTLARR Statutory Pipeline Stepper */}
      <div className="p-4 sm:p-5 space-y-4">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: cubicBezier(0.22, 1, 0.36, 1) }}
          className="flex items-center justify-between"
        >
          <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">Statutory Acquisition Pipeline</span>
          <span className="text-[11px] font-mono font-semibold text-amber-400">{stage.badge}</span>
        </motion.div>

        {/* 4-Step Interactive Pills */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: cubicBezier(0.22, 1, 0.36, 1) }}
          className="grid grid-cols-4 gap-1.5 p-1 rounded-xl bg-sovereign-950 border border-slate-800" role="tablist"
        >
          {STEP_PILLS.map((label: string, i: number) => (
            <button
              key={label}
              onClick={() => setStatutoryStageIdx(i)}
              className={`stage-tab py-2 px-1.5 rounded-lg text-[11px] font-mono font-medium transition-colors duration-200 ${
                i === statutoryStageIdx
                  ? 'bg-amber-500 text-sovereign-950 shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </motion.div>

        {/* Dynamic Stage Telemetry Box */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: cubicBezier(0.22, 1, 0.36, 1) }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-3"
        >
          <div className="p-3 rounded-xl bg-sovereign-900/90 border border-slate-800">
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-slate-400 flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-emerald-400" /> AI OCR &amp; RoR Accuracy
              </span>
              <span className="font-mono font-bold text-emerald-400">{stage.ocr}</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
              <div className="h-full bg-emerald-500 rounded-full" style={{ width: stage.ocrWidth }} />
            </div>
            <p className="text-[11px] text-slate-400 mt-1.5">{stage.sub1}</p>
          </div>

          <div className="p-3 rounded-xl bg-sovereign-900/90 border border-slate-800">
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-slate-400 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-amber-400" /> Statutory SLA Status
              </span>
              <span className="font-mono font-bold text-amber-300">{stage.sla}</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
              <div className="h-full bg-amber-500 rounded-full" style={{ width: stage.slaWidth }} />
            </div>
            <p className="text-[11px] text-slate-400 mt-1.5">{stage.sub2}</p>
          </div>
        </motion.div>

        {/* Inspect Sample Parcel Dossier CTA */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            // Dossier opened via parent context
          }}
          className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-blue-950/50 border border-blue-400/30 transition-colors"
        >
          <FileSearch className="w-4 h-4" />
          <span>Inspect Sample Parcel Dossier ({parcel.id})</span>
          <ChevronRight className="w-4 h-4" />
        </motion.button>
      </div>
    </div>
  );
}






