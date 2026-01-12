import React from 'react';
import { PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { motion } from 'framer-motion';
import { InfoIcon } from 'lucide-react';
const data = [{
  subject: 'Growth',
  A: 85,
  B: 70,
  fullMark: 100
}, {
  subject: 'Retention',
  A: 92,
  B: 85,
  fullMark: 100
}, {
  subject: 'NPS',
  A: 75,
  B: 60,
  fullMark: 100
}, {
  subject: 'LTV/CAC',
  A: 65,
  B: 80,
  fullMark: 100
}, {
  subject: 'Activation',
  A: 88,
  B: 75,
  fullMark: 100
}, {
  subject: 'Efficiency',
  A: 70,
  B: 65,
  fullMark: 100
}];
const CustomTooltip = ({
  active,
  payload,
  label
}: any) => {
  if (active && payload && payload.length) {
    return <div className="bg-white border border-slate-200 p-3 shadow-lg rounded-lg z-50">
        <p className="text-xs font-bold text-slate-900 mb-2">{label}</p>
        <div className="space-y-1">
          <p className="text-xs text-slate-600 flex justify-between gap-4">
            <span className="text-blue-600 font-medium">Actual:</span>
            <span className="font-mono font-medium">{payload[0].value}%</span>
          </p>
          <p className="text-xs text-slate-600 flex justify-between gap-4">
            <span className="text-slate-400 font-medium">Target:</span>
            <span className="font-mono font-medium">{payload[1].value}%</span>
          </p>
        </div>
      </div>;
  }
  return null;
};
export function MetricComparisonChart() {
  return <motion.div initial={{
    opacity: 0,
    y: 10
  }} animate={{
    opacity: 1,
    y: 0
  }} transition={{
    duration: 0.4,
    delay: 0.6
  }} className="bg-white border border-slate-200 rounded-lg p-4 h-[320px] w-full flex flex-col">
      <div className="flex justify-between items-start mb-2">
        <div>
          <div className="flex items-center gap-1.5">
            <h3 className="text-xs font-semibold text-slate-900">
              Health Score
            </h3>
            <div className="group relative">
              <InfoIcon className="w-3 h-3 text-slate-400 cursor-help" />
              <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 hidden group-hover:block w-48 p-2 bg-slate-800 text-white text-[10px] rounded shadow-xl z-10">
                Comparison of key health metrics against quarterly targets.
              </div>
            </div>
          </div>
          <p className="text-[10px] text-slate-400 mt-0.5">
            Actual vs Target Performance
          </p>
        </div>
      </div>

      <div className="flex-1 min-h-0 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
            <PolarGrid stroke="#e2e8f0" />
            <PolarAngleAxis dataKey="subject" tick={{
            fontSize: 10,
            fill: '#64748b'
          }} />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
            <Radar name="Actual" dataKey="A" stroke="#3b82f6" strokeWidth={2} fill="#3b82f6" fillOpacity={0.2} />
            <Radar name="Target" dataKey="B" stroke="#94a3b8" strokeWidth={1} strokeDasharray="4 4" fill="#94a3b8" fillOpacity={0.1} />
            <Legend verticalAlign="bottom" height={24} iconSize={8} wrapperStyle={{
            fontSize: '11px'
          }} />
            <Tooltip content={<CustomTooltip />} />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>;
}