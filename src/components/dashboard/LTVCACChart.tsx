import React from 'react';
import { Scatter, ScatterChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, ZAxis, Cell, ReferenceLine } from 'recharts';
import { motion } from 'framer-motion';
import { InfoIcon } from 'lucide-react';
const data = [{
  segment: 'KTM Enterprise',
  ltv: 450000,
  cac: 85000,
  customers: 45,
  color: '#7c3aed'
}, {
  segment: 'Pokhara SMB',
  ltv: 180000,
  cac: 42000,
  customers: 120,
  color: '#3b82f6'
}, {
  segment: 'Tech Startups',
  ltv: 95000,
  cac: 28000,
  customers: 280,
  color: '#10b981'
}, {
  segment: 'Freelancers',
  ltv: 35000,
  cac: 12000,
  customers: 850,
  color: '#f59e0b'
}, {
  segment: 'Students',
  ltv: 8000,
  cac: 3500,
  customers: 420,
  color: '#94a3b8'
}];
const CustomTooltip = ({
  active,
  payload
}: any) => {
  if (active && payload && payload.length) {
    const item = payload[0].payload;
    const ratio = (item.ltv / item.cac).toFixed(1);
    return <div className="bg-white border border-slate-200 p-3 shadow-lg rounded-lg z-50">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-2 h-2 rounded-full" style={{
          backgroundColor: item.color
        }} />
          <p className="text-xs font-bold text-slate-900">{item.segment}</p>
        </div>
        <div className="space-y-1">
          <p className="text-xs text-slate-600 flex justify-between gap-4">
            <span>LTV:</span>
            <span className="font-mono font-medium">
              NPR {item.ltv.toLocaleString()}
            </span>
          </p>
          <p className="text-xs text-slate-600 flex justify-between gap-4">
            <span>CAC:</span>
            <span className="font-mono font-medium">
              NPR {item.cac.toLocaleString()}
            </span>
          </p>
          <p className="text-xs text-slate-600 flex justify-between gap-4">
            <span>Customers:</span>
            <span className="font-mono font-medium">{item.customers}</span>
          </p>
          <div className="pt-1 mt-1 border-t border-slate-100">
            <p className="text-xs font-bold text-slate-900 flex justify-between gap-4">
              <span>LTV:CAC Ratio:</span>
              <span className={`font-mono ${parseFloat(ratio) >= 3 ? 'text-emerald-600' : 'text-rose-600'}`}>
                {ratio}:1
              </span>
            </p>
          </div>
        </div>
      </div>;
  }
  return null;
};
export function LTVCACChart() {
  return <motion.div initial={{
    opacity: 0,
    y: 10
  }} animate={{
    opacity: 1,
    y: 0
  }} transition={{
    duration: 0.4,
    delay: 0.3
  }} className="bg-white border border-slate-200 rounded-lg p-4 h-[380px] w-full flex flex-col">
      <div className="flex justify-between items-start mb-4">
        <div>
          <div className="flex items-center gap-1.5">
            <h3 className="text-xs font-semibold text-slate-900">
              LTV vs CAC Analysis
            </h3>
            <div className="group relative">
              <InfoIcon className="w-3 h-3 text-slate-400 cursor-help" />
              <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 hidden group-hover:block w-56 p-2 bg-slate-800 text-white text-[10px] rounded shadow-xl z-10">
                Customer Lifetime Value vs Customer Acquisition Cost by segment.
                Bubble size = customer count. Target ratio: 3:1 or higher.
              </div>
            </div>
          </div>
          <p className="text-[10px] text-slate-400 mt-0.5">
            By customer segment (bubble size = count)
          </p>
        </div>
      </div>

      <div className="flex-1 min-h-0 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{
          top: 10,
          right: 10,
          bottom: 20,
          left: 10
        }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis type="number" dataKey="cac" name="CAC" axisLine={false} tickLine={false} tick={{
            fontSize: 10,
            fill: '#64748b'
          }} tickFormatter={val => `${val / 1000}k`} label={{
            value: 'Customer Acquisition Cost (NPR)',
            position: 'bottom',
            fontSize: 10,
            fill: '#64748b',
            offset: 5
          }} />
            <YAxis type="number" dataKey="ltv" name="LTV" axisLine={false} tickLine={false} tick={{
            fontSize: 10,
            fill: '#64748b'
          }} tickFormatter={val => `${val / 1000}k`} label={{
            value: 'Lifetime Value (NPR)',
            angle: -90,
            position: 'left',
            fontSize: 10,
            fill: '#64748b',
            offset: 0
          }} />
            <ZAxis type="number" dataKey="customers" range={[100, 1000]} />
            <Tooltip content={<CustomTooltip />} cursor={{
            strokeDasharray: '3 3'
          }} />
            <ReferenceLine segment={[{
            x: 0,
            y: 0
          }, {
            x: 100000,
            y: 300000
          }]} stroke="#10b981" strokeDasharray="4 4" strokeWidth={1} label={{
            value: '3:1 Target',
            position: 'top',
            fontSize: 10,
            fill: '#10b981'
          }} />
            <Scatter name="Segments" data={data}>
              {data.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="border-t border-slate-100 pt-3 mt-2">
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          {data.map(item => <div key={item.segment} className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full" style={{
            backgroundColor: item.color
          }} />
              <span className="text-[10px] text-slate-600">{item.segment}</span>
            </div>)}
        </div>
      </div>
    </motion.div>;
}