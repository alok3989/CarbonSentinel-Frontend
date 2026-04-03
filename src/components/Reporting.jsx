import React from 'react';
import { DownloadCloud, ExternalLink } from 'lucide-react';

const reports = [
  { title: 'Q1 2024 ESG Compliance Report', date: 'April 1, 2024', type: 'PDF', size: '2.4 MB' },
  { title: 'FY 2023 Annual Carbon Audit', date: 'January 15, 2024', type: 'PDF', size: '5.1 MB' },
  { title: 'Transaction Ledger Export (H1)', date: 'June 30, 2024', type: 'CSV', size: '840 KB' },
  { title: 'Scope 3 Emissions Offset Proof', date: 'March 10, 2024', type: 'PDF', size: '1.2 MB' },
];

const Reporting = () => {
  return (
    <div className="dashboard-content">
       <div className="card chart-container">
          <h3 className="section-title">Compliance Reports & Export</h3>
          <p className="text-muted" style={{ marginBottom: '24px' }}>All cryptographic proofs and regulatory compliance documents are automatically generated and securely stored.</p>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
             {reports.map((report, idx) => (
                <div key={idx} style={{ padding: '24px', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                   <div>
                      <h4 style={{ color: 'var(--text-primary)', margin: '0 0 4px 0', fontWeight: '600' }}>{report.title}</h4>
                      <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Generated: {report.date} • {report.type} • {report.size}</div>
                   </div>
                   <button className="icon-btn" style={{ padding: '8px', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)' }}>
                      <DownloadCloud size={18} />
                   </button>
                </div>
             ))}
          </div>
       </div>

       <div className="card">
         <h3 className="section-title">API & Webhooks Integration</h3>
         <p className="text-muted" style={{ marginBottom: '16px' }}>Need automated reporting? Connect your internal systems directly to Carbon Sentinel.</p>
         <button className="badge" style={{ backgroundColor: 'var(--bg-sidebar)', color: 'var(--text-inverse)', cursor: 'pointer', border: 'none', padding: '8px 16px', gap: '8px' }}>
            <ExternalLink size={14} /> Developer Documentation
         </button>
       </div>
    </div>
  );
};

export default Reporting;
