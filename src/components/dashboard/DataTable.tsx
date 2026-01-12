import React from 'react';
import { ArrowUpDown, MoreHorizontal } from 'lucide-react';
import { motion } from 'framer-motion';
const tableData = [{
  page: '/home',
  source: 'Direct',
  users: 12450,
  sessions: 15200,
  bounce: '42%',
  duration: '1m 32s'
}, {
  page: '/pricing',
  source: 'Google',
  users: 8320,
  sessions: 9100,
  bounce: '35%',
  duration: '2m 15s'
}, {
  page: '/blog/nepal-tech',
  source: 'Social',
  users: 6100,
  sessions: 6800,
  bounce: '58%',
  duration: '3m 45s'
}, {
  page: '/features',
  source: 'Direct',
  users: 4200,
  sessions: 4500,
  bounce: '25%',
  duration: '1m 10s'
}, {
  page: '/contact',
  source: 'Referral',
  users: 2100,
  sessions: 2300,
  bounce: '15%',
  duration: '0m 55s'
}, {
  page: '/docs/api',
  source: 'Direct',
  users: 1800,
  sessions: 3200,
  bounce: '22%',
  duration: '5m 20s'
}];
export function DataTable() {
  return <motion.div initial={{
    opacity: 0,
    y: 10
  }} animate={{
    opacity: 1,
    y: 0
  }} transition={{
    duration: 0.4,
    delay: 0.4
  }} className="bg-white border border-slate-200 rounded-lg overflow-hidden h-full flex flex-col">
      <div className="px-4 py-3 border-b border-slate-100 flex justify-between items-center bg-white">
        <h3 className="text-xs font-semibold text-slate-900">Top Pages</h3>
        <button className="text-[10px] font-medium text-blue-600 hover:text-blue-700 transition-colors">
          View Report
        </button>
      </div>

      <div className="overflow-x-auto flex-1">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/50 border-b border-slate-100">
              <th className="px-4 py-2 text-[10px] font-semibold text-slate-500 uppercase tracking-wider w-1/3 cursor-pointer hover:bg-slate-100 transition-colors group">
                <div className="flex items-center space-x-1">
                  <span>Page Path</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-300 group-hover:text-slate-500" />
                </div>
              </th>
              <th className="px-4 py-2 text-[10px] font-semibold text-slate-500 uppercase tracking-wider cursor-pointer hover:bg-slate-100 transition-colors">
                Users
              </th>
              <th className="px-4 py-2 text-[10px] font-semibold text-slate-500 uppercase tracking-wider cursor-pointer hover:bg-slate-100 transition-colors">
                Sessions
              </th>
              <th className="px-4 py-2 text-[10px] font-semibold text-slate-500 uppercase tracking-wider cursor-pointer hover:bg-slate-100 transition-colors">
                Bounce Rate
              </th>
              <th className="px-4 py-2 text-[10px] font-semibold text-slate-500 uppercase tracking-wider cursor-pointer hover:bg-slate-100 transition-colors">
                Avg. Duration
              </th>
              <th className="px-2 py-2 w-8"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {tableData.map((row, i) => <tr key={i} className="hover:bg-slate-50/80 transition-colors group">
                <td className="px-4 py-2.5">
                  <div className="flex flex-col">
                    <span className="text-xs font-medium text-slate-700 group-hover:text-blue-600 transition-colors">
                      {row.page}
                    </span>
                    <span className="text-[10px] text-slate-400">
                      {row.source}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-2.5 text-xs text-slate-600 font-mono">
                  {row.users.toLocaleString()}
                </td>
                <td className="px-4 py-2.5 text-xs text-slate-600 font-mono">
                  {row.sessions.toLocaleString()}
                </td>
                <td className="px-4 py-2.5 text-xs text-slate-600 font-mono">
                  {row.bounce}
                </td>
                <td className="px-4 py-2.5 text-xs text-slate-600 font-mono">
                  {row.duration}
                </td>
                <td className="px-2 py-2.5 text-center">
                  <button className="text-slate-300 hover:text-slate-600 transition-colors">
                    <MoreHorizontal className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>)}
          </tbody>
        </table>
      </div>
    </motion.div>;
}