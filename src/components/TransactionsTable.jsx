import React from 'react';
import './TransactionsTable.css';

const transactions = [
  { id: 'CS-9871', date: '2024-06-25', assetType: 'REDD+ VCS', project: 'Amazon Conservation', qty: '120,000', price: '$41.50', total: '$4.98M', status: 'COMPLETED' },
  { id: 'CS-9869', date: '2024-06-22', assetType: 'Solar Power (CDM)', project: 'Rajasthan PV Project', qty: '75,000', price: '$38.90', total: '$2.92M', status: 'COMPLETED' },
  { id: 'CS-9865', date: '2024-06-18', assetType: 'Wind Farm', project: 'Nordic Wind', qty: '50,000', price: '$45.20', total: '$2.26M', status: 'FAILED' },
  { id: 'CS-9860', date: '2024-06-15', assetType: 'Afforestation', project: 'Borneo Forest', qty: '90,000', price: '$43.80', total: '$3.94M', status: 'COMPLETED' },
];

const TransactionsTable = () => {
  return (
    <div className="card table-container">
      <h3 className="section-title">Recent Transactions</h3>
      <div className="table-responsive">
        <table className="data-table">
          <thead>
            <tr>
              <th>Date YYYY-MM-DD</th>
              <th>Transaction ID</th>
              <th>Asset Type</th>
              <th>Project Name</th>
              <th>Quantity (tCO₂e)</th>
              <th>Price (USD/tCO₂e)</th>
              <th>Total (USD)</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx) => (
              <tr key={tx.id}>
                <td>{tx.date}</td>
                <td className="tx-id">{tx.id}</td>
                <td>{tx.assetType}</td>
                <td>{tx.project}</td>
                <td>{tx.qty}</td>
                <td>{tx.price}</td>
                <td>{tx.total}</td>
                <td>
                  <span className={`badge ${tx.status === 'COMPLETED' ? 'verified' : 'anomalous'}`}>
                    {tx.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionsTable;
