import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const data = [
  { name: 'Forestry (REDD+)', value: 850000 },
  { name: 'Renewable (Solar)', value: 400000 },
  { name: 'Renewable (Wind)', value: 150000 },
  { name: 'Direct Air Capture', value: 50000 },
];

const COLORS = ['#0F172A', '#166534', '#06B6D4', '#475569'];

const Portfolio = () => {
  return (
    <div className="dashboard-content">
      <div className="summary-grid">
        <div className="card" style={{ gridColumn: 'span 1' }}>
          <h3 className="card-label">Asset Distribution</h3>
          <div style={{ height: '250px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="card" style={{ gridColumn: 'span 2' }}>
           <h3 className="section-title">Registry Holdings</h3>
           <div className="table-responsive">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Asset Type</th>
                  <th>Quantity (tCO₂e)</th>
                  <th>Current Value</th>
                  <th>Issuance Registry</th>
                </tr>
              </thead>
              <tbody>
                {data.map((item, idx) => (
                  <tr key={idx}>
                    <td>{item.name}</td>
                    <td>{item.value.toLocaleString()}</td>
                    <td>${(item.value * 42.50).toLocaleString(undefined, {minimumFractionDigits: 2})}</td>
                    <td className="text-green">Verra (VCS)</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
