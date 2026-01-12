import React from 'react';
import { motion } from 'framer-motion';
import { InfoIcon, TrendingUpIcon, TargetIcon } from 'lucide-react';
const currentGrowth = 24.5;
const targetGrowth = 30;
const previousGrowth = 18.2;
const getGaugeColor = (value: number) => {
  if (value >= 25) return '#10b981';
  if (value >= 15) return '#3b82f6';
  if (value >= 10) return '#f59e0b';
  return '#ef4444';
};
const getGaugeRotation = (value: number) => {
  const maxValue = 40;
  const percentage = Math.min(value / maxValue, 1);
  return -90 + percentage * 180;
};
export function GrowthGaugeChart() {
  const rotation = getGaugeRotation(currentGrowth);
  const color = getGaugeColor(currentGrowth);
  const isOnTarget = currentGrowth >= targetGrowth * 0.8;
  return <motion.div initial={{
    opacity: 0,
    y: 10
  }} animate={{
    opacity: 1,
    y: 0
  }} transition={{
    duration: 0.4,
    delay: 0.5
  }} className="bg-white border border-slate-200 rounded-lg p-4 h-[380px] w-full flex flex-col">
      <div className="flex justify-between items-start mb-2">
        <div>
          <div className="flex items-center gap-1.5">
            <h3 className="text-xs font-semibold text-slate-900">
              Growth Rate
            </h3>
            <div className="group relative">
              <InfoIcon className="w-3 h-3 text-slate-400 cursor-help" />
              <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 hidden group-hover:block w-56 p-2 bg-slate-800 text-white text-[10px] rounded shadow-xl z-10">
                Month-over-month revenue growth rate compared to quarterly
                target.
              </div>
            </div>
          </div>
          <p className="text-[10px] text-slate-400 mt-0.5">
            MoM Revenue Growth (Current Quarter)
          </p>
        </div>
      </div>

      {/* Gauge */}
      <div className="flex-1 flex items-center justify-center relative">
        <svg width="240" height="180" viewBox="0 0 240 180" className="overflow-visible">
          {/* Background arc */}
          <path d="M 30 150 A 90 90 0 0 1 210 150" fill="none" stroke="#f1f5f9" strokeWidth="24" strokeLinecap="round" />

          {/* Colored arc */}
          <motion.path d="M 30 150 A 90 90 0 0 1 210 150" fill="none" stroke={color} strokeWidth="24" strokeLinecap="round" strokeDasharray="282.7" initial={{
          strokeDashoffset: 282.7
        }} animate={{
          strokeDashoffset: 282.7 - 282.7 * Math.min(currentGrowth / 40, 1)
        }} transition={{
          duration: 1.5,
          ease: 'easeOut'
        }} />

          {/* Target marker */}
          <g transform={`rotate(${getGaugeRotation(targetGrowth)} 120 150)`}>
            <line x1="120" y1="60" x2="120" y2="75" stroke="#64748b" strokeWidth="2" strokeDasharray="4 4" />
            <circle cx="120" cy="75" r="3" fill="#64748b" />
          </g>

          {/* Needle */}
          <motion.g initial={{
          rotate: -90
        }} animate={{
          rotate: rotation
        }} transition={{
          duration: 1.5,
          ease: 'easeOut'
        }} style={{
          transformOrigin: '120px 150px'
        }}>
            <path d="M 120 150 L 118 80 L 120 75 L 122 80 Z" fill="#1e293b" />
            <circle cx="120" cy="150" r="8" fill="#1e293b" />
            <circle cx="120" cy="150" r="4" fill="white" />
          </motion.g>

          {/* Scale markers */}
          {[0, 10, 20, 30, 40].map(value => {
          const angle = -90 + value / 40 * 180;
          const rad = angle * Math.PI / 180;
          const x1 = 120 + 85 * Math.cos(rad);
          const y1 = 150 + 85 * Math.sin(rad);
          const x2 = 120 + 95 * Math.cos(rad);
          const y2 = 150 + 95 * Math.sin(rad);
          const textX = 120 + 105 * Math.cos(rad);
          const textY = 150 + 105 * Math.sin(rad);
          return <g key={value}>
                <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#94a3b8" strokeWidth="1.5" />
                <text x={textX} y={textY} textAnchor="middle" fontSize="10" fill="#64748b" dominantBaseline="middle">
                  {value}%
                </text>
              </g>;
        })}
        </svg>

        {/* Center value */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 translate-y-4 text-center">
          <motion.div initial={{
          scale: 0
        }} animate={{
          scale: 1
        }} transition={{
          duration: 0.5,
          delay: 1
        }} className="text-3xl font-bold text-slate-900 font-mono">
            {currentGrowth}%
          </motion.div>
          <div className="text-[10px] text-slate-500 font-medium uppercase tracking-wide mt-1">
            Current Rate
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 border-t border-slate-100 pt-3">
        <div className="text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <TargetIcon className="w-3 h-3 text-slate-400" />
            <span className="text-[10px] font-semibold text-slate-600">
              Target
            </span>
          </div>
          <p className="text-sm font-bold text-slate-900 font-mono">
            {targetGrowth}%
          </p>
          <p className={`text-[10px] font-medium mt-0.5 ${isOnTarget ? 'text-emerald-600' : 'text-rose-600'}`}>
            {isOnTarget ? 'On track' : `${(targetGrowth - currentGrowth).toFixed(1)}% gap`}
          </p>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <TrendingUpIcon className="w-3 h-3 text-slate-400" />
            <span className="text-[10px] font-semibold text-slate-600">
              vs Last Month
            </span>
          </div>
          <p className="text-sm font-bold text-slate-900 font-mono">
            {previousGrowth}%
          </p>
          <p className="text-[10px] font-medium text-emerald-600 mt-0.5">
            +{(currentGrowth - previousGrowth).toFixed(1)}pp
          </p>
        </div>
      </div>
    </motion.div>;
}