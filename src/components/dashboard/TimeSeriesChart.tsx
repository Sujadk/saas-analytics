import React from 'react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { motion } from 'framer-motion';
const data = [{
  date: '1',
  value: 2400
}, {
  date: '2',
  value: 1398
}, {
  date: '3',
  value: 3800
}, {
  date: '4',
  value: 3908
}, {
  date: '5',
  value: 4800
}, {
  date: '6',
  value: 3800
}, {
  date: '7',
  value: 4300
}, {
  date: '8',
  value: 5300
}, {
  date: '9',
  value: 6300
}, {
  date: '10',
  value: 5800
}, {
  date: '11',
  value: 7200
}, {
  date: '12',
  value: 6800
}, {
  date: '13',
  value: 7800
}, {
  date: '14',
  value: 8500
}, {
  date: '15',
  value: 7200
}, {
  date: '16',
  value: 6500
}, {
  date: '17',
  value: 5800
}, {
  date: '18',
  value: 6200
}, {
  date: '19',
  value: 7500
}, {
  date: '20',
  value: 8200
}, {
  date: '21',
  value: 8800
}, {
  date: '22',
  value: 9200
}, {
  date: '23',
  value: 8900
}, {
  date: '24',
  value: 9500
}, {
  date: '25',
  value: 9800
}, {
  date: '26',
  value: 10200
}, {
  date: '27',
  value: 10800
}, {
  date: '28',
  value: 11200
}, {
  date: '29',
  value: 10500
}, {
  date: '30',
  value: 11800
}];
const CustomTooltip = ({
  active,
  payload,
  label
}: any) => {
  if (active && payload && payload.length) {
    return <div className="bg-white border border-slate-200 p-3 shadow-lg rounded-lg">
        <p className="text-xs font-medium text-slate-500 mb-1">Day {label}</p>
        <p className="text-sm font-bold text-slate-900 font-mono">
          NPR {payload[0].value.toLocaleString()}
        </p>
      </div>;
  }
  return null;
};
export function TimeSeriesChart() {
  return <motion.div initial={{
    opacity: 0,
    y: 10
  }} animate={{
    opacity: 1,
    y: 0
  }} transition={{
    duration: 0.4,
    delay: 0.1
  }} className="bg-white border border-slate-200 rounded-lg p-4 h-[320px] w-full">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h3 className="text-xs font-semibold text-slate-900">
            Revenue Trend
          </h3>
          <p className="text-[10px] text-slate-400 mt-0.5">
            Daily revenue over last 30 days
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <span className="flex items-center text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
            +24.5%
          </span>
        </div>
      </div>

      <div className="h-[240px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{
          top: 5,
          right: 0,
          left: 0,
          bottom: 0
        }}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{
            fontSize: 10,
            fill: '#94a3b8'
          }} dy={10} interval={4} />
            <YAxis axisLine={false} tickLine={false} tick={{
            fontSize: 10,
            fill: '#94a3b8'
          }} tickFormatter={value => `k${value / 1000}`} />
            <Tooltip content={<CustomTooltip />} cursor={{
            stroke: '#cbd5e1',
            strokeWidth: 1,
            strokeDasharray: '4 4'
          }} />
            <Area type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={1.5} fillOpacity={1} fill="url(#colorValue)" activeDot={{
            r: 4,
            strokeWidth: 0,
            fill: '#2563eb'
          }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>;
}