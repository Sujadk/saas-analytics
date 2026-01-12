import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FilterIcon, XIcon, CalendarIcon, CheckIcon } from 'lucide-react';
export function AdvancedFilterForm() {
  const [isOpen, setIsOpen] = useState(false);
  const [isApplying, setIsApplying] = useState(false);
  const handleApply = () => {
    setIsApplying(true);
    setTimeout(() => {
      setIsApplying(false);
      setIsOpen(false);
    }, 800);
  };
  return <div className="w-full">
      <button onClick={() => setIsOpen(!isOpen)} className="flex items-center gap-2 text-xs font-medium text-slate-600 hover:text-slate-900 transition-colors mb-4">
        <FilterIcon className="w-3.5 h-3.5" />
        {isOpen ? 'Hide Advanced Filters' : 'Show Advanced Filters'}
      </button>

      <AnimatePresence>
        {isOpen && <motion.div initial={{
        height: 0,
        opacity: 0
      }} animate={{
        height: 'auto',
        opacity: 1
      }} exit={{
        height: 0,
        opacity: 0
      }} className="overflow-hidden">
            <div className="bg-white border border-slate-200 rounded-lg p-5 mb-6 shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Date Range */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-700">
                    Date Range (BS)
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="relative">
                      <input type="text" placeholder="Start Date" className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-200 rounded text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" defaultValue="2080-01-01" />
                      <CalendarIcon className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                    </div>
                    <div className="relative">
                      <input type="text" placeholder="End Date" className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-200 rounded text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" defaultValue="2080-06-30" />
                      <CalendarIcon className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                    </div>
                  </div>
                </div>

                {/* Plan Type */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-700">
                    Plan Type
                  </label>
                  <div className="flex gap-3">
                    {['All', 'Free', 'Pro', 'Business'].map(plan => <label key={plan} className="flex items-center gap-1.5 cursor-pointer group">
                        <input type="radio" name="plan" defaultChecked={plan === 'All'} className="accent-blue-600" />
                        <span className="text-xs text-slate-600 group-hover:text-slate-900">
                          {plan}
                        </span>
                      </label>)}
                  </div>
                </div>

                {/* Channels */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-700">
                    Acquisition Channels
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {['Nepali SEO', 'Social Media', 'Referral', 'Direct', 'Paid Ads', 'Email'].map(channel => <label key={channel} className="flex items-center gap-1.5 cursor-pointer group">
                        <input type="checkbox" defaultChecked className="rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
                        <span className="text-xs text-slate-600 group-hover:text-slate-900">
                          {channel}
                        </span>
                      </label>)}
                  </div>
                </div>

                {/* Revenue Range */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-700">
                    Revenue Range (NPR)
                  </label>
                  <div className="flex items-center gap-2">
                    <input type="number" placeholder="Min" className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" />
                    <span className="text-slate-400">-</span>
                    <input type="number" placeholder="Max" className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" />
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-6 flex justify-end gap-3 border-t border-slate-100 pt-4">
                <button onClick={() => setIsOpen(false)} className="px-4 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded transition-colors">
                  Cancel
                </button>
                <button onClick={handleApply} disabled={isApplying} className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium rounded shadow-sm flex items-center gap-2 transition-all disabled:opacity-70 disabled:cursor-not-allowed">
                  {isApplying ? <>
                      <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Updating...
                    </> : <>Apply Filters</>}
                </button>
              </div>
            </div>
          </motion.div>}
      </AnimatePresence>
    </div>;
}