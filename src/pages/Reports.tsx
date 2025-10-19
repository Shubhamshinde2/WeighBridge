import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  Download, 
  Calendar, 
  TrendingUp, 
  TrendingDown, 
  Scale, 
  Truck, 
  FileText,
  Filter,
  ChevronDown,
  Eye,
  PieChart
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Area,
  AreaChart
} from 'recharts';
import './Reports.css';

interface ReportData {
  period: string;
  totalWeight: number;
  transactions: number;
  revenue: number;
  vehicles: number;
}

interface ChartData {
  label: string;
  value: number;
  percentage: number;
}

interface PieData {
  name: string;
  value: number;
  color: string;
  [key: string]: any; // Allow additional properties for Recharts
}

const Reports: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState<'weekly' | 'monthly' | 'quarterly' | 'yearly'>('monthly');
  const [showPeriodDropdown, setShowPeriodDropdown] = useState(false);
  const [reportData, setReportData] = useState<ReportData[]>([]);
  const [chartData, setChartData] = useState<ChartData[]>([]);
  const [pieData, setPieData] = useState<PieData[]>([]);
  const [loading, setLoading] = useState(false);

  const COLORS = ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#ef4444', '#06b6d4'];

  const periodOptions = [
    { value: 'weekly', label: 'Weekly Reports', icon: Calendar },
    { value: 'monthly', label: 'Monthly Reports', icon: Calendar },
    { value: 'quarterly', label: 'Quarterly Reports', icon: Calendar },
    { value: 'yearly', label: 'Yearly Reports', icon: Calendar }
  ];

  // Sample data generator based on period
  const generateSampleData = (period: string): ReportData[] => {
    const data: ReportData[] = [];
    let periods: string[] = [];
    
    switch (period) {
      case 'weekly':
        periods = ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
        break;
      case 'monthly':
        periods = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        break;
      case 'quarterly':
        periods = ['Q1 2024', 'Q2 2024', 'Q3 2024', 'Q4 2024'];
        break;
      case 'yearly':
        periods = ['2021', '2022', '2023', '2024'];
        break;
    }

    periods.forEach((periodName, index) => {
      const baseValue = period === 'yearly' ? 10000 : period === 'quarterly' ? 2500 : period === 'monthly' ? 800 : 200;
      data.push({
        period: periodName,
        totalWeight: baseValue + Math.random() * baseValue * 0.5,
        transactions: Math.floor((baseValue / 10) + Math.random() * (baseValue / 20)),
        revenue: (baseValue * 50) + Math.random() * (baseValue * 25),
        vehicles: Math.floor((baseValue / 20) + Math.random() * (baseValue / 40))
      });
    });

    return data;
  };

  const generateChartData = (data: ReportData[]): ChartData[] => {
    const maxValue = Math.max(...data.map(d => d.totalWeight));
    return data.map(item => ({
      label: item.period,
      value: item.totalWeight,
      percentage: (item.totalWeight / maxValue) * 100
    }));
  };

  const generatePieData = (data: ReportData[]): PieData[] => {
    if (data.length === 0) return [];
    
    const latest = data[data.length - 1];
    const categories = [
      { name: 'Total Weight', value: latest.totalWeight, color: '#3b82f6' },
      { name: 'Transactions', value: latest.transactions * 10, color: '#10b981' }, // Multiply for better visualization
      { name: 'Revenue (000s)', value: latest.revenue / 1000, color: '#8b5cf6' }, // Divide for better scale
      { name: 'Vehicles', value: latest.vehicles * 20, color: '#f59e0b' }, // Multiply for better visualization
    ];
    
    return categories;
  };

  useEffect(() => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      const data = generateSampleData(selectedPeriod);
      setReportData(data);
      setChartData(generateChartData(data));
      setPieData(generatePieData(data));
      setLoading(false);
    }, 500);
  }, [selectedPeriod]);

  const getCurrentPeriodStats = () => {
    if (reportData.length === 0) return null;
    
    const latest = reportData[reportData.length - 1];
    const previous = reportData[reportData.length - 2];
    
    if (!previous) return null;

    const weightChange = ((latest.totalWeight - previous.totalWeight) / previous.totalWeight) * 100;
    const transactionChange = ((latest.transactions - previous.transactions) / previous.transactions) * 100;
    const revenueChange = ((latest.revenue - previous.revenue) / previous.revenue) * 100;

    return {
      weightChange,
      transactionChange,
      revenueChange,
      latest
    };
  };

  const stats = getCurrentPeriodStats();

  const exportReport = () => {
    // Simulate report export
    const dataStr = JSON.stringify(reportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `weighbridge-report-${selectedPeriod}-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="reports-container">
      <div className="page-header">
        <div className="header-content">
          <h1 className="page-title">Reports & Analytics</h1>
          <p className="page-subtitle">Comprehensive weighbridge data analysis and reporting</p>
        </div>
        
        <div className="header-actions">
          {/* Period Selector */}
          <div className="period-selector">
            <button
              className="period-toggle"
              onClick={() => setShowPeriodDropdown(!showPeriodDropdown)}
            >
              <Filter size={18} />
              <span>{periodOptions.find(p => p.value === selectedPeriod)?.label}</span>
              <ChevronDown size={16} className={`dropdown-arrow ${showPeriodDropdown ? 'rotated' : ''}`} />
            </button>
            
            {showPeriodDropdown && (
              <div className="period-dropdown">
                {periodOptions.map((option) => (
                  <button
                    key={option.value}
                    className={`period-option ${selectedPeriod === option.value ? 'active' : ''}`}
                    onClick={() => {
                      setSelectedPeriod(option.value as any);
                      setShowPeriodDropdown(false);
                    }}
                  >
                    <option.icon size={16} />
                    <span>{option.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button className="export-btn" onClick={exportReport}>
            <Download size={18} />
            Export Report
          </button>
        </div>
      </div>

      {/* Statistics Cards */}
      {stats && (
        <div className="stats-overview">
          <div className="stat-card">
            <div className="stat-header">
              <Scale className="stat-icon blue" />
              <div className="stat-trend">
                {stats.weightChange >= 0 ? (
                  <TrendingUp size={16} className="trend-up" />
                ) : (
                  <TrendingDown size={16} className="trend-down" />
                )}
                <span className={`trend-value ${stats.weightChange >= 0 ? 'positive' : 'negative'}`}>
                  {Math.abs(stats.weightChange).toFixed(1)}%
                </span>
              </div>
            </div>
            <div className="stat-content">
              <h3>Total Weight</h3>
              <p className="stat-value">{stats.latest.totalWeight.toLocaleString()} MT</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-header">
              <FileText className="stat-icon green" />
              <div className="stat-trend">
                {stats.transactionChange >= 0 ? (
                  <TrendingUp size={16} className="trend-up" />
                ) : (
                  <TrendingDown size={16} className="trend-down" />
                )}
                <span className={`trend-value ${stats.transactionChange >= 0 ? 'positive' : 'negative'}`}>
                  {Math.abs(stats.transactionChange).toFixed(1)}%
                </span>
              </div>
            </div>
            <div className="stat-content">
              <h3>Transactions</h3>
              <p className="stat-value">{stats.latest.transactions.toLocaleString()}</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-header">
              <TrendingUp className="stat-icon purple" />
              <div className="stat-trend">
                {stats.revenueChange >= 0 ? (
                  <TrendingUp size={16} className="trend-up" />
                ) : (
                  <TrendingDown size={16} className="trend-down" />
                )}
                <span className={`trend-value ${stats.revenueChange >= 0 ? 'positive' : 'negative'}`}>
                  {Math.abs(stats.revenueChange).toFixed(1)}%
                </span>
              </div>
            </div>
            <div className="stat-content">
              <h3>Revenue</h3>
              <p className="stat-value">₹{stats.latest.revenue.toLocaleString()}</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-header">
              <Truck className="stat-icon orange" />
              <div className="stat-trend">
                <Eye size={16} className="trend-neutral" />
                <span className="trend-value neutral">Active</span>
              </div>
            </div>
            <div className="stat-content">
              <h3>Vehicles</h3>
              <p className="stat-value">{stats.latest.vehicles.toLocaleString()}</p>
            </div>
          </div>
        </div>
      )}

      {/* Chart Section */}
      <div className="chart-section">
        <div className="charts-grid">
          {/* Bar Chart */}
          <div className="chart-card">
            <div className="chart-header">
              <h2>Weight Trends - {periodOptions.find(p => p.value === selectedPeriod)?.label}</h2>
              <div className="chart-legend">
                <div className="legend-item">
                  <div className="legend-color primary"></div>
                  <span>Total Weight (MT)</span>
                </div>
              </div>
            </div>
            
            <div className="chart-container">
              {loading ? (
                <div className="chart-loading">
                  <div className="spinner"></div>
                  <p>Loading chart data...</p>
                </div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={reportData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                    <XAxis 
                      dataKey="period" 
                      stroke="var(--text-secondary)"
                      fontSize={12}
                    />
                    <YAxis 
                      stroke="var(--text-secondary)"
                      fontSize={12}
                    />
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: 'var(--bg-secondary)',
                        border: '1px solid var(--border-color)',
                        borderRadius: '8px',
                        color: 'var(--text-primary)'
                      }}
                      formatter={(value: any) => [`${value.toLocaleString()} MT`, 'Total Weight']}
                    />
                    <Bar 
                      dataKey="totalWeight" 
                      fill="url(#barGradient)"
                      radius={[4, 4, 0, 0]}
                    />
                    <defs>
                      <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#3b82f6" />
                        <stop offset="100%" stopColor="#2563eb" />
                      </linearGradient>
                    </defs>
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

          {/* Pie Chart */}
          <div className="chart-card">
            <div className="chart-header">
              <h2>Current Period Distribution</h2>
              <div className="chart-legend">
                <div className="legend-item">
                  <PieChart className="legend-icon" size={16} />
                  <span>Breakdown</span>
                </div>
              </div>
            </div>
            
            <div className="chart-container">
              {loading ? (
                <div className="chart-loading">
                  <div className="spinner"></div>
                  <p>Loading pie chart...</p>
                </div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <RechartsPieChart margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={(entry: any) => `${entry.name}: ${((entry.value / pieData.reduce((sum, item) => sum + item.value, 0)) * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: 'var(--bg-secondary)',
                        border: '1px solid var(--border-color)',
                        borderRadius: '8px',
                        color: 'var(--text-primary)'
                      }}
                      formatter={(value: any, name: string) => [
                        `${value.toLocaleString()}${name.includes('Revenue') ? ' (₹000s)' : name.includes('Weight') ? ' MT' : ''}`, 
                        name
                      ]}
                    />
                  </RechartsPieChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

          {/* Area Chart for Revenue Trends */}
          <div className="chart-card full-width">
            <div className="chart-header">
              <h2>Revenue & Transaction Trends</h2>
              <div className="chart-legend">
                <div className="legend-item">
                  <div className="legend-color revenue"></div>
                  <span>Revenue (₹)</span>
                </div>
                <div className="legend-item">
                  <div className="legend-color transactions"></div>
                  <span>Transactions</span>
                </div>
              </div>
            </div>
            
            <div className="chart-container">
              {loading ? (
                <div className="chart-loading">
                  <div className="spinner"></div>
                  <p>Loading area chart...</p>
                </div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={reportData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                    <XAxis 
                      dataKey="period" 
                      stroke="var(--text-secondary)"
                      fontSize={12}
                    />
                    <YAxis 
                      yAxisId="left"
                      stroke="var(--text-secondary)"
                      fontSize={12}
                    />
                    <YAxis 
                      yAxisId="right"
                      orientation="right"
                      stroke="var(--text-secondary)"
                      fontSize={12}
                    />
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: 'var(--bg-secondary)',
                        border: '1px solid var(--border-color)',
                        borderRadius: '8px',
                        color: 'var(--text-primary)'
                      }}
                      formatter={(value: any, name: string) => [
                        name === 'revenue' ? `₹${value.toLocaleString()}` : value.toLocaleString(),
                        name === 'revenue' ? 'Revenue' : 'Transactions'
                      ]}
                    />
                    <Area
                      yAxisId="left"
                      type="monotone"
                      dataKey="revenue"
                      stackId="1"
                      stroke="#8b5cf6"
                      fill="url(#revenueGradient)"
                    />
                    <Area
                      yAxisId="right"
                      type="monotone"
                      dataKey="transactions"
                      stackId="2"
                      stroke="#10b981"
                      fill="url(#transactionGradient)"
                    />
                    <defs>
                      <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.8} />
                        <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.1} />
                      </linearGradient>
                      <linearGradient id="transactionGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#10b981" stopOpacity={0.8} />
                        <stop offset="100%" stopColor="#10b981" stopOpacity={0.1} />
                      </linearGradient>
                    </defs>
                  </AreaChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Data Table */}
      <div className="data-table-section">
        <div className="table-card">
          <div className="table-header">
            <h2>Detailed {selectedPeriod.charAt(0).toUpperCase() + selectedPeriod.slice(1)} Data</h2>
          </div>
          
          <div className="table-container">
            {loading ? (
              <div className="table-loading">
                <div className="spinner"></div>
                <p>Loading data...</p>
              </div>
            ) : (
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Period</th>
                    <th>Total Weight (MT)</th>
                    <th>Transactions</th>
                    <th>Revenue (₹)</th>
                    <th>Vehicles</th>
                    <th>Avg per Transaction</th>
                  </tr>
                </thead>
                <tbody>
                  {reportData.map((row, index) => (
                    <tr key={index}>
                      <td className="period-cell">{row.period}</td>
                      <td className="weight-cell">{row.totalWeight.toLocaleString(undefined, { maximumFractionDigits: 1 })}</td>
                      <td className="transaction-cell">{row.transactions.toLocaleString()}</td>
                      <td className="revenue-cell">₹{row.revenue.toLocaleString()}</td>
                      <td className="vehicle-cell">{row.vehicles.toLocaleString()}</td>
                      <td className="avg-cell">{(row.totalWeight / row.transactions).toFixed(1)} MT</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
