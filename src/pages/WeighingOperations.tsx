import React, { useState } from 'react';
import { 
  Scale, 
  Truck, 
  FileText, 
  Save, 
  X, 
  Plus, 
  Search, 
  RefreshCw, 
  Weight,
  TrendingUp,
  Activity,
  Clock
} from 'lucide-react';
import './WeighingOperations.css';

interface WeighingTransaction {
  id: string;
  vehicleNumber: string;
  driverName: string;
  company: string;
  material: string;
  grossWeight: number;
  tareWeight: number;
  netWeight: number;
  timestamp: string;
  status: 'entry' | 'exit' | 'completed';
}

const WeighingOperations: React.FC = () => {
  const [showWeighingForm, setShowWeighingForm] = useState(false);
  const [showVehicleEntryForm, setShowVehicleEntryForm] = useState(false);
  const [showReportForm, setShowReportForm] = useState(false);
  const [showLiveScaleForm, setShowLiveScaleForm] = useState(false);
  const [currentTransaction, setCurrentTransaction] = useState<Partial<WeighingTransaction>>({});
  const [vehicleEntry, setVehicleEntry] = useState({ vehicleNumber: '', driverName: '', company: '', purpose: '' });
  const [reportConfig, setReportConfig] = useState({ type: 'daily', dateFrom: '', dateTo: '', format: 'pdf' });
  const [liveScale, setLiveScale] = useState({ connected: false, currentWeight: 0, unit: 'kg' });
  
  const stats = [
    {
      title: 'Today\'s Transactions',
      value: '24',
      change: '+8%',
      icon: Scale,
      color: 'blue'
    },
    {
      title: 'Active Vehicles',
      value: '8',
      change: '+3%',
      icon: Truck,
      color: 'green'
    },
    {
      title: 'Total Weight (MT)',
      value: '156.8',
      change: '+12%',
      icon: Weight,
      color: 'purple'
    },
    {
      title: 'Avg Processing Time',
      value: '4.2m',
      change: '-5%',
      icon: Clock,
      color: 'orange'
    }
  ];
  
  const [transactions] = useState<WeighingTransaction[]>([
    {
      id: 'TXN001',
      vehicleNumber: 'MH12AB1234',
      driverName: 'Raj Kumar',
      company: 'ABC Transport Ltd',
      material: 'Coal',
      grossWeight: 15000,
      tareWeight: 5000,
      netWeight: 10000,
      timestamp: '2024-01-15 10:30:00',
      status: 'completed'
    },
    {
      id: 'TXN002',
      vehicleNumber: 'GJ01CD5678',
      driverName: 'Amit Patel',
      company: 'XYZ Industries',
      material: 'Sand',
      grossWeight: 12000,
      tareWeight: 4500,
      netWeight: 7500,
      timestamp: '2024-01-15 11:15:00',
      status: 'entry'
    }
  ]);

  const handleWeighingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Weighing transaction submitted:', currentTransaction);
    setShowWeighingForm(false);
    setCurrentTransaction({});
  };

  const handleVehicleEntrySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Vehicle entry submitted:', vehicleEntry);
    setShowVehicleEntryForm(false);
    setVehicleEntry({ vehicleNumber: '', driverName: '', company: '', purpose: '' });
  };

  const handleReportGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Report generation requested:', reportConfig);
    setShowReportForm(false);
    // Here you would typically trigger report generation
  };

  const handleLiveScaleConnect = () => {
    setLiveScale(prev => ({ ...prev, connected: !prev.connected }));
    if (!liveScale.connected) {
      // Simulate live weight updates
      const interval = setInterval(() => {
        setLiveScale(prev => ({ ...prev, currentWeight: Math.floor(Math.random() * 50000) }));
      }, 1000);
      return () => clearInterval(interval);
    }
  };

  const WeighingForm = () => (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h3 className="modal-title">New Weighing Transaction</h3>
          <button onClick={() => setShowWeighingForm(false)} className="modal-close">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleWeighingSubmit}>
          <div className="modal-body">
            <div className="form-grid">
              <div className="form-section">
                <h4 className="form-section-title">
                  <Truck size={20} />
                  Vehicle Information
                </h4>
                
                <div className="form-group">
                  <label className="form-label">Vehicle Number *</label>
                  <input
                    type="text"
                    required
                    className="form-input"
                    placeholder="Enter vehicle number"
                    value={currentTransaction.vehicleNumber || ''}
                    onChange={(e) => setCurrentTransaction({...currentTransaction, vehicleNumber: e.target.value})}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Driver Name *</label>
                  <input
                    type="text"
                    required
                    className="form-input"
                    placeholder="Enter driver name"
                    value={currentTransaction.driverName || ''}
                    onChange={(e) => setCurrentTransaction({...currentTransaction, driverName: e.target.value})}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Company/Customer *</label>
                  <input
                    type="text"
                    required
                    className="form-input"
                    placeholder="Enter company name"
                    value={currentTransaction.company || ''}
                    onChange={(e) => setCurrentTransaction({...currentTransaction, company: e.target.value})}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Material Type *</label>
                  <select
                    required
                    className="form-input"
                    value={currentTransaction.material || ''}
                    onChange={(e) => setCurrentTransaction({...currentTransaction, material: e.target.value})}
                  >
                    <option value="">Select material</option>
                    <option value="Coal">Coal</option>
                    <option value="Sand">Sand</option>
                    <option value="Gravel">Gravel</option>
                    <option value="Iron Ore">Iron Ore</option>
                    <option value="Limestone">Limestone</option>
                    <option value="Cement">Cement</option>
                    <option value="Steel">Steel</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="form-section">
                <h4 className="form-section-title">
                  <Weight size={20} />
                  Weight Information
                </h4>

                <div className="form-group">
                  <label className="form-label">Gross Weight (kg) *</label>
                  <div className="weight-input-group">
                    <input
                      type="number"
                      required
                      className="form-input"
                      placeholder="Enter gross weight"
                      value={currentTransaction.grossWeight || ''}
                      onChange={(e) => setCurrentTransaction({...currentTransaction, grossWeight: Number(e.target.value)})}
                    />
                    <button type="button" className="capture-btn">
                      <Scale size={16} />
                      Capture
                    </button>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Tare Weight (kg) *</label>
                  <div className="weight-input-group">
                    <input
                      type="number"
                      required
                      className="form-input"
                      placeholder="Enter tare weight"
                      value={currentTransaction.tareWeight || ''}
                      onChange={(e) => setCurrentTransaction({...currentTransaction, tareWeight: Number(e.target.value)})}
                    />
                    <button type="button" className="capture-btn">
                      <Scale size={16} />
                      Capture
                    </button>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Net Weight (kg)</label>
                  <input
                    type="number"
                    readOnly
                    className="form-input"
                    value={(currentTransaction.grossWeight || 0) - (currentTransaction.tareWeight || 0)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Transaction Type</label>
                  <select
                    className="form-input"
                    value={currentTransaction.status || 'entry'}
                    onChange={(e) => setCurrentTransaction({...currentTransaction, status: e.target.value as 'entry' | 'exit' | 'completed'})}
                  >
                    <option value="entry">Entry</option>
                    <option value="exit">Exit</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" onClick={() => setShowWeighingForm(false)} className="modal-btn cancel">
              Cancel
            </button>
            <button type="submit" className="modal-btn submit">
              <Save size={16} />
              Save Transaction
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  const VehicleEntryForm = () => (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h3 className="modal-title">Vehicle Entry Registration</h3>
          <button onClick={() => setShowVehicleEntryForm(false)} className="modal-close">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleVehicleEntrySubmit}>
          <div className="modal-body">
            <div className="form-grid">
              <div className="form-section">
                <h4 className="form-section-title">
                  <Truck size={20} />
                  Vehicle Details
                </h4>
                
                <div className="form-group">
                  <label className="form-label">Vehicle Number *</label>
                  <input
                    type="text"
                    required
                    className="form-input"
                    placeholder="Enter vehicle number"
                    value={vehicleEntry.vehicleNumber}
                    onChange={(e) => setVehicleEntry({...vehicleEntry, vehicleNumber: e.target.value})}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Driver Name *</label>
                  <input
                    type="text"
                    required
                    className="form-input"
                    placeholder="Enter driver name"
                    value={vehicleEntry.driverName}
                    onChange={(e) => setVehicleEntry({...vehicleEntry, driverName: e.target.value})}
                  />
                </div>
              </div>

              <div className="form-section">
                <h4 className="form-section-title">
                  <FileText size={20} />
                  Entry Information
                </h4>

                <div className="form-group">
                  <label className="form-label">Company *</label>
                  <input
                    type="text"
                    required
                    className="form-input"
                    placeholder="Enter company name"
                    value={vehicleEntry.company}
                    onChange={(e) => setVehicleEntry({...vehicleEntry, company: e.target.value})}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Purpose of Visit *</label>
                  <select
                    required
                    className="form-input"
                    value={vehicleEntry.purpose}
                    onChange={(e) => setVehicleEntry({...vehicleEntry, purpose: e.target.value})}
                  >
                    <option value="">Select purpose</option>
                    <option value="Material Delivery">Material Delivery</option>
                    <option value="Material Pickup">Material Pickup</option>
                    <option value="Weight Check">Weight Check</option>
                    <option value="Maintenance">Maintenance</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Entry Time</label>
                  <input
                    type="datetime-local"
                    className="form-input"
                    defaultValue={new Date().toISOString().slice(0, 16)}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" onClick={() => setShowVehicleEntryForm(false)} className="modal-btn cancel">
              Cancel
            </button>
            <button type="submit" className="modal-btn submit">
              <Save size={16} />
              Register Entry
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  const ReportForm = () => (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h3 className="modal-title">Generate Report</h3>
          <button onClick={() => setShowReportForm(false)} className="modal-close">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleReportGenerate}>
          <div className="modal-body">
            <div className="form-grid">
              <div className="form-section">
                <h4 className="form-section-title">
                  <FileText size={20} />
                  Report Configuration
                </h4>
                
                <div className="form-group">
                  <label className="form-label">Report Type *</label>
                  <select
                    required
                    className="form-input"
                    value={reportConfig.type}
                    onChange={(e) => setReportConfig({...reportConfig, type: e.target.value})}
                  >
                    <option value="daily">Daily Summary</option>
                    <option value="weekly">Weekly Summary</option>
                    <option value="monthly">Monthly Summary</option>
                    <option value="custom">Custom Range</option>
                    <option value="vehicle">Vehicle-wise Report</option>
                    <option value="material">Material-wise Report</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Date From *</label>
                  <input
                    type="date"
                    required
                    className="form-input"
                    value={reportConfig.dateFrom}
                    onChange={(e) => setReportConfig({...reportConfig, dateFrom: e.target.value})}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Date To *</label>
                  <input
                    type="date"
                    required
                    className="form-input"
                    value={reportConfig.dateTo}
                    onChange={(e) => setReportConfig({...reportConfig, dateTo: e.target.value})}
                  />
                </div>
              </div>

              <div className="form-section">
                <h4 className="form-section-title">
                  <TrendingUp size={20} />
                  Export Options
                </h4>

                <div className="form-group">
                  <label className="form-label">Export Format *</label>
                  <select
                    required
                    className="form-input"
                    value={reportConfig.format}
                    onChange={(e) => setReportConfig({...reportConfig, format: e.target.value})}
                  >
                    <option value="pdf">PDF Document</option>
                    <option value="excel">Excel Spreadsheet</option>
                    <option value="csv">CSV File</option>
                    <option value="print">Print Preview</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Include Charts</label>
                  <select className="form-input">
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Email Report</label>
                  <input
                    type="email"
                    className="form-input"
                    placeholder="Enter email address (optional)"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" onClick={() => setShowReportForm(false)} className="modal-btn cancel">
              Cancel
            </button>
            <button type="submit" className="modal-btn submit">
              <FileText size={16} />
              Generate Report
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  const LiveScaleForm = () => (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h3 className="modal-title">Live Scale Monitor</h3>
          <button onClick={() => setShowLiveScaleForm(false)} className="modal-close">
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          <div className="form-grid">
            <div className="form-section">
              <h4 className="form-section-title">
                <Scale size={20} />
                Scale Connection
              </h4>
              
              <div className="form-group">
                <label className="form-label">Connection Status</label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div 
                    style={{ 
                      width: '12px', 
                      height: '12px', 
                      borderRadius: '50%', 
                      backgroundColor: liveScale.connected ? '#10b981' : '#ef4444' 
                    }}
                  ></div>
                  <span className="form-input" style={{ border: 'none', background: 'none', padding: 0 }}>
                    {liveScale.connected ? 'Connected' : 'Disconnected'}
                  </span>
                </div>
              </div>

              <div className="form-group">
                <button 
                  type="button" 
                  onClick={handleLiveScaleConnect}
                  className={`modal-btn ${liveScale.connected ? 'cancel' : 'submit'}`}
                >
                  <Activity size={16} />
                  {liveScale.connected ? 'Disconnect' : 'Connect'} Scale
                </button>
              </div>
            </div>

            <div className="form-section">
              <h4 className="form-section-title">
                <Weight size={20} />
                Current Reading
              </h4>

              <div className="form-group">
                <label className="form-label">Weight Display</label>
                <div style={{ 
                  fontSize: '2rem', 
                  fontWeight: 'bold', 
                  textAlign: 'center', 
                  padding: '2rem', 
                  border: '2px solid var(--border-color)', 
                  borderRadius: '8px',
                  backgroundColor: liveScale.connected ? '#f0f9ff' : '#f9fafb',
                  color: liveScale.connected ? '#1e40af' : '#6b7280'
                }}>
                  {liveScale.connected ? `${liveScale.currentWeight.toLocaleString()} ${liveScale.unit}` : '--- kg'}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Unit</label>
                <select 
                  className="form-input"
                  value={liveScale.unit}
                  onChange={(e) => setLiveScale({...liveScale, unit: e.target.value})}
                >
                  <option value="kg">Kilograms (kg)</option>
                  <option value="tons">Metric Tons (MT)</option>
                  <option value="lbs">Pounds (lbs)</option>
                </select>
              </div>

              {liveScale.connected && (
                <div className="form-group">
                  <button type="button" className="modal-btn submit" style={{ width: '100%' }}>
                    <Save size={16} />
                    Capture Weight
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button type="button" onClick={() => setShowLiveScaleForm(false)} className="modal-btn cancel">
            Close
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="weighing-operations">
      <div className="page-header">
        <h1 className="page-title">Weighing Operations</h1>
        <p className="page-subtitle">Manage vehicle weighing transactions and operations</p>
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

      <div className="weighing-content">
        <div className="content-card">
          <div className="card-header">
            <h2 className="card-title">Recent Transactions</h2>
          </div>
          
          <div className="search-controls">
            <div className="search-box">
              <Search className="search-icon" size={16} />
              <input type="text" placeholder="Search transactions..." />
            </div>
            <div className="control-buttons">
              <button className="control-btn">
                <RefreshCw size={16} />
                Refresh
              </button>
            </div>
          </div>

          <div className="transactions-table">
            <div className="table-header">
              <div>Transaction ID</div>
              <div>Vehicle Number</div>
              <div>Material</div>
              <div>Net Weight</div>
              <div>Time</div>
              <div>Status</div>
            </div>
            {transactions.map((transaction) => (
              <div key={transaction.id} className="table-row">
                <div className="transaction-id">{transaction.id}</div>
                <div>{transaction.vehicleNumber}</div>
                <div>{transaction.material}</div>
                <div className="weight">{(transaction.netWeight / 1000).toFixed(1)} MT</div>
                <div>{new Date(transaction.timestamp).toLocaleTimeString()}</div>
                <div className={`status ${transaction.status}`}>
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
            <button onClick={() => setShowWeighingForm(true)} className="action-btn primary">
              <Plus size={20} />
              New Weighing
            </button>
            <button onClick={() => setShowVehicleEntryForm(true)} className="action-btn secondary">
              <Truck size={20} />
              Vehicle Entry
            </button>
            <button onClick={() => setShowReportForm(true)} className="action-btn secondary">
              <FileText size={20} />
              Generate Report
            </button>
            <button onClick={() => setShowLiveScaleForm(true)} className="action-btn secondary">
              <Activity size={20} />
              Live Scale
            </button>
          </div>
        </div>
      </div>

      {showWeighingForm && <WeighingForm />}
      {showVehicleEntryForm && <VehicleEntryForm />}
      {showReportForm && <ReportForm />}
      {showLiveScaleForm && <LiveScaleForm />}
    </div>
  );
};

export default WeighingOperations;
