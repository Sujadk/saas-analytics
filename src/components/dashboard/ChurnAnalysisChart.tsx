import React from 'react';
import { Line, LineChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, Legend, Area, ComposedChart } from 'recharts';
import { motion } from 'framer-motion';
import { InfoIcon, AlertTriangleIcon } from 'lucide-react';
const data = [{
  month: 'Baisakh',
  churnRate: 3.2,
  voluntary: 2.1,
  involuntary: 1.1,
  total: 45
}, {
  month: 'Jestha',
  churnRate: 2.8,
  voluntary: 1.9,
  involuntary: 0.9,
  total: 38
}, {
  month: 'Ashadh',
  churnRate: 4.1,
  voluntary: 2.8,
  involuntary: 1.3,
  total: 52
}, {
  month: 'Shrawan',
  churnRate: 2.5,
  voluntary: 1.7,
  involuntary: 0.8,
  total: 32
}, {
  month: 'Bhadra',
  churnRate: 3.5,
  voluntary: 2.3,
  involuntary: 1.2,
  total: 48
}, {
  month: 'Ashwin',
  churnRate: 2.9,
  voluntary: 2.0,
  involuntary: 0.9,
  total: 41
}];
const reasons = [{
  reason: 'Price too high',
  count: 85,
  color: '#ef4444'
}, {
  reason: 'Missing features',
  count: 62,
  color: '#f97316'
}, {
  reason: 'Poor support',
  count: 28,
  color: '#eab308'
}, {
  reason: 'Switched competitor',
  count: 45,
  color: '#3b82f6'
}, {
  reason: 'Payment failed',
  count: 36,
  color: '#94a3b8'
}];
const CustomTooltip = ({
  active,
  payload,
  label
}: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return <div className="bg-white border border-slate-200 p-3 shadow-lg rounded-lg z-50">
        <p className="text-xs font-bold text-slate-900 mb-2">{label}</p>
        <div className="space-y-1">
          <p className="text-xs text-slate-600 flex justify-between gap-4">
            <span>Total Churn:</span>
            <span className="font-mono font-medium text-rose-600">
              {data.churnRate}%
            </span>
          </p>
          <p className="text-xs text-slate-600 flex justify-between gap-4">
            <span>Voluntary:</span>
            <span className="font-mono font-medium">{data.voluntary}%</span>
          </p>
          <p className="text-xs text-slate-600 flex justify-between gap-4">
            <span>Involuntary:</span>
            <span className="font-mono font-medium">{data.involuntary}%</span>
          </p>
          <div className="pt-1 mt-1 border-t border-slate-100">
            <p className="text-xs text-slate-500">
              {data.total} customers churned
            </p>
          </div>
        </div>
      </div>;
  }
  return null;
};
export function ChurnAnalysisChart() {
  const avgChurn = (data.reduce((acc, d) => acc + d.churnRate, 0) / data.length).toFixed(1);
  const isHealthy = parseFloat(avgChurn) < 3.5;
  return <motion.div initial={{
    opacity: 0,
    y: 10
  }} animate={{
    opacity: 1,
    y: 0
  }} transition={{
    duration: 0.4,
    delay: 0.2
  }} className="bg-white border border-slate-200 rounded-lg p-4 h-[380px] w-full flex flex-col">
      <div className="flex justify-between items-start mb-4">
        <div>
          <div className="flex items-center gap-1.5">
            <h3 className="text-xs font-semibold text-slate-900">
              Churn Analysis
            </h3>
            <div className="group relative">
              <InfoIcon className="w-3 h-3 text-slate-400 cursor-help" />
              <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 hidden group-hover:block w-56 p-2 bg-slate-800 text-white text-[10px] rounded shadow-xl z-10">
                Monthly churn rate broken down by voluntary (customer-initiated)
                and involuntary (payment failures).
              </div>
            </div>
          </div>
          <p className="text-[10px] text-slate-400 mt-0.5">
            Voluntary vs Involuntary (Last 6 months)
          </p>
        </div>
        <div className={`flex items-center gap-1.5 px-2 py-1 rounded-full ${isHealthy ? 'bg-emerald-50' : 'bg-rose-50'}`}>
          {!isHealthy && <AlertTriangleIcon className="w-3 h-3 text-rose-600" />}
          <span className={`text-xs font-bold ${isHealthy ? 'text-emerald-600' : 'text-rose-600'}`}>
            {avgChurn}% avg
          </span>
        </div>
      </div>

      <div className="flex-1 min-h-0 w-full mb-3">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} margin={{
          top: 5,
          right: 5,
          left: -15,
          bottom: 0
        }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{
            fontSize: 10,
            fill: '#64748b'
          }} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{
            fontSize: 10,
            fill: '#64748b'
          }} tickFormatter={val => `${val}%`} />
            <Tooltip content={<CustomTooltip />} cursor={{
            stroke: '#cbd5e1',
            strokeDasharray: '4 4'
          }} />
            <Legend verticalAlign="top" height={36} iconSize={8} wrapperStyle={{
            fontSize: '11px',
            paddingTop: '0px'
          }} />
            <Area type="monotone" dataKey="voluntary" name="Voluntary" stackId="1" stroke="#f97316" fill="#f97316" fillOpacity={0.1} />
            <Area type="monotone" dataKey="involuntary" name="Involuntary" stackId="1" stroke="#94a3b8" fill="#94a3b8" fillOpacity={0.1} />
            <Line type="monotone" dataKey="churnRate" name="Total Churn" stroke="#ef4444" strokeWidth={2} dot={{
            r: 3,
            fill: '#ef4444'
          }} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Churn Reasons */}
      <div className="border-t border-slate-100 pt-3">
        <p className="text-[10px] font-semibold text-slate-600 mb-2">
          Top Churn Reasons
        </p>
        <div className="space-y-1.5">
          {reasons.slice(0, 3).map(item => <div key={item.reason} className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full" style={{
            backgroundColor: item.color
          }} />
              <span className="text-[10px] text-slate-600 flex-1">
                {item.reason}
              </span>
              <span className="text-[10px] font-mono font-medium text-slate-900">
                {item.count}
              </span>
            </div>)}
        </div>
      </div>
    </motion.div>;
}