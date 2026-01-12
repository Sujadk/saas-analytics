import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { InfoIcon, ArrowUpIcon, ArrowDownIcon, TrendingUpIcon, BuildingIcon } from 'lucide-react';
interface Customer {
  id: string;
  name: string;
  location: string;
  plan: string;
  mrr: number;
  ltv: number;
  health: number;
  trend: 'up' | 'down' | 'stable';
}
const customers: Customer[] = [{
  id: '1',
  name: 'Himalayan Bank Ltd',
  location: 'Kathmandu',
  plan: 'Business',
  mrr: 45000,
  ltv: 540000,
  health: 95,
  trend: 'up'
}, {
  id: '2',
  name: 'Nepal Telecom',
  location: 'Kathmandu',
  plan: 'Business',
  mrr: 38000,
  ltv: 456000,
  health: 88,
  trend: 'stable'
}, {
  id: '3',
  name: 'Pokhara Tech Hub',
  location: 'Pokhara',
  plan: 'Pro',
  mrr: 28000,
  ltv: 336000,
  health: 92,
  trend: 'up'
}, {
  id: '4',
  name: 'Lalitpur Software',
  location: 'Lalitpur',
  plan: 'Pro',
  mrr: 22000,
  ltv: 264000,
  health: 78,
  trend: 'down'
}, {
  id: '5',
  name: 'Everest Consulting',
  location: 'Kathmandu',
  plan: 'Business',
  mrr: 35000,
  ltv: 420000,
  health: 85,
  trend: 'stable'
}, {
  id: '6',
  name: 'Annapurna Digital',
  location: 'Pokhara',
  plan: 'Pro',
  mrr: 18000,
  ltv: 216000,
  health: 90,
  trend: 'up'
}, {
  id: '7',
  name: 'Bhaktapur Innovations',
  location: 'Bhaktapur',
  plan: 'Pro',
  mrr: 15000,
  ltv: 180000,
  health: 72,
  trend: 'down'
}, {
  id: '8',
  name: 'Chitwan Enterprises',
  location: 'Chitwan',
  plan: 'Business',
  mrr: 32000,
  ltv: 384000,
  health: 88,
  trend: 'stable'
}];
type SortField = 'name' | 'mrr' | 'ltv' | 'health';
type SortDirection = 'asc' | 'desc';
export function TopCustomersTable() {
  const [sortField, setSortField] = useState<SortField>('mrr');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');
  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };
  const sortedCustomers = [...customers].sort((a, b) => {
    const multiplier = sortDirection === 'asc' ? 1 : -1;
    if (sortField === 'name') {
      return multiplier * a.name.localeCompare(b.name);
    }
    return multiplier * (a[sortField] - b[sortField]);
  });
  const getHealthColor = (health: number) => {
    if (health >= 85) return 'text-emerald-600 bg-emerald-50';
    if (health >= 70) return 'text-blue-600 bg-blue-50';
    return 'text-rose-600 bg-rose-50';
  };
  const getTrendIcon = (trend: string) => {
    if (trend === 'up') return <ArrowUpIcon className="w-3 h-3 text-emerald-600" />;
    if (trend === 'down') return <ArrowDownIcon className="w-3 h-3 text-rose-600" />;
    return <div className="w-3 h-0.5 bg-slate-400" />;
  };
  return <motion.div initial={{
    opacity: 0,
    y: 10
  }} animate={{
    opacity: 1,
    y: 0
  }} transition={{
    duration: 0.4,
    delay: 0.2
  }} className="bg-white border border-slate-200 rounded-lg p-4 h-[420px] w-full flex flex-col">
      <div className="flex justify-between items-start mb-4">
        <div>
          <div className="flex items-center gap-1.5">
            <h3 className="text-xs font-semibold text-slate-900">
              Top Customers
            </h3>
            <div className="group relative">
              <InfoIcon className="w-3 h-3 text-slate-400 cursor-help" />
              <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 hidden group-hover:block w-56 p-2 bg-slate-800 text-white text-[10px] rounded shadow-xl z-10">
                Highest-value customers ranked by MRR. Health score based on
                engagement, payment history, and support tickets.
              </div>
            </div>
          </div>
          <p className="text-[10px] text-slate-400 mt-0.5">
            Ranked by Monthly Recurring Revenue
          </p>
        </div>
      </div>

      <div className="flex-1 overflow-auto">
        <table className="w-full text-xs">
          <thead className="sticky top-0 bg-white border-b border-slate-200">
            <tr>
              <th className="text-left py-2 px-2 font-semibold text-slate-600">
                <button onClick={() => handleSort('name')} className="flex items-center gap-1 hover:text-slate-900 transition-colors">
                  Customer
                  {sortField === 'name' && (sortDirection === 'asc' ? <ArrowUpIcon className="w-3 h-3" /> : <ArrowDownIcon className="w-3 h-3" />)}
                </button>
              </th>
              <th className="text-left py-2 px-2 font-semibold text-slate-600">
                Plan
              </th>
              <th className="text-right py-2 px-2 font-semibold text-slate-600">
                <button onClick={() => handleSort('mrr')} className="flex items-center gap-1 ml-auto hover:text-slate-900 transition-colors">
                  MRR
                  {sortField === 'mrr' && (sortDirection === 'asc' ? <ArrowUpIcon className="w-3 h-3" /> : <ArrowDownIcon className="w-3 h-3" />)}
                </button>
              </th>
              <th className="text-right py-2 px-2 font-semibold text-slate-600">
                <button onClick={() => handleSort('ltv')} className="flex items-center gap-1 ml-auto hover:text-slate-900 transition-colors">
                  LTV
                  {sortField === 'ltv' && (sortDirection === 'asc' ? <ArrowUpIcon className="w-3 h-3" /> : <ArrowDownIcon className="w-3 h-3" />)}
                </button>
              </th>
              <th className="text-center py-2 px-2 font-semibold text-slate-600">
                <button onClick={() => handleSort('health')} className="flex items-center gap-1 mx-auto hover:text-slate-900 transition-colors">
                  Health
                  {sortField === 'health' && (sortDirection === 'asc' ? <ArrowUpIcon className="w-3 h-3" /> : <ArrowDownIcon className="w-3 h-3" />)}
                </button>
              </th>
              <th className="text-center py-2 px-2 font-semibold text-slate-600">
                Trend
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedCustomers.map((customer, index) => <motion.tr key={customer.id} initial={{
            opacity: 0,
            x: -10
          }} animate={{
            opacity: 1,
            x: 0
          }} transition={{
            duration: 0.3,
            delay: index * 0.05
          }} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                <td className="py-2.5 px-2">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded bg-slate-100 flex items-center justify-center flex-shrink-0">
                      <BuildingIcon className="w-3 h-3 text-slate-600" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-900">
                        {customer.name}
                      </p>
                      <p className="text-[10px] text-slate-500">
                        {customer.location}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="py-2.5 px-2">
                  <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-medium ${customer.plan === 'Business' ? 'bg-purple-50 text-purple-700' : 'bg-blue-50 text-blue-700'}`}>
                    {customer.plan}
                  </span>
                </td>
                <td className="py-2.5 px-2 text-right font-mono font-medium text-slate-900">
                  NPR {customer.mrr.toLocaleString()}
                </td>
                <td className="py-2.5 px-2 text-right font-mono text-slate-600">
                  {(customer.ltv / 1000).toFixed(0)}k
                </td>
                <td className="py-2.5 px-2 text-center">
                  <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${getHealthColor(customer.health)}`}>
                    {customer.health}
                  </span>
                </td>
                <td className="py-2.5 px-2 text-center">
                  {getTrendIcon(customer.trend)}
                </td>
              </motion.tr>)}
          </tbody>
        </table>
      </div>
    </motion.div>;
}