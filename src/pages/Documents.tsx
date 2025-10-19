import React, { useState } from 'react';
import { 
  FileText, 
  Upload, 
  Download, 
  Search, 
  Filter, 
  Eye, 
  Trash2,
  Plus,
  Calendar,
  File,
  Image,
  FileSpreadsheet,
  RefreshCw
} from 'lucide-react';
import './Documents.css';

interface Document {
  id: string;
  name: string;
  type: 'pdf' | 'image' | 'excel' | 'word';
  size: string;
  uploadDate: string;
  category: 'invoice' | 'permit' | 'insurance' | 'maintenance' | 'other';
  relatedVehicle?: string;
  relatedTransaction?: string;
}

const Documents: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');

  const documents: Document[] = [
    {
      id: 'DOC001',
      name: 'Vehicle_Insurance_MH12AB1234.pdf',
      type: 'pdf',
      size: '2.4 MB',
      uploadDate: '2024-10-19',
      category: 'insurance',
      relatedVehicle: 'MH12AB1234'
    },
    {
      id: 'DOC002',
      name: 'Weighing_Permit_2024.pdf',
      type: 'pdf',
      size: '1.8 MB',
      uploadDate: '2024-10-18',
      category: 'permit'
    },
    {
      id: 'DOC003',
      name: 'Vehicle_Photo_Front.jpg',
      type: 'image',
      size: '3.2 MB',
      uploadDate: '2024-10-17',
      category: 'other',
      relatedVehicle: 'GJ01CD5678'
    },
    {
      id: 'DOC004',
      name: 'Monthly_Report_September.xlsx',
      type: 'excel',
      size: '4.1 MB',
      uploadDate: '2024-10-16',
      category: 'other'
    }
  ];

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'pdf':
        return <FileText size={20} className="text-red-500" />;
      case 'image':
        return <Image size={20} className="text-blue-500" />;
      case 'excel':
        return <FileSpreadsheet size={20} className="text-green-500" />;
      default:
        return <File size={20} className="text-gray-500" />;
    }
  };

  const getCategoryBadge = (category: string) => {
    const categoryClasses: Record<string, string> = {
      invoice: 'category-badge category-invoice',
      permit: 'category-badge category-permit',
      insurance: 'category-badge category-insurance',
      maintenance: 'category-badge category-maintenance',
      other: 'category-badge category-other'
    };

    return (
      <span className={categoryClasses[category] || categoryClasses.other}>
        {category}
      </span>
    );
  };

  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || doc.category === categoryFilter;
    const matchesType = typeFilter === 'all' || doc.type === typeFilter;
    
    return matchesSearch && matchesCategory && matchesType;
  });

  return (
    <div className="weighing-operations documents-page">
      <div className="page-header documents-header">
        <h1 className="page-title">Document Management</h1>
        <p className="page-subtitle">Manage and organize all weighbridge-related documents</p>
      </div>

      <div className="content-card documents-content">
        <div className="card-header documents-card-header">
          <h2 className="card-title documents-card-title">
            <FileText size={24} />
            Document Library
          </h2>
          <button className="upload-btn">
            <Upload size={16} />
            Upload Document
          </button>
        </div>
        
        <div className="search-controls documents-search-controls">
          <div className="search-box documents-search-box">
            <Search className="search-icon" size={16} />
            <input 
              type="text" 
              placeholder="Search documents..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="control-buttons documents-filter-controls">
            <select 
              className="filter-select"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="all">All Categories</option>
              <option value="invoice">Invoice</option>
              <option value="permit">Permit</option>
              <option value="insurance">Insurance</option>
              <option value="maintenance">Maintenance</option>
              <option value="other">Other</option>
            </select>
            <select 
              className="filter-select"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
            >
              <option value="all">All Types</option>
              <option value="pdf">PDF</option>
              <option value="image">Image</option>
              <option value="excel">Excel</option>
              <option value="word">Word</option>
            </select>
            <button className="refresh-btn">
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>
        </div>

        <div className="documents-table-container">
          {filteredDocuments.length === 0 ? (
            <div className="documents-empty-state">
              <FileText size={48} />
              <h3>No documents found</h3>
              <p>No documents match your current search criteria.</p>
            </div>
          ) : (
            <table className="documents-table">
              <thead className="documents-table-header">
                <tr>
                  <th>Document Name</th>
                  <th>Type</th>
                  <th>Category</th>
                  <th>Size</th>
                  <th>Upload Date</th>
                  <th>Related Vehicle</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody className="documents-table-body">
                {filteredDocuments.map((document) => (
                  <tr key={document.id}>
                    <td>
                      <div className="document-name-cell">
                        <div className="file-icon-wrapper">
                          {getFileIcon(document.type)}
                        </div>
                        <span>{document.name}</span>
                      </div>
                    </td>
                    <td>
                      <span className="type-badge">
                        {document.type}
                      </span>
                    </td>
                    <td>{getCategoryBadge(document.category)}</td>
                    <td>
                      <span className="document-size">{document.size}</span>
                    </td>
                    <td>
                      <span className="document-date">
                        {new Date(document.uploadDate).toLocaleDateString()}
                      </span>
                    </td>
                    <td>
                      {document.relatedVehicle ? (
                        <a href="#" className="vehicle-link">
                          {document.relatedVehicle}
                        </a>
                      ) : (
                        <span>-</span>
                      )}
                    </td>
                    <td>
                      <div className="document-actions">
                        <button 
                          className="action-button" 
                          title="View Document"
                        >
                          <Eye size={14} />
                        </button>
                        <button 
                          className="action-button" 
                          title="Download"
                        >
                          <Download size={14} />
                        </button>
                        <button 
                          className="action-button delete" 
                          title="Delete"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {filteredDocuments.length > 0 && (
          <div className="documents-pagination">
            <div className="pagination-info">
              <span>
                Showing {filteredDocuments.length} of {documents.length} documents
              </span>
              {filteredDocuments.length > 0 && (
                <span>
                  Total size: {
                    filteredDocuments.reduce((total, doc) => {
                      const size = parseFloat(doc.size);
                      return total + size;
                    }, 0).toFixed(1)
                  } MB
                </span>
              )}
            </div>
            <div className="pagination-controls">
              <button className="pagination-btn" disabled>Previous</button>
              <button className="pagination-btn active">1</button>
              <button className="pagination-btn" disabled>Next</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Documents;
