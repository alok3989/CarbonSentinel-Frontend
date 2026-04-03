import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import './RiskChart.css';

const data = [
  { name: 'Jan', risk: 20 },
  { name: 'Feb', risk: 80 },
  { name: 'Mar', risk: 45 },
  { name: 'Apr', risk: 78 },
  { name: 'May', risk: 60 },
  { name: 'Jun', risk: 85 },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="custom-tooltip">
        <p className="label">{`${label} 14: ${payload[0].value} (Moderate)`}</p>
      </div>
    );
  }
  return null;
};

const RiskChart = () => {
  return (
    <div className="card chart-container">
      <h3 className="section-title">Dynamic Risk Scoring Over Time (H1 2024)</h3>
      <div className="chart-wrapper">
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart
            data={data}
            margin={{ top: 20, right: 30, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--bg-sidebar)" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="var(--bg-sidebar)" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis 
              dataKey="name" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
              dy={10}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
              domain={[0, 100]}
              ticks={[0, 20, 40, 60, 100]}
            />
            <CartesianGrid vertical={false} stroke="var(--border-color)" strokeDasharray="3 3" />
            <Tooltip content={<CustomTooltip />} />
            <Area 
              type="monotone" 
              dataKey="risk" 
              stroke="var(--bg-sidebar)" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorRisk)" 
              activeDot={{ r: 6, fill: 'var(--bg-secondary)', stroke: 'var(--bg-sidebar)', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
        <div className="chart-x-legend">Jan - Jun</div>
      </div>
    </div>
  );
};

export default RiskChart;
