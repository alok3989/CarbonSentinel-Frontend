import React from 'react';
import './SummaryCards.css';
import { ArrowUpRight } from 'lucide-react';

const SummaryCards = () => {
  return (
    <div className="summary-grid">
      <div className="card summary-card">
        <h3 className="card-label">1. Total Carbon Credits Owned</h3>
        <div className="card-value">
          <span className="number">1,450,000</span>
          <span className="unit">tCO₂e</span>
        </div>
        <div className="card-meta">
          <span className="trend positive">
            <ArrowUpRight size={14} />+5.2% Monthly
          </span>
          <div className="status-meta">
            Status: <span className="text-green">Verified</span>
            <br />
            <span className="text-muted">2,450 Transactions</span>
          </div>
        </div>
      </div>

      <div className="card summary-card">
        <h3 className="card-label">2. Total Offset Achieved</h3>
        <div className="card-value">
          <span className="number">890,500</span>
          <span className="unit">tCO₂e</span>
        </div>
        <div className="progress-section">
          <div className="progress-label">61.4% Progress to Net Zero 2030</div>
          <div className="progress-bar-container">
            <div className="progress-bar-fill" style={{ width: '61.4%' }}></div>
          </div>
        </div>
        <div className="card-meta">
          <span className="trend positive">
            <ArrowUpRight size={14} />+12.1% YoY
          </span>
        </div>
      </div>

      <div className="card summary-card">
        <h3 className="card-label">3. Average Credit Price</h3>
        <div className="card-value">
          <span className="number">$42.75</span>
          <span className="unit">/tCO₂e</span>
        </div>
        <div className="card-meta">
          <span className="trend positive">
            <ArrowUpRight size={14} />+1.8% change
          </span>
          <div className="status-meta mt-16">
            <span className="text-muted">10 Markets Covered</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SummaryCards;
