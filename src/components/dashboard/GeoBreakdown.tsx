import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';
const cities = [{
  name: 'Kathmandu',
  percentage: 45,
  value: '12,450'
}, {
  name: 'Pokhara',
  percentage: 28,
  value: '7,820'
}, {
  name: 'Lalitpur',
  percentage: 18,
  value: '4,930'
}, {
  name: 'Bhaktapur',
  percentage: 9,
  value: '2,410'
}];
export function GeoBreakdown() {
  return <motion.div initial={{
    opacity: 0,
    y: 10
  }} animate={{
    opacity: 1,
    y: 0
  }} transition={{
    duration: 0.4,
    delay: 0.3
  }} className="bg-white border border-slate-200 rounded-lg p-4 h-full flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xs font-semibold text-slate-900">
          Top Cities (Nepal)
        </h3>
        <span className="text-[10px] uppercase tracking-wider font-medium text-slate-400">
          Users
        </span>
      </div>

      <div className="space-y-4 flex-1">
        {cities.map((city, index) => <div key={city.name} className="group">
            <div className="flex justify-between items-end mb-1.5">
              <span className="text-xs font-medium text-slate-700 group-hover:text-blue-600 transition-colors">
                {city.name}
              </span>
              <div className="text-right">
                <span className="text-xs font-mono font-semibold text-slate-900 block">
                  {city.value}
                </span>
              </div>
            </div>
            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
              <motion.div initial={{
            width: 0
          }} animate={{
            width: `${city.percentage}%`
          }} transition={{
            duration: 1,
            delay: 0.5 + index * 0.1
          }} className={cn('h-full rounded-full transition-colors duration-300', index === 0 ? 'bg-blue-600' : 'bg-blue-400/80')} />
            </div>
            <div className="flex justify-end mt-1">
              <span className="text-[10px] text-slate-400">
                {city.percentage}%
              </span>
            </div>
          </div>)}
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100">
        <button className="text-xs text-blue-600 font-medium hover:text-blue-700 transition-colors flex items-center">
          View all regions &rarr;
        </button>
      </div>
    </motion.div>;
}