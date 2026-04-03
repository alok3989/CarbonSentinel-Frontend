import React from 'react';
import { AlertTriangle, ShieldCheck } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer } from 'recharts';

const riskData = [
  { day: 'Mon', anomalies: 4 },
  { day: 'Tue', anomalies: 2 },
  { day: 'Wed', anomalies: 7 },
  { day: 'Thu', anomalies: 1 },
  { day: 'Fri', anomalies: 3 },
  { day: 'Sat', anomalies: 0 },
  { day: 'Sun', anomalies: 1 },
];

const anomalies = [
  { time: '14:22:05 UTC', event: 'Unusual Volume Spike', asset: 'Nordic Wind', severity: 'Medium', status: 'Investigating' },
  { time: '09:15:30 UTC', event: 'Invalid Cryptographic Hash', asset: 'Amazon Conservation', severity: 'High', status: 'Blocked' },
  { time: '08:02:11 UTC', event: 'Geographic Mismatch', asset: 'Sahara Solar Grid', severity: 'Low', status: 'Resolved' },
];

const RiskAnalysis = () => {
  return (
    <div className="dashboard-content">

      <div className="card chart-container" style={{ marginBottom: '32px' }}>
         <h3 className="section-title">Anomalies Detected (7-Day Rolling)</h3>
         <div style={{ height: '250px', width: '100%' }}>
           <ResponsiveContainer width="100%" height="100%">
             <BarChart data={riskData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
               <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
               <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} dy={10} />
               <YAxis allowDecimals={false} axisLine={false} tickLine={false} tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} />
               <RechartsTooltip cursor={{ fill: 'rgba(15, 23, 42, 0.05)' }} contentStyle={{ backgroundColor: 'var(--bg-sidebar)', color: 'var(--text-inverse)', borderRadius: 'var(--radius-sm)', border: 'none' }} />
               <Bar dataKey="anomalies" fill="var(--status-red-text)" radius={[4, 4, 0, 0]} />
             </BarChart>
           </ResponsiveContainer>
         </div>
      </div>

      <div className="summary-grid">
         <div className="card">
            <h3 className="card-label">Overall Network Risk</h3>
            <div className="card-value"><span className="number">12.4</span><span className="unit">/100</span></div>
            <div className="progress-section">
               <div className="progress-label">Risk Level: Low</div>
               <div className="progress-bar-container">
               <div className="progress-bar-fill" style={{ width: '12.4%', backgroundColor: 'var(--brand-green)' }}></div>
               </div>
            </div>
         </div>
         <div className="card">
            <h3 className="card-label">Blocked Transactions</h3>
            <div className="card-value"><span className="number" style={{color: 'var(--status-red-text)'}}>4</span></div>
            <p className="text-muted" style={{fontSize: '0.875rem'}}>In the last 24 hours</p>
         </div>
      </div>

      <div className="card table-container">
        <h3 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
           <AlertTriangle size={20} color="var(--status-red-text)" /> Security Anomaly Logs
        </h3>
        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr>
                <th>Timestamp</th>
                <th>Event Type</th>
                <th>Target Asset</th>
                <th>Severity</th>
                <th>System Status</th>
              </tr>
            </thead>
            <tbody>
              {anomalies.map((item, idx) => (
                <tr key={idx}>
                  <td className="tx-id">{item.time}</td>
                  <td>{item.event}</td>
                  <td>{item.asset}</td>
                  <td>
                     <span className={`badge ${item.severity === 'High' ? 'anomalous' : ''}`} style={item.severity !== 'High' ? {backgroundColor: '#FEF08A', color: '#854D0E'} : {}}>
                        {item.severity}
                     </span>
                  </td>
                  <td>{item.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default RiskAnalysis;
