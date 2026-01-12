import React from 'react';
import { ArrowUpRight, ArrowDownRight, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';
interface KPICardProps {
  title: string;
  value: string;
  change: number;
  trend?: 'up' | 'down' | 'neutral';
  prefix?: string;
  suffix?: string;
  delay?: number;
}
export function KPICard({
  title,
  value,
  change,
  trend = 'up',
  prefix = '',
  suffix = '',
  delay = 0
}: KPICardProps) {
  const isPositive = change >= 0;
  const TrendIcon = isPositive ? ArrowUpRight : ArrowDownRight;
  const trendColor = isPositive ? 'text-emerald-600' : 'text-red-500';
  const trendBg = isPositive ? 'bg-emerald-50' : 'bg-red-50';
  return <motion.div initial={{
    opacity: 0,
    y: 10
  }} animate={{
    opacity: 1,
    y: 0
  }} transition={{
    duration: 0.4,
    delay
  }} className="bg-white border border-slate-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow duration-200">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-xs font-medium text-slate-500 uppercase tracking-wider">
          {title}
        </h3>
        <div className={cn('p-1 rounded-full', trendBg)}>
          <TrendIcon className={cn('w-3 h-3', trendColor)} />
        </div>
      </div>

      <div className="flex items-baseline space-x-1">
        <span className="text-slate-400 text-sm font-medium">{prefix}</span>
        <span className="text-2xl font-bold text-slate-900 font-mono tracking-tight">
          {value}
        </span>
        <span className="text-slate-400 text-sm font-medium">{suffix}</span>
      </div>

      <div className="mt-3 flex items-center space-x-2">
        <span className={cn('text-xs font-semibold flex items-center', trendColor)}>
          {isPositive ? '+' : ''}
          {change}%
        </span>
        <span className="text-xs text-slate-400">vs last period</span>
      </div>

      {/* Micro sparkline decoration */}
      <div className="mt-3 h-1 w-full bg-slate-50 rounded-full overflow-hidden">
        <motion.div initial={{
        width: 0
      }} animate={{
        width: `${Math.min(Math.abs(change) * 5, 100)}%`
      }} transition={{
        duration: 1,
        delay: delay + 0.2
      }} className={cn('h-full rounded-full', isPositive ? 'bg-emerald-500' : 'bg-red-500')} />
      </div>
    </motion.div>;
}