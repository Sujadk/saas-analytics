# 📊 SaaS Analytics Dashboard

A modern, interactive analytics dashboard built with React, TypeScript, and Tailwind CSS. This dashboard provides comprehensive insights into SaaS business metrics with beautiful visualizations and real-time data analysis.

![React](https://img.shields.io/badge/React-18.3.1-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5.4-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.17-38bdf8)
![Vite](https://img.shields.io/badge/Vite-5.2.0-646cff)

## ✨ Features

### 📈 Core Analytics

- **Real-time KPI Cards** - Track revenue, active users, conversion rates, and average order value
- **Time Series Charts** - Visualize metrics over time with interactive line and area charts
- **Funnel Analysis** - Monitor conversion funnels and identify drop-off points
- **Cohort Retention** - Analyze user retention patterns across different cohorts

### 📊 Business Intelligence

- **Revenue Breakdown** - Detailed revenue analysis by segment and category
- **Customer Segmentation** - Visualize customer segments and their characteristics
- **Channel Comparison** - Compare performance across different acquisition channels
- **Plan Distribution** - Analyze subscription plan adoption and distribution

### 🚀 Advanced Features

- **Churn Analysis** - Identify and analyze churn patterns
- **LTV/CAC Metrics** - Track Lifetime Value to Customer Acquisition Cost ratios
- **Feature Adoption** - Monitor feature usage and adoption rates
- **Growth Gauges** - Real-time growth indicators with visual gauges
- **Geographic Breakdown** - Location-based performance metrics

### 🎯 Data Management

- **Advanced Filtering** - Multi-dimensional data filtering capabilities
- **Data Export** - Export analytics data in multiple formats
- **Recent Events Tracking** - Monitor and analyze recent user events
- **Top Customers Table** - Identify and track your best customers

## 🛠️ Tech Stack

- **Frontend Framework:** React 18.3.1
- **Language:** TypeScript 5.5.4
- **Styling:** Tailwind CSS 3.4.17
- **Build Tool:** Vite 5.2.0
- **Charts:** Recharts 2.12.7
- **Animations:** Framer Motion 11.5.4
- **Icons:** Lucide React 0.522.0
- **Utilities:** clsx, tailwind-merge

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone https://github.com/yourusername/saas-analytics.git
cd saas-analytics
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 📜 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📁 Project Structure

```
saas-analytics/
├── src/
│   ├── components/
│   │   └── dashboard/
│   │       ├── AdvancedFilterForm.tsx
│   │       ├── ChannelComparisonChart.tsx
│   │       ├── ChurnAnalysisChart.tsx
│   │       ├── CohortRetentionChart.tsx
│   │       ├── CustomerSegmentChart.tsx
│   │       ├── DataTable.tsx
│   │       ├── ExportDataForm.tsx
│   │       ├── FeatureAdoptionChart.tsx
│   │       ├── FilterBar.tsx
│   │       ├── FunnelChart.tsx
│   │       ├── GeoBreakdown.tsx
│   │       ├── GrowthGaugeChart.tsx
│   │       ├── KPICard.tsx
│   │       ├── LTVCACChart.tsx
│   │       ├── MetricComparisonChart.tsx
│   │       ├── PlanDistributionChart.tsx
│   │       ├── RecentEventsTable.tsx
│   │       ├── RevenueBreakdownChart.tsx
│   │       ├── TimeSeriesChart.tsx
│   │       └── TopCustomersTable.tsx
│   ├── hooks/
│   │   └── useAnimatedValue.ts
│   ├── lib/
│   │   └── utils.ts
│   ├── pages/
│   │   └── AnalyticsDashboard.tsx
│   ├── App.tsx
│   ├── index.tsx
│   └── index.css
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
└── postcss.config.js
```

## 🎨 Component Overview

### Dashboard Components

- **KPICard** - Animated metric cards with trend indicators
- **TimeSeriesChart** - Multi-line time series visualization
- **FunnelChart** - Conversion funnel visualization
- **CohortRetentionChart** - Retention heatmap
- **ChurnAnalysisChart** - Churn prediction and analysis
- **LTVCACChart** - Lifetime value metrics
- **FeatureAdoptionChart** - Feature usage tracking
- **GeoBreakdown** - Geographic distribution maps
- **FilterBar** - Global filtering controls
- **AdvancedFilterForm** - Complex multi-field filtering
- **ExportDataForm** - Data export functionality

## 🎯 Key Features Implementation

### Animated KPIs

The dashboard uses `framer-motion` for smooth animations and the custom `useAnimatedValue` hook for number counting animations.

### Responsive Design

Built mobile-first with Tailwind CSS, ensuring perfect display across all device sizes.

### Interactive Charts

All charts are interactive, built with Recharts, providing tooltips, legends, and drill-down capabilities.

### Performance Optimized

Leverages Vite for lightning-fast development and optimized production builds.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [React](https://react.dev/) - UI Framework
- [Recharts](https://recharts.org/) - Chart Library
- [Tailwind CSS](https://tailwindcss.com/) - CSS Framework
- [Lucide](https://lucide.dev/) - Icon Library
- [Framer Motion](https://www.framer.com/motion/) - Animation Library

## 📧 Contact

Your Name - [@sujanadhikari](https://www.linkedin.com/in/sujanadhikari123/)

Project Link: [https://github.com/Sujadk/saas-analytics](https://github.com/Sujadk/saas-analytics)

---

⭐ If you find this project useful, please consider giving it a star!
