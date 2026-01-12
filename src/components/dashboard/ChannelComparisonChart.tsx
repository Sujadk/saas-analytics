import React from 'react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, Legend } from 'recharts';
import { motion } from 'framer-motion';
import { InfoIcon } from 'lucide-react';
const data = [{
  name: 'Nepali SEO',
  visitors: 4500,
  conversions: 320
}, {
  name: 'FB Nepal',
  visitors: 3200,
  conversions: 180
}, {
  name: 'Insta Nepal',
  visitors: 2800,
  conversions: 140
}, {
  name: 'Referral',
  visitors: 1900,
  conversions: 210
}, {
  name: 'Direct',
  visitors: 1500,
  conversions: 190
}, {
  name: 'LinkedIn',
  visitors: 800,
  conversions: 45
}];
const CustomTooltip = ({
  active,
  payload,
  label
}: any) => {
  if (active && payload && payload.length) {
    const visitors = payload[0].value;
    const conversions = payload[1].value;
    const rate = (conversions / visitors * 100).toFixed(1);
    return <div className="bg-white border border-slate-200 p-3 shadow-lg rounded-lg z-50">
        <p className="text-xs font-bold text-slate-900 mb-2">{label}</p>
        <div className="space-y-1">
          <p className="text-xs text-slate-600 flex justify-between gap-4">
            <span>Visitors:</span>
            <span className="font-mono font-medium">
              {visitors.toLocaleString()}
            </span>
          </p>
          <p className="text-xs text-slate-600 flex justify-between gap-4">
            <span>Conversions:</span>
            <span className="font-mono font-medium">
              {conversions.toLocaleString()}
            </span>
          </p>
          <div className="pt-1 mt-1 border-t border-slate-100">
            <p className="text-xs text-emerald-600 font-medium flex justify-between gap-4">
              <span>Conv. Rate:</span>
              <span className="font-mono">{rate}%</span>
            </p>
          </div>
        </div>
      </div>;
  }
  return null;
};
export function ChannelComparisonChart() {
  return <motion.div initial={{
    opacity: 0,
    y: 10
  }} animate={{
    opacity: 1,
    y: 0
  }} transition={{
    duration: 0.4,
    delay: 0.2
  }} className="bg-white border border-slate-200 rounded-lg p-4 h-[320px] w-full flex flex-col">
      <div className="flex justify-between items-start mb-4">
        <div>
          <div className="flex items-center gap-1.5">
            <h3 className="text-xs font-semibold text-slate-900">
              Acquisition Channels
            </h3>
            <div className="group relative">
              <InfoIcon className="w-3 h-3 text-slate-400 cursor-help" />
              <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 hidden group-hover:block w-48 p-2 bg-slate-800 text-white text-[10px] rounded shadow-xl z-10">
                Traffic sources breakdown showing visitor volume vs. successful
                conversions.
              </div>
            </div>
          </div>
          <p className="text-[10px] text-slate-400 mt-0.5">
            Performance by source (Last 30 days)
          </p>
        </div>
      </div>

      <div className="flex-1 min-h-0 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{
          top: 5,
          right: 5,
          left: -20,
          bottom: 0
        }} barSize={20}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{
            fontSize: 10,
            fill: '#64748b'
          }} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{
            fontSize: 10,
            fill: '#64748b'
          }} />
            <Tooltip content={<CustomTooltip />} cursor={{
            fill: '#f8fafc'
          }} />
            <Legend verticalAlign="top" height={36} iconSize={8} wrapperStyle={{
            fontSize: '11px',
            paddingTop: '0px'
          }} />
            <Bar name="Visitors" dataKey="visitors" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            <Bar name="Conversions" dataKey="conversions" fill="#10b981" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>;
}