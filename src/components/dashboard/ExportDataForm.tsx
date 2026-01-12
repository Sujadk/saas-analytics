import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DownloadIcon, FileTextIcon, FileSpreadsheetIcon, FileJsonIcon, CalendarIcon, CheckIcon } from 'lucide-react';
export function ExportDataForm() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedFormat, setSelectedFormat] = useState<'csv' | 'xlsx' | 'json' | 'pdf'>('csv');
  const [dateRange, setDateRange] = useState('last_30_days');
  const [isExporting, setIsExporting] = useState(false);
  const [exportSuccess, setExportSuccess] = useState(false);
  const formats = [{
    id: 'csv',
    name: 'CSV',
    icon: FileTextIcon,
    description: 'Comma-separated values'
  }, {
    id: 'xlsx',
    name: 'Excel',
    icon: FileSpreadsheetIcon,
    description: 'Microsoft Excel format'
  }, {
    id: 'json',
    name: 'JSON',
    icon: FileJsonIcon,
    description: 'JavaScript Object Notation'
  }, {
    id: 'pdf',
    name: 'PDF',
    icon: FileTextIcon,
    description: 'Portable Document Format'
  }];
  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      setExportSuccess(true);
      setTimeout(() => {
        setExportSuccess(false);
        setIsOpen(false);
      }, 2000);
    }, 1500);
  };
  return <div className="w-full">
      <button onClick={() => setIsOpen(!isOpen)} className="flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium rounded-lg shadow-sm transition-all">
        <DownloadIcon className="w-3.5 h-3.5" />
        Export Data
      </button>

      <AnimatePresence>
        {isOpen && <motion.div initial={{
        opacity: 0,
        scale: 0.95,
        y: -10
      }} animate={{
        opacity: 1,
        scale: 1,
        y: 0
      }} exit={{
        opacity: 0,
        scale: 0.95,
        y: -10
      }} className="absolute right-4 top-full mt-2 w-80 bg-white border border-slate-200 rounded-lg shadow-xl z-50 overflow-hidden">
            <div className="p-4 border-b border-slate-100">
              <h3 className="text-sm font-semibold text-slate-900">
                Export Dashboard Data
              </h3>
              <p className="text-[10px] text-slate-500 mt-0.5">
                Choose format and date range
              </p>
            </div>

            <div className="p-4 space-y-4">
              {/* Format Selection */}
              <div>
                <label className="text-xs font-semibold text-slate-700 mb-2 block">
                  Export Format
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {formats.map(format => {
                const Icon = format.icon;
                const isSelected = selectedFormat === format.id;
                return <button key={format.id} onClick={() => setSelectedFormat(format.id as any)} className={`p-3 rounded-lg border-2 transition-all text-left ${isSelected ? 'border-blue-500 bg-blue-50' : 'border-slate-200 hover:border-slate-300 bg-white'}`}>
                        <div className="flex items-center gap-2 mb-1">
                          <Icon className={`w-4 h-4 ${isSelected ? 'text-blue-600' : 'text-slate-600'}`} />
                          <span className={`text-xs font-medium ${isSelected ? 'text-blue-900' : 'text-slate-900'}`}>
                            {format.name}
                          </span>
                          {isSelected && <CheckIcon className="w-3 h-3 text-blue-600 ml-auto" />}
                        </div>
                        <p className="text-[9px] text-slate-500">
                          {format.description}
                        </p>
                      </button>;
              })}
                </div>
              </div>

              {/* Date Range */}
              <div>
                <label className="text-xs font-semibold text-slate-700 mb-2 block">
                  Date Range
                </label>
                <div className="relative">
                  <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                  <select value={dateRange} onChange={e => setDateRange(e.target.value)} className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all appearance-none cursor-pointer">
                    <option value="last_7_days">Last 7 days</option>
                    <option value="last_30_days">Last 30 days</option>
                    <option value="last_90_days">Last 90 days</option>
                    <option value="this_month">
                      This month (Nepali calendar)
                    </option>
                    <option value="last_month">
                      Last month (Nepali calendar)
                    </option>
                    <option value="this_quarter">This quarter</option>
                    <option value="all_time">All time</option>
                  </select>
                </div>
              </div>

              {/* Data Selection */}
              <div>
                <label className="text-xs font-semibold text-slate-700 mb-2 block">
                  Include Data
                </label>
                <div className="space-y-2">
                  {['Revenue metrics', 'User analytics', 'Conversion data', 'Customer details'].map(item => <label key={item} className="flex items-center gap-2 cursor-pointer group">
                      <input type="checkbox" defaultChecked className="rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
                      <span className="text-xs text-slate-600 group-hover:text-slate-900">
                        {item}
                      </span>
                    </label>)}
                </div>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-100 flex gap-2">
              <button onClick={() => setIsOpen(false)} className="flex-1 px-4 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-white rounded-lg transition-colors border border-slate-200">
                Cancel
              </button>
              <button onClick={handleExport} disabled={isExporting || exportSuccess} className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium rounded-lg shadow-sm flex items-center justify-center gap-2 transition-all disabled:opacity-70 disabled:cursor-not-allowed">
                {exportSuccess ? <>
                    <CheckIcon className="w-3.5 h-3.5" />
                    Exported!
                  </> : isExporting ? <>
                    <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Exporting...
                  </> : <>
                    <DownloadIcon className="w-3.5 h-3.5" />
                    Export
                  </>}
              </button>
            </div>
          </motion.div>}
      </AnimatePresence>
    </div>;
}