import React from 'react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, Legend } from 'recharts';
import { motion } from 'framer-motion';
import { InfoIcon } from 'lucide-react';
const data = [{
  month: 'Baisakh',
  new: 45000,
  expansion: 12000,
  churn: -5000
}, {
  month: 'Jestha',
  new: 52000,
  expansion: 15000,
  churn: -4500
}, {
  month: 'Ashadh',
  new: 48000,
  expansion: 18000,
  churn: -6000
}, {
  month: 'Shrawan',
  new: 61000,
  expansion: 22000,
  churn: -3000
}, {
  month: 'Bhadra',
  new: 55000,
  expansion: 25000,
  churn: -4000
}, {
  month: 'Ashwin',
  new: 75000,
  expansion: 28000,
  churn: -5500
}];
const CustomTooltip = ({
  active,
  payload,
  label
}: any) => {
  if (active && payload && payload.length) {
    const newMrr = payload.find((p: any) => p.dataKey === 'new')?.value || 0;
    const expansion = payload.find((p: any) => p.dataKey === 'expansion')?.value || 0;
    const churn = payload.find((p: any) => p.dataKey === 'churn')?.value || 0;
    const net = newMrr + expansion + churn;
    return <div className="bg-white border border-slate-200 p-3 shadow-lg rounded-lg z-50">
        <p className="text-xs font-bold text-slate-900 mb-2">{label}</p>
        <div className="space-y-1">
          <p className="text-xs text-slate-600 flex justify-between gap-4">
            <span className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> New
              MRR:
            </span>
            <span className="font-mono font-medium text-emerald-600">
              +{newMrr.toLocaleString()}
            </span>
          </p>
          <p className="text-xs text-slate-600 flex justify-between gap-4">
            <span className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />{' '}
              Expansion:
            </span>
            <span className="font-mono font-medium text-blue-600">
              +{expansion.toLocaleString()}
            </span>
          </p>
          <p className="text-xs text-slate-600 flex justify-between gap-4">
            <span className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-rose-500" /> Churn:
            </span>
            <span className="font-mono font-medium text-rose-600">
              {churn.toLocaleString()}
            </span>
          </p>
          <div className="pt-1 mt-1 border-t border-slate-100">
            <p className="text-xs font-bold text-slate-900 flex justify-between gap-4">
              <span>Net Growth:</span>
              <span className="font-mono">NPR {net.toLocaleString()}</span>
            </p>
          </div>
        </div>
      </div>;
  }
  return null;
};
export function RevenueBreakdownChart() {
  return <motion.div initial={{
    opacity: 0,
    y: 10
  }} animate={{
    opacity: 1,
    y: 0
  }} transition={{
    duration: 0.4,
    delay: 0.4
  }} className="bg-white border border-slate-200 rounded-lg p-4 h-[320px] w-full flex flex-col">
      <div className="flex justify-between items-start mb-4">
        <div>
          <div className="flex items-center gap-1.5">
            <h3 className="text-xs font-semibold text-slate-900">
              MRR Movement
            </h3>
            <div className="group relative">
              <InfoIcon className="w-3 h-3 text-slate-400 cursor-help" />
              <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 hidden group-hover:block w-48 p-2 bg-slate-800 text-white text-[10px] rounded shadow-xl z-10">
                Monthly Recurring Revenue broken down by new business,
                expansion, and churn.
              </div>
            </div>
          </div>
          <p className="text-[10px] text-slate-400 mt-0.5">
            Revenue components (Last 6 months)
          </p>
        </div>
      </div>

      <div className="flex-1 min-h-0 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{
          top: 5,
          right: 5,
          left: -15,
          bottom: 0
        }} stackOffset="sign">
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{
            fontSize: 10,
            fill: '#64748b'
          }} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{
            fontSize: 10,
            fill: '#64748b'
          }} tickFormatter={val => `${val / 1000}k`} />
            <Tooltip content={<CustomTooltip />} cursor={{
            stroke: '#cbd5e1',
            strokeDasharray: '4 4'
          }} />
            <Legend verticalAlign="top" height={36} iconSize={8} wrapperStyle={{
            fontSize: '11px',
            paddingTop: '0px'
          }} />
            <Area type="monotone" dataKey="new" name="New MRR" stackId="1" stroke="#10b981" fill="#10b981" fillOpacity={0.1} />
            <Area type="monotone" dataKey="expansion" name="Expansion" stackId="1" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.1} />
            <Area type="monotone" dataKey="churn" name="Churn" stackId="1" stroke="#f43f5e" fill="#f43f5e" fillOpacity={0.1} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>;
}