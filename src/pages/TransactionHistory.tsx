import React, { useState } from 'react';
import { 
  FileText, 
  Search, 
  Filter, 
  Calendar, 
  Download, 
  Eye, 
  RefreshCw,
  ChevronDown,
  ArrowUpDown
} from 'lucide-react';
import './TransactionHistory.css';

interface Transaction {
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

const TransactionHistory: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const transactions: Transaction[] = [
    {
      id: 'TXN001',
      vehicleNumber: 'MH12AB1234',
      driverName: 'Raj Kumar',
      company: 'ABC Transport Ltd',
      material: 'Coal',
      grossWeight: 15000,
      tareWeight: 5000,
      netWeight: 10000,
      timestamp: '2024-10-19 10:30:00',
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
      timestamp: '2024-10-19 11:15:00',
      status: 'completed'
    },
    {
      id: 'TXN003',
      vehicleNumber: 'KA09EF9012',
      driverName: 'Suresh Singh',
      company: 'DEF Logistics',
      material: 'Gravel',
      grossWeight: 18000,
      tareWeight: 6000,
      netWeight: 12000,
      timestamp: '2024-10-19 09:45:00',
      status: 'completed'
    }
  ];

  const filteredTransactions = transactions.filter(transaction => {
    const matchesSearch = 
      transaction.vehicleNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transaction.driverName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transaction.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transaction.material.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || transaction.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="weighing-operations">
      <div className="page-header">
        <h1 className="page-title">Transaction History</h1>
        <p className="page-subtitle">View and manage all weighing transaction records</p>
      </div>

      <div className="content-card">
        <div className="card-header">
          <h2 className="card-title">
            <FileText size={24} />
            All Transactions
          </h2>
        </div>
        
        <div className="search-controls">
          <div className="search-left">
            <div className="search-box">
              <Search className="search-icon" size={16} />
              <input
                type="text"
                className="form-control"
                placeholder="Search transactions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                aria-label="Search transactions"
              />
            </div>
          </div>

          <div className="search-right">
            <select
              className="form-control"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter by status"
            >
              <option value="all">All Status</option>
              <option value="completed">Completed</option>
              <option value="entry">Entry</option>
              <option value="exit">Exit</option>
            </select>

            <input
              type="text"
              className="form-control date-input"
              placeholder="dd-mm-yyyy"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              aria-label="Filter by date (dd-mm-yyyy)"
            />

            <button
              className="btn btn-secondary"
              onClick={() => {
                /* placeholder refresh */
              }}
              aria-label="Refresh"
            >
              <RefreshCw size={16} />
              <span style={{ marginLeft: 8 }}>Refresh</span>
            </button>

            <button className="btn btn-primary" aria-label="Export">
              <Download size={16} />
              <span style={{ marginLeft: 8 }}>Export</span>
            </button>
          </div>
        </div>

        <div className="transactions-table">
          <div className="table-header">
            <div>
              Transaction ID
              <ArrowUpDown size={14} style={{ marginLeft: '4px', opacity: 0.6 }} />
            </div>
            <div>
              Vehicle Number
              <ArrowUpDown size={14} style={{ marginLeft: '4px', opacity: 0.6 }} />
            </div>
            <div>
              Driver Name
              <ArrowUpDown size={14} style={{ marginLeft: '4px', opacity: 0.6 }} />
            </div>
            <div>
              Company
              <ArrowUpDown size={14} style={{ marginLeft: '4px', opacity: 0.6 }} />
            </div>
            <div>
              Material
              <ArrowUpDown size={14} style={{ marginLeft: '4px', opacity: 0.6 }} />
            </div>
            <div>
              Net Weight
              <ArrowUpDown size={14} style={{ marginLeft: '4px', opacity: 0.6 }} />
            </div>
            <div>
              Date & Time
              <ArrowUpDown size={14} style={{ marginLeft: '4px', opacity: 0.6 }} />
            </div>
            <div>
              Status
              <ArrowUpDown size={14} style={{ marginLeft: '4px', opacity: 0.6 }} />
            </div>
            <div>Actions</div>
          </div>
          
          {filteredTransactions.length === 0 ? (
            <div style={{ 
              padding: '2rem', 
              textAlign: 'center', 
              color: 'var(--text-secondary)' 
            }}>
              No transactions found matching your criteria.
            </div>
          ) : (
            filteredTransactions.map((transaction) => (
              <div key={transaction.id} className="table-row">
                <div className="transaction-id">{transaction.id}</div>
                <div>{transaction.vehicleNumber}</div>
                <div>{transaction.driverName}</div>
                <div>{transaction.company}</div>
                <div>{transaction.material}</div>
                <div className="weight">{(transaction.netWeight / 1000).toFixed(1)} MT</div>
                <div>{new Date(transaction.timestamp).toLocaleString()}</div>
                <div className={`status ${transaction.status}`}>
                  {transaction.status}
                </div>
                <div>
                  <button 
                    className="control-btn" 
                    style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}
                    title="View Details"
                  >
                    <Eye size={12} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {filteredTransactions.length > 0 && (
          <div style={{ 
            marginTop: '1rem', 
            padding: '1rem 0', 
            borderTop: '1px solid var(--border-color)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '0.875rem',
            color: 'var(--text-secondary)'
          }}>
            <span>Showing {filteredTransactions.length} of {transactions.length} transactions</span>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button className="control-btn" disabled>Previous</button>
              <button className="control-btn">1</button>
              <button className="control-btn" disabled>Next</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TransactionHistory;
