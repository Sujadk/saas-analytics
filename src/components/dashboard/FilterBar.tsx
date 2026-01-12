import React from 'react';
import { Calendar, ChevronDown, Download, Filter, Search, RefreshCw } from 'lucide-react';
import { cn } from '../../lib/utils';
export function FilterBar() {
  return <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 w-full bg-white border-b border-slate-200 px-6 py-3 sticky top-0 z-10">
      <div className="flex items-center space-x-4 w-full sm:w-auto">
        <h1 className="text-sm font-bold text-slate-900 flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
          Analytics
        </h1>
        <div className="h-4 w-px bg-slate-200 mx-2" />
        <div className="relative group">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 group-hover:text-slate-600 transition-colors" />
          <input type="text" placeholder="Search views..." className="h-8 pl-8 pr-3 text-xs bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 w-48 transition-all placeholder:text-slate-400 text-slate-700" />
        </div>
      </div>

      <div className="flex items-center space-x-2 w-full sm:w-auto justify-end">
        <button className="h-8 px-3 flex items-center space-x-2 bg-white border border-slate-200 rounded-md text-xs font-medium text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-all">
          <Calendar className="w-3.5 h-3.5 text-slate-500" />
          <span>Last 30 days</span>
          <ChevronDown className="w-3 h-3 text-slate-400 ml-1" />
        </button>

        <button className="h-8 px-3 flex items-center space-x-2 bg-white border border-slate-200 rounded-md text-xs font-medium text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-all">
          <Filter className="w-3.5 h-3.5 text-slate-500" />
          <span>Filter</span>
        </button>

        <button className="h-8 w-8 flex items-center justify-center bg-white border border-slate-200 rounded-md text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-all" title="Refresh">
          <RefreshCw className="w-3.5 h-3.5 text-slate-500" />
        </button>

        <button className="h-8 w-8 flex items-center justify-center bg-slate-900 border border-slate-900 rounded-md text-white hover:bg-slate-800 transition-all shadow-sm">
          <Download className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>;
}