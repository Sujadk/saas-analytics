import React from 'react';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { motion } from 'framer-motion';
import { InfoIcon } from 'lucide-react';
const data = [{
  name: 'Free Tier',
  value: 850,
  mrr: 0,
  color: '#94a3b8'
}, {
  name: 'Pro Plan',
  value: 420,
  mrr: 420000,
  color: '#3b82f6'
}, {
  name: 'Business',
  value: 140,
  mrr: 350000,
  color: '#7c3aed'
}];
const CustomTooltip = ({
  active,
  payload
}: any) => {
  if (active && payload && payload.length) {
    const item = payload[0].payload;
    return <div className="bg-white border border-slate-200 p-3 shadow-lg rounded-lg">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-2 h-2 rounded-full" style={{
          backgroundColor: item.color
        }} />
          <p className="text-xs font-bold text-slate-900">{item.name}</p>
        </div>
        <div className="space-y-0.5">
          <p className="text-xs text-slate-600">
            Users:{' '}
            <span className="font-mono font-medium text-slate-900">
              {item.value}
            </span>
          </p>
          {item.mrr > 0 && <p className="text-xs text-slate-600">
              MRR:{' '}
              <span className="font-mono font-medium text-slate-900">
                NPR {item.mrr.toLocaleString()}
              </span>
            </p>}
        </div>
      </div>;
  }
  return null;
};
export function PlanDistributionChart() {
  const totalUsers = data.reduce((acc, curr) => acc + curr.value, 0);
  return <motion.div initial={{
    opacity: 0,
    y: 10
  }} animate={{
    opacity: 1,
    y: 0
  }} transition={{
    duration: 0.4,
    delay: 0.3
  }} className="bg-white border border-slate-200 rounded-lg p-4 h-[320px] w-full flex flex-col">
      <div className="flex justify-between items-start mb-2">
        <div>
          <div className="flex items-center gap-1.5">
            <h3 className="text-xs font-semibold text-slate-900">
              Plan Distribution
            </h3>
            <div className="group relative">
              <InfoIcon className="w-3 h-3 text-slate-400 cursor-help" />
              <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 hidden group-hover:block w-48 p-2 bg-slate-800 text-white text-[10px] rounded shadow-xl z-10">
                Breakdown of active users by subscription tier.
              </div>
            </div>
          </div>
          <p className="text-[10px] text-slate-400 mt-0.5">
            Active subscriptions
          </p>
        </div>
      </div>

      <div className="flex-1 min-h-0 w-full relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
              {data.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} strokeWidth={0} />)}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>

        {/* Center Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-2xl font-bold text-slate-900 font-mono">
            {totalUsers.toLocaleString()}
          </span>
          <span className="text-[10px] text-slate-500 font-medium uppercase tracking-wide">
            Total Users
          </span>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-2 grid grid-cols-3 gap-2">
        {data.map(item => <div key={item.name} className="text-center">
            <div className="flex items-center justify-center gap-1.5 mb-0.5">
              <div className="w-1.5 h-1.5 rounded-full" style={{
            backgroundColor: item.color
          }} />
              <span className="text-[10px] font-medium text-slate-600">
                {item.name}
              </span>
            </div>
            <p className="text-[10px] text-slate-400">
              {Math.round(item.value / totalUsers * 100)}%
            </p>
          </div>)}
      </div>
    </motion.div>;
}