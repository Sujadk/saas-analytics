import React from 'react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, Legend, Cell } from 'recharts';
import { motion } from 'framer-motion';
import { InfoIcon } from 'lucide-react';
const data = [{
  feature: 'Analytics Dashboard',
  free: 85,
  pro: 95,
  business: 98,
  total: 92
}, {
  feature: 'API Access',
  free: 12,
  pro: 78,
  business: 95,
  total: 62
}, {
  feature: 'Team Collaboration',
  free: 8,
  pro: 65,
  business: 92,
  total: 55
}, {
  feature: 'Advanced Reports',
  free: 5,
  pro: 58,
  business: 88,
  total: 50
}, {
  feature: 'Custom Integrations',
  free: 0,
  pro: 42,
  business: 82,
  total: 41
}, {
  feature: 'White Label',
  free: 0,
  pro: 0,
  business: 75,
  total: 11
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
            <span className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-slate-400" /> Free:
            </span>
            <span className="font-mono font-medium">{payload[0].value}%</span>
          </p>
          <p className="text-xs text-slate-600 flex justify-between gap-4">
            <span className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-500" /> Pro:
            </span>
            <span className="font-mono font-medium">{payload[1].value}%</span>
          </p>
          <p className="text-xs text-slate-600 flex justify-between gap-4">
            <span className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-purple-600" />{' '}
              Business:
            </span>
            <span className="font-mono font-medium">{payload[2].value}%</span>
          </p>
        </div>
      </div>;
  }
  return null;
};
export function FeatureAdoptionChart() {
  return <motion.div initial={{
    opacity: 0,
    y: 10
  }} animate={{
    opacity: 1,
    y: 0
  }} transition={{
    duration: 0.4,
    delay: 0.4
  }} className="bg-white border border-slate-200 rounded-lg p-4 h-[380px] w-full flex flex-col">
      <div className="flex justify-between items-start mb-4">
        <div>
          <div className="flex items-center gap-1.5">
            <h3 className="text-xs font-semibold text-slate-900">
              Feature Adoption
            </h3>
            <div className="group relative">
              <InfoIcon className="w-3 h-3 text-slate-400 cursor-help" />
              <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 hidden group-hover:block w-56 p-2 bg-slate-800 text-white text-[10px] rounded shadow-xl z-10">
                Percentage of users actively using each feature, broken down by
                subscription plan.
              </div>
            </div>
          </div>
          <p className="text-[10px] text-slate-400 mt-0.5">
            Usage by plan tier (Last 30 days)
          </p>
        </div>
      </div>

      <div className="flex-1 min-h-0 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{
          top: 5,
          right: 30,
          left: 100,
          bottom: 5
        }} barSize={16}>
            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
            <XAxis type="number" axisLine={false} tickLine={false} tick={{
            fontSize: 10,
            fill: '#64748b'
          }} tickFormatter={val => `${val}%`} />
            <YAxis dataKey="feature" type="category" axisLine={false} tickLine={false} tick={{
            fontSize: 10,
            fill: '#64748b'
          }} width={95} />
            <Tooltip content={<CustomTooltip />} cursor={{
            fill: '#f8fafc'
          }} />
            <Legend verticalAlign="top" height={36} iconSize={8} wrapperStyle={{
            fontSize: '11px',
            paddingTop: '0px'
          }} />
            <Bar dataKey="free" name="Free" stackId="a" fill="#94a3b8" radius={[0, 0, 0, 0]} />
            <Bar dataKey="pro" name="Pro" stackId="a" fill="#3b82f6" radius={[0, 0, 0, 0]} />
            <Bar dataKey="business" name="Business" stackId="a" fill="#7c3aed" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>;
}