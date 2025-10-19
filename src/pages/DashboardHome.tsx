import React, { useState, useEffect } from 'react';
import { 
  Scale, 
  TrendingUp, 
  Users, 
  FileText, 
  Activity, 
  Clock, 
  AlertCircle, 
  CheckCircle,
  MoreVertical,
  RefreshCw,
  Calendar,
  BarChart3,
  Target
} from 'lucide-react';
import './DashboardHome.css';

const DashboardHome: React.FC = () => {
  const stats = [
    {
      title: 'Total Weighings Today',
      value: '127',
      change: '+12%',
      icon: Scale,
      color: 'blue'
    },
    {
      title: 'Active Vehicles',
      value: '23',
      change: '+5%',
      icon: Users,
      color: 'green'
    },
    {
      title: 'Revenue Today',
      value: '₹45,230',
      change: '+8%',
      icon: TrendingUp,
      color: 'purple'
    },
    {
      title: 'Pending Reports',
      value: '7',
      change: '-2%',
      icon: FileText,
      color: 'orange'
    }
  ];

  const recentTransactions = [
    { id: 'WB001', vehicle: 'MH12AB1234', weight: '25.5 MT', time: '10:30 AM', status: 'Completed' },
    { id: 'WB002', vehicle: 'GJ05CD5678', weight: '18.2 MT', time: '10:15 AM', status: 'Completed' },
    { id: 'WB003', vehicle: 'KA09EF9012', weight: '32.1 MT', time: '09:45 AM', status: 'In Progress' },
    { id: 'WB004', vehicle: 'DL08GH3456', weight: '15.8 MT', time: '09:30 AM', status: 'Completed' },
  ];

  return (
    <div className="dashboard-home">
      <div className="page-header">
        <h1 className="page-title">Dashboard</h1>
        <p className="page-subtitle">Welcome to WeighBridge Management System</p>
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <div key={index} className={`stat-card ${stat.color}`}>
              <div className="stat-header">
                <div className="stat-icon">
                  <IconComponent size={24} />
                </div>
                <div className={`stat-change ${stat.change.startsWith('+') ? 'positive' : 'negative'}`}>
                  {stat.change}
                </div>
              </div>
              <div className="stat-content">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-title">{stat.title}</div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="dashboard-content">
        <div className="content-card">
          <div className="card-header">
            <h2 className="card-title">Recent Transactions</h2>
          </div>
          <div className="transactions-table">
            <div className="table-header">
              <div>Transaction ID</div>
              <div>Vehicle Number</div>
              <div>Weight</div>
              <div>Time</div>
              <div>Status</div>
            </div>
            {recentTransactions.map((transaction) => (
              <div key={transaction.id} className="table-row">
                <div className="transaction-id">{transaction.id}</div>
                <div>{transaction.vehicle}</div>
                <div className="weight">{transaction.weight}</div>
                <div>{transaction.time}</div>
                <div className={`status ${transaction.status.toLowerCase().replace(' ', '-')}`}>
                  {transaction.status}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="content-card">
          <div className="card-header">
            <h2 className="card-title">Quick Actions</h2>
          </div>
          <div className="quick-actions">
            <button className="action-btn primary">
              <Scale size={20} />
              Start New Weighing
            </button>
            <button className="action-btn secondary">
              <FileText size={20} />
              Generate Report
            </button>
            <button className="action-btn secondary">
              <Users size={20} />
              Vehicle Registry
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
