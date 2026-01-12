import React from 'react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { motion } from 'framer-motion';
import { InfoIcon } from 'lucide-react';
const data = [{
  name: 'KTM Enterprise',
  count: 45,
  avgRev: 125000
}, {
  name: 'Pokhara SMB',
  count: 120,
  avgRev: 25000
}, {
  name: 'Tech Startups',
  count: 280,
  avgRev: 15000
}, {
  name: 'Freelancers',
  count: 850,
  avgRev: 2500
}, {
  name: 'Students',
  count: 420,
  avgRev: 0
}];
const CustomTooltip = ({
  active,
  payload,
  label
}: any) => {
  if (active && payload && payload.length) {
    const item = payload[0].payload;
    return <div className="bg-white border border-slate-200 p-3 shadow-lg rounded-lg z-50">
        <p className="text-xs font-bold text-slate-900 mb-2">{label}</p>
        <div className="space-y-1">
          <p className="text-xs text-slate-600 flex justify-between gap-4">
            <span>Count:</span>
            <span className="font-mono font-medium">{item.count}</span>
          </p>
          <p className="text-xs text-slate-600 flex justify-between gap-4">
            <span>Avg. Revenue:</span>
            <span className="font-mono font-medium">
              NPR {item.avgRev.toLocaleString()}
            </span>
          </p>
        </div>
      </div>;
  }
  return null;
};
export function CustomerSegmentChart() {
  return <motion.div initial={{
    opacity: 0,
    y: 10
  }} animate={{
    opacity: 1,
    y: 0
  }} transition={{
    duration: 0.4,
    delay: 0.5
  }} className="bg-white border border-slate-200 rounded-lg p-4 h-[320px] w-full flex flex-col">
      <div className="flex justify-between items-start mb-4">
        <div>
          <div className="flex items-center gap-1.5">
            <h3 className="text-xs font-semibold text-slate-900">
              Customer Segments
            </h3>
            <div className="group relative">
              <InfoIcon className="w-3 h-3 text-slate-400 cursor-help" />
              <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 hidden group-hover:block w-48 p-2 bg-slate-800 text-white text-[10px] rounded shadow-xl z-10">
                Distribution of customers across different business types and
                locations.
              </div>
            </div>
          </div>
          <p className="text-[10px] text-slate-400 mt-0.5">
            By business type & location
          </p>
        </div>
      </div>

      <div className="flex-1 min-h-0 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{
          top: 5,
          right: 30,
          left: 40,
          bottom: 5
        }} barSize={24}>
            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
            <XAxis type="number" axisLine={false} tickLine={false} tick={{
            fontSize: 10,
            fill: '#64748b'
          }} />
            <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{
            fontSize: 10,
            fill: '#64748b'
          }} width={100} />
            <Tooltip content={<CustomTooltip />} cursor={{
            fill: '#f8fafc'
          }} />
            <Bar dataKey="count" fill="#6366f1" radius={[0, 4, 4, 0]} background={{
            fill: '#f8fafc'
          }} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>;
}