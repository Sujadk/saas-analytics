import React from 'react';
import { FilterBar } from '../components/dashboard/FilterBar';
import { KPICard } from '../components/dashboard/KPICard';
import { TimeSeriesChart } from '../components/dashboard/TimeSeriesChart';
import { FunnelChart } from '../components/dashboard/FunnelChart';
import { DataTable } from '../components/dashboard/DataTable';
import { GeoBreakdown } from '../components/dashboard/GeoBreakdown';
import { ChannelComparisonChart } from '../components/dashboard/ChannelComparisonChart';
import { PlanDistributionChart } from '../components/dashboard/PlanDistributionChart';
import { RevenueBreakdownChart } from '../components/dashboard/RevenueBreakdownChart';
import { CustomerSegmentChart } from '../components/dashboard/CustomerSegmentChart';
import { MetricComparisonChart } from '../components/dashboard/MetricComparisonChart';
import { CohortRetentionChart } from '../components/dashboard/CohortRetentionChart';
import { AdvancedFilterForm } from '../components/dashboard/AdvancedFilterForm';
import { ChurnAnalysisChart } from '../components/dashboard/ChurnAnalysisChart';
import { LTVCACChart } from '../components/dashboard/LTVCACChart';
import { FeatureAdoptionChart } from '../components/dashboard/FeatureAdoptionChart';
import { GrowthGaugeChart } from '../components/dashboard/GrowthGaugeChart';
import { TopCustomersTable } from '../components/dashboard/TopCustomersTable';
import { RecentEventsTable } from '../components/dashboard/RecentEventsTable';
import { ExportDataForm } from '../components/dashboard/ExportDataForm';
export function AnalyticsDashboard() {
  return <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-12">
      <FilterBar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* KPI Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <KPICard title="Total Revenue" value="248,320" prefix="NPR" change={12.5} delay={0} />
          <KPICard title="Active Users" value="14,290" change={8.2} delay={0.1} />
          <KPICard title="Conversion Rate" value="2.4" suffix="%" change={-1.1} trend="down" delay={0.2} />
          <KPICard title="Avg. Order Value" value="1,250" prefix="NPR" change={5.4} delay={0.3} />
        </div>

        {/* Advanced Filters & Export */}
        <div className="flex items-start justify-between gap-4">
          <AdvancedFilterForm />
          <div className="relative">
            <ExportDataForm />
          </div>
        </div>

        {/* Core Performance Section */}
        <div className="space-y-3">
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider opacity-80">
            Core Performance
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 h-auto lg:h-[340px]">
            <div className="lg:col-span-2 h-full">
              <TimeSeriesChart />
            </div>
            <div className="lg:col-span-1 h-full">
              <FunnelChart />
            </div>
          </div>
        </div>

        {/* Acquisition & Plans */}
        <div className="space-y-3">
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider opacity-80">
            Acquisition & Plans
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            <ChannelComparisonChart />
            <PlanDistributionChart />
            <CustomerSegmentChart />
          </div>
        </div>

        {/* Revenue & Health */}
        <div className="space-y-3">
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider opacity-80">
            Revenue & Health
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            <RevenueBreakdownChart />
            <MetricComparisonChart />
            <CohortRetentionChart />
          </div>
        </div>

        {/* Advanced Analytics */}
        <div className="space-y-3">
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider opacity-80">
            Advanced Analytics
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            <ChurnAnalysisChart />
            <LTVCACChart />
            <FeatureAdoptionChart />
          </div>
        </div>

        {/* Growth Metrics */}
        <div className="space-y-3">
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider opacity-80">
            Growth Metrics
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
            <GrowthGaugeChart />
            <div className="lg:col-span-2">
              <TopCustomersTable />
            </div>
          </div>
        </div>

        {/* Activity & Data */}
        <div className="space-y-3">
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider opacity-80">
            Activity & Detailed Data
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
            <RecentEventsTable />
            <div className="lg:col-span-2">
              <DataTable />
            </div>
          </div>
        </div>

        {/* Geographic Breakdown */}
        <div className="space-y-3">
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider opacity-80">
            Geographic Distribution
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
            <GeoBreakdown />
          </div>
        </div>
      </main>

      <footer className="max-w-7xl mx-auto px-6 py-6 text-center border-t border-slate-200 mt-12">
        <p className="text-[10px] text-slate-400">
          Data updated: Just now • Kathmandu, Nepal (UTC+5:45) • SaaS Analytics
          v2.4
        </p>
      </footer>
    </div>;
}