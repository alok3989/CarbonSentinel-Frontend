import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer } from 'recharts';

const marketChartData = [
  { name: '10:00', price: 42.10 },
  { name: '11:00', price: 42.40 },
  { name: '12:00', price: 42.25 },
  { name: '13:00', price: 42.60 },
  { name: '14:00', price: 43.10 },
  { name: '15:00', price: 42.80 },
  { name: '16:00', price: 42.95 },
];

const listings = [
  { id: 'M-102', project: 'Amazon Rainforest Conservation', type: 'REDD+', origin: 'Brazil', volume: '250,000', price: '$42.50', trend: '+1.2%' },
  { id: 'M-105', project: 'Sahara Solar Grid', type: 'Renewable', origin: 'Morocco', volume: '100,000', price: '$38.00', trend: '-0.5%' },
  { id: 'M-108', project: 'Nordic Wind Expansion', type: 'Renewable', origin: 'Norway', volume: '75,000', price: '$45.10', trend: '+0.8%' },
  { id: 'M-112', project: 'Borneo Afforestation', type: 'Forestry', origin: 'Indonesia', volume: '180,000', price: '$40.20', trend: '+2.1%' },
];

const Market = () => {
  return (
    <div className="dashboard-content">
      <div className="card chart-container" style={{ marginBottom: '32px' }}>
        <h3 className="section-title">Global Spot Price Index Overview</h3>
        <div style={{ height: '300px', width: '100%' }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={marketChartData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} dy={10} />
              <YAxis domain={['auto', 'auto']} axisLine={false} tickLine={false} tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} tickFormatter={(value) => `$${value}`} />
              <RechartsTooltip contentStyle={{ backgroundColor: 'var(--bg-sidebar)', color: 'var(--text-inverse)', borderRadius: 'var(--radius-sm)', border: 'none' }} itemStyle={{ color: 'var(--brand-cyan)' }} />
              <Line type="monotone" dataKey="price" stroke="var(--brand-cyan)" strokeWidth={3} dot={{ r: 4, fill: 'var(--bg-secondary)', stroke: 'var(--brand-cyan)', strokeWidth: 2 }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card table-container" style={{ marginBottom: '32px' }}>
        <h3 className="section-title">Live Market Listings</h3>
        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr>
                <th>Listing ID</th>
                <th>Project Name</th>
                <th>Type</th>
                <th>Origin</th>
                <th>Available Volume (tCO₂e)</th>
                <th>Spot Price</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {listings.map((item) => (
                <tr key={item.id}>
                  <td className="tx-id">{item.id}</td>
                  <td>{item.project}</td>
                  <td>{item.type}</td>
                  <td>{item.origin}</td>
                  <td>{item.volume}</td>
                  <td>
                    {item.price} <span className={item.trend.startsWith('+') ? 'trend positive' : 'trend negative'} style={{marginLeft: '4px'}}>{item.trend}</span>
                  </td>
                  <td>
                    <button className="badge verified" style={{ cursor: 'pointer', border: 'none', gap: '4px' }}>
                      <ShoppingCart size={12} /> Buy/Trade
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      <div className="summary-grid">
         <div className="card">
            <h3 className="card-label">Market Liquidity</h3>
            <div className="card-value"><span className="number">High</span></div>
            <p className="text-muted" style={{fontSize: '0.875rem'}}>Average spread: $0.15</p>
         </div>
         <div className="card">
            <h3 className="card-label">24h Trading Volume</h3>
            <div className="card-value"><span className="number">1.2M</span> <span className="unit">tCO₂e</span></div>
            <p className="text-green" style={{fontSize: '0.875rem', fontWeight: 600}}>+14% vs yesterday</p>
         </div>
      </div>
    </div>
  );
};

export default Market;
