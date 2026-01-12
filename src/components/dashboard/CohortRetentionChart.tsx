import React from 'react';
import { motion } from 'framer-motion';
import { InfoIcon } from 'lucide-react';
const cohorts = [{
  month: 'Baisakh',
  users: 450,
  retention: [100, 85, 78, 72, 68, 65, 62]
}, {
  month: 'Jestha',
  users: 520,
  retention: [100, 82, 75, 70, 65, 60, null]
}, {
  month: 'Ashadh',
  users: 480,
  retention: [100, 88, 82, 78, 75, null, null]
}, {
  month: 'Shrawan',
  users: 610,
  retention: [100, 80, 72, 68, null, null, null]
}, {
  month: 'Bhadra',
  users: 550,
  retention: [100, 84, 76, null, null, null, null]
}, {
  month: 'Ashwin',
  users: 750,
  retention: [100, 86, null, null, null, null, null]
}, {
  month: 'Kartik',
  users: 680,
  retention: [100, null, null, null, null, null, null]
}];
const getColor = (value: number | null) => {
  if (value === null) return 'bg-slate-50';
  if (value >= 90) return 'bg-blue-600 text-white';
  if (value >= 80) return 'bg-blue-500 text-white';
  if (value >= 70) return 'bg-blue-400 text-white';
  if (value >= 60) return 'bg-blue-300 text-slate-900';
  if (value >= 50) return 'bg-blue-200 text-slate-900';
  return 'bg-blue-100 text-slate-900';
};
export function CohortRetentionChart() {
  return <motion.div initial={{
    opacity: 0,
    y: 10
  }} animate={{
    opacity: 1,
    y: 0
  }} transition={{
    duration: 0.4,
    delay: 0.7
  }} className="bg-white border border-slate-200 rounded-lg p-4 h-[320px] w-full flex flex-col overflow-hidden">
      <div className="flex justify-between items-start mb-4">
        <div>
          <div className="flex items-center gap-1.5">
            <h3 className="text-xs font-semibold text-slate-900">
              Cohort Retention
            </h3>
            <div className="group relative">
              <InfoIcon className="w-3 h-3 text-slate-400 cursor-help" />
              <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 hidden group-hover:block w-48 p-2 bg-slate-800 text-white text-[10px] rounded shadow-xl z-10">
                Percentage of users returning in subsequent months after signup.
              </div>
            </div>
          </div>
          <p className="text-[10px] text-slate-400 mt-0.5">
            User retention by signup month
          </p>
        </div>
      </div>

      <div className="flex-1 overflow-auto">
        <div className="min-w-[400px]">
          {/* Header */}
          <div className="grid grid-cols-8 gap-1 mb-1">
            <div className="col-span-1 text-[10px] font-medium text-slate-400">
              Month
            </div>
            {[0, 1, 2, 3, 4, 5, 6].map(m => <div key={m} className="col-span-1 text-[10px] font-medium text-center text-slate-400">
                M{m}
              </div>)}
          </div>

          {/* Rows */}
          <div className="space-y-1">
            {cohorts.map((cohort, i) => <div key={cohort.month} className="grid grid-cols-8 gap-1 items-center">
                <div className="col-span-1">
                  <div className="text-[10px] font-medium text-slate-700">
                    {cohort.month}
                  </div>
                  <div className="text-[9px] text-slate-400">
                    {cohort.users} users
                  </div>
                </div>
                {cohort.retention.map((val, j) => <div key={j} className={`col-span-1 h-6 rounded flex items-center justify-center text-[10px] font-medium transition-colors ${getColor(val)}`} title={val ? `${val}% retention` : 'No data'}>
                    {val ? `${val}%` : ''}
                  </div>)}
              </div>)}
          </div>
        </div>
      </div>
    </motion.div>;
}