import React from 'react';
import { motion } from 'framer-motion';
import { InfoIcon, UserPlusIcon, CreditCardIcon, AlertCircleIcon, CheckCircleIcon, XCircleIcon, ActivityIcon } from 'lucide-react';
interface Event {
  id: string;
  type: 'signup' | 'upgrade' | 'downgrade' | 'churn' | 'payment_success' | 'payment_failed';
  user: string;
  description: string;
  value?: number;
  timestamp: string;
  status: 'success' | 'warning' | 'error' | 'info';
}
const events: Event[] = [{
  id: '1',
  type: 'upgrade',
  user: 'Rajesh Kumar',
  description: 'Upgraded from Pro to Business',
  value: 15000,
  timestamp: '2 min ago',
  status: 'success'
}, {
  id: '2',
  type: 'signup',
  user: 'Sita Sharma',
  description: 'New signup - Pro plan',
  value: 5000,
  timestamp: '8 min ago',
  status: 'success'
}, {
  id: '3',
  type: 'payment_failed',
  user: 'Hari Bahadur',
  description: 'Payment failed - card expired',
  timestamp: '15 min ago',
  status: 'error'
}, {
  id: '4',
  type: 'payment_success',
  user: 'Maya Thapa',
  description: 'Recurring payment processed',
  value: 8000,
  timestamp: '23 min ago',
  status: 'success'
}, {
  id: '5',
  type: 'churn',
  user: 'Bikash Rai',
  description: 'Cancelled subscription - price concerns',
  timestamp: '1 hour ago',
  status: 'error'
}, {
  id: '6',
  type: 'signup',
  user: 'Anita Gurung',
  description: 'New signup - Free trial',
  timestamp: '1 hour ago',
  status: 'info'
}, {
  id: '7',
  type: 'upgrade',
  user: 'Deepak Shrestha',
  description: 'Upgraded from Free to Pro',
  value: 5000,
  timestamp: '2 hours ago',
  status: 'success'
}, {
  id: '8',
  type: 'downgrade',
  user: 'Sunita Magar',
  description: 'Downgraded to Free plan',
  timestamp: '3 hours ago',
  status: 'warning'
}];
const getEventIcon = (type: string) => {
  switch (type) {
    case 'signup':
      return <UserPlusIcon className="w-3.5 h-3.5" />;
    case 'upgrade':
      return <CheckCircleIcon className="w-3.5 h-3.5" />;
    case 'downgrade':
      return <AlertCircleIcon className="w-3.5 h-3.5" />;
    case 'churn':
      return <XCircleIcon className="w-3.5 h-3.5" />;
    case 'payment_success':
      return <CreditCardIcon className="w-3.5 h-3.5" />;
    case 'payment_failed':
      return <AlertCircleIcon className="w-3.5 h-3.5" />;
    default:
      return <ActivityIcon className="w-3.5 h-3.5" />;
  }
};
const getEventColor = (status: string) => {
  switch (status) {
    case 'success':
      return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    case 'warning':
      return 'bg-amber-50 text-amber-700 border-amber-200';
    case 'error':
      return 'bg-rose-50 text-rose-700 border-rose-200';
    case 'info':
      return 'bg-blue-50 text-blue-700 border-blue-200';
    default:
      return 'bg-slate-50 text-slate-700 border-slate-200';
  }
};
export function RecentEventsTable() {
  return <motion.div initial={{
    opacity: 0,
    y: 10
  }} animate={{
    opacity: 1,
    y: 0
  }} transition={{
    duration: 0.4,
    delay: 0.3
  }} className="bg-white border border-slate-200 rounded-lg p-4 h-[420px] w-full flex flex-col">
      <div className="flex justify-between items-start mb-4">
        <div>
          <div className="flex items-center gap-1.5">
            <h3 className="text-xs font-semibold text-slate-900">
              Recent Activity
            </h3>
            <div className="group relative">
              <InfoIcon className="w-3 h-3 text-slate-400 cursor-help" />
              <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 hidden group-hover:block w-56 p-2 bg-slate-800 text-white text-[10px] rounded shadow-xl z-10">
                Real-time feed of important customer events including signups,
                upgrades, payments, and cancellations.
              </div>
            </div>
          </div>
          <p className="text-[10px] text-slate-400 mt-0.5">Live event stream</p>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[10px] text-slate-500 font-medium">Live</span>
        </div>
      </div>

      <div className="flex-1 overflow-auto space-y-2">
        {events.map((event, index) => <motion.div key={event.id} initial={{
        opacity: 0,
        x: -10
      }} animate={{
        opacity: 1,
        x: 0
      }} transition={{
        duration: 0.3,
        delay: index * 0.05
      }} className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-200">
            <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 border ${getEventColor(event.status)}`}>
              {getEventIcon(event.type)}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1">
                  <p className="text-xs font-medium text-slate-900">
                    {event.user}
                  </p>
                  <p className="text-[10px] text-slate-600 mt-0.5">
                    {event.description}
                  </p>
                </div>
                {event.value && <span className="text-xs font-bold text-slate-900 font-mono whitespace-nowrap">
                    +NPR {event.value.toLocaleString()}
                  </span>}
              </div>
              <p className="text-[9px] text-slate-400 mt-1">
                {event.timestamp}
              </p>
            </div>
          </motion.div>)}
      </div>

      <div className="border-t border-slate-100 pt-3 mt-3">
        <button className="w-full text-xs font-medium text-blue-600 hover:text-blue-700 transition-colors">
          View all activity →
        </button>
      </div>
    </motion.div>;
}