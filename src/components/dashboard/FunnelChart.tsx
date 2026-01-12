import React from 'react';
import { motion } from 'framer-motion';
const funnelData = [{
  label: 'Visitors',
  value: 100,
  count: '45,231',
  color: 'bg-slate-200'
}, {
  label: 'Sign-ups',
  value: 34,
  count: '15,378',
  color: 'bg-blue-200'
}, {
  label: 'Active Trials',
  value: 18,
  count: '8,141',
  color: 'bg-blue-400'
}, {
  label: 'Conversions',
  value: 8,
  count: '3,618',
  color: 'bg-blue-600'
}];
export function FunnelChart() {
  return <motion.div initial={{
    opacity: 0,
    y: 10
  }} animate={{
    opacity: 1,
    y: 0
  }} transition={{
    duration: 0.4,
    delay: 0.2
  }} className="bg-white border border-slate-200 rounded-lg p-4 h-full">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xs font-semibold text-slate-900">
          Conversion Funnel
        </h3>
        <span className="text-[10px] px-2 py-0.5 bg-slate-100 text-slate-500 rounded-full font-medium">
          30d
        </span>
      </div>

      <div className="space-y-3 relative">
        {/* Connecting line background */}
        <div className="absolute left-[120px] top-4 bottom-4 w-px bg-slate-100 -z-10" />

        {funnelData.map((step, index) => <div key={step.label} className="group relative">
            <div className="flex items-center">
              {/* Label */}
              <div className="w-24 flex-shrink-0">
                <p className="text-xs font-medium text-slate-600 group-hover:text-slate-900 transition-colors">
                  {step.label}
                </p>
                <p className="text-[10px] text-slate-400 font-mono">
                  {step.count}
                </p>
              </div>

              {/* Bar */}
              <div className="flex-1 h-8 bg-slate-50 rounded-r-sm relative overflow-hidden group-hover:bg-slate-100 transition-colors">
                <motion.div initial={{
              width: 0
            }} animate={{
              width: `${step.value}%`
            }} transition={{
              duration: 1,
              delay: 0.4 + index * 0.1,
              ease: 'easeOut'
            }} className={`h-full ${step.color} opacity-90 group-hover:opacity-100 transition-opacity rounded-r-sm`} />

                {/* Percentage Label inside/outside bar */}
                <motion.span initial={{
              opacity: 0
            }} animate={{
              opacity: 1
            }} transition={{
              delay: 1 + index * 0.1
            }} className="absolute top-1/2 -translate-y-1/2 left-2 text-[10px] font-bold text-slate-700 z-10" style={{
              left: step.value < 15 ? `${step.value + 2}%` : '8px',
              color: step.value < 15 ? '#64748b' : index > 2 ? 'white' : '#334155'
            }}>
                  {step.value}%
                </motion.span>
              </div>
            </div>
          </div>)}
      </div>

      <div className="mt-6 flex justify-between items-center text-[10px] text-slate-400 px-1">
        <span>Total Traffic</span>
        <span>Customer</span>
      </div>
    </motion.div>;
}