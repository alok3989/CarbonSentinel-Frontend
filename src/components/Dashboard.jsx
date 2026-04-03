import React from 'react';
import SummaryCards from './SummaryCards';
import RiskChart from './RiskChart';
import TransactionsTable from './TransactionsTable';

const Dashboard = () => {
  return (
    <div className="dashboard-content">
      <SummaryCards />
      <RiskChart />
      <TransactionsTable />
    </div>
  );
};

export default Dashboard;
