import React from 'react';
import { Scale, Truck, Users, BarChart3, LogOut, Settings } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const stats = [
    {
      icon: <Truck />,
      label: 'Vehicles Today',
      value: '45',
      trend: '+12%'
    },
    {
      icon: <Scale />,
      label: 'Total Weight',
      value: '1,234.5T',
      trend: '+8%'
    },
    {
      icon: <Users />,
      label: 'Active Operators',
      value: '6',
      trend: '0%'
    },
    {
      icon: <BarChart3 />,
      label: 'Efficiency',
      value: '94.2%',
      trend: '+2%'
    }
  ];

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      logout();
      navigate('/login', { replace: true });
    }
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-left">
          <div className="logo-container">
            <Scale className="logo-icon" />
            <span>WeighBridge System</span>
          </div>
        </div>
        
        <div className="header-right">
          <div className="user-info">
            <div className="user-details">
              <span className="user-name">{user?.fullName}</span>
              <span className="user-role">{user?.role}</span>
            </div>
            <div className="user-avatar">
              {user?.fullName?.charAt(0)}
            </div>
          </div>
          
          <button className="header-btn" title="Settings">
            <Settings size={20} />
          </button>
          
          <button className="header-btn logout-btn" onClick={handleLogout} title="Logout">
            <LogOut size={20} />
          </button>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="dashboard-content">
          <div className="page-header">
            <h1>Dashboard</h1>
            <p>Welcome back, {user?.fullName}! Here's your weighbridge overview.</p>
          </div>

          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <div className="stat-icon">
                  {stat.icon}
                </div>
                <div className="stat-content">
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                  <div className={`stat-trend ${stat.trend.startsWith('+') ? 'positive' : stat.trend.startsWith('-') ? 'negative' : 'neutral'}`}>
                    {stat.trend}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="dashboard-grid">
            <div className="dashboard-card">
              <h3>Recent Weighings</h3>
              <div className="card-content">
                <div className="empty-state">
                  <Scale size={48} />
                  <p>No recent weighings</p>
                  <button className="primary-btn">Start New Weighing</button>
                </div>
              </div>
            </div>

            <div className="dashboard-card">
              <h3>Quick Actions</h3>
              <div className="card-content">
                <div className="action-buttons">
                  <button className="action-btn">
                    <Scale size={24} />
                    <span>New Weighing</span>
                  </button>
                  <button className="action-btn">
                    <Truck size={24} />
                    <span>Vehicle Registry</span>
                  </button>
                  <button className="action-btn">
                    <BarChart3 size={24} />
                    <span>Reports</span>
                  </button>
                  <button className="action-btn">
                    <Settings size={24} />
                    <span>Settings</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="demo-credentials">
            <h4>Demo Credentials:</h4>
            <p><strong>Admin:</strong> username: admin, password: admin123</p>
            <p><strong>Operator:</strong> username: operator, password: op123</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
