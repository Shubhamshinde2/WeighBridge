import React, { useState, useEffect, Suspense } from 'react';
import { 
  Truck, 
  Users, 
  Settings, 
  Plus, 
  Search, 
  Filter, 
  MoreVertical,
  Eye,
  Edit,
  Trash2,
  Building,
  Phone,
  Calendar,
  Gauge,
  AlertTriangle,
  CheckCircle,
  Clock,
  TrendingUp
} from 'lucide-react';
import './VehicleManagement.css';

// Lazy load the heavy VehicleFormModal component
const VehicleFormModal = React.lazy(() => import('../components/vehicles/VehicleFormModal'));

// Small loading component for modal
const ModalLoader: React.FC = () => (
  <div style={{
    position: 'fixed',
    inset: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 50
  }}>
    <div style={{
      backgroundColor: 'var(--bg-secondary)',
      borderRadius: '12px',
      padding: '2rem',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '1rem'
    }}>
      <div style={{
        width: '32px',
        height: '32px',
        border: '3px solid #f3f4f6',
        borderTop: '3px solid #3b82f6',
        borderRadius: '50%',
        animation: 'spin 1s linear infinite'
      }}></div>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Loading form...</p>
    </div>
  </div>
);

interface Vehicle {
  id: string;
  vehicleNumber: string;
  vehicleType: string;
  capacity: number;
  make: string;
  model: string;
  year: number;
  driverName: string;
  driverPhone: string;
  driverLicense: string;
  companyName: string;
  companyContact: string;
  companyEmail: string;
  companyAddress: string;
  registrationDate: string;
  lastInspection: string;
  status: 'active' | 'inactive' | 'maintenance';
  vehiclePhotos?: string[];
  driverPhoto?: string;
}

const VehicleManagement: React.FC = () => {
  const [showVehicleForm, setShowVehicleForm] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [formData, setFormData] = useState<Partial<Vehicle>>({});
  const [isRefreshing, setIsRefreshing] = useState(false);
  
  // Sample data with more realistic entries
  const [vehicles, setVehicles] = useState<Vehicle[]>([
    {
      id: 'VEH001',
      vehicleNumber: 'MH12AB1234',
      vehicleType: 'Heavy Truck',
      capacity: 25000,
      make: 'Tata',
      model: 'LPT 2518',
      year: 2021,
      driverName: 'Rajesh Kumar',
      driverPhone: '9876543210',
      driverLicense: 'DL123456789',
      companyName: 'ABC Transport Ltd',
      companyContact: '9123456789',
      companyEmail: 'contact@abctransport.com',
      companyAddress: '123 Transport Nagar, Mumbai, Maharashtra',
      registrationDate: '2024-01-10',
      lastInspection: '2024-09-15',
      status: 'active'
    },
    {
      id: 'VEH002',
      vehicleNumber: 'GJ01CD5678',
      vehicleType: 'Trailer',
      capacity: 40000,
      make: 'Ashok Leyland',
      model: 'U-Truck 3118',
      year: 2020,
      driverName: 'Amit Patel',
      driverPhone: '8765432109',
      driverLicense: 'DL987654321',
      companyName: 'XYZ Industries',
      companyContact: '8123456789',
      companyEmail: 'fleet@xyzind.com',
      companyAddress: '456 Industrial Area, Ahmedabad, Gujarat',
      registrationDate: '2024-01-05',
      lastInspection: '2024-08-20',
      status: 'active'
    },
    {
      id: 'VEH003',
      vehicleNumber: 'KA09EF9012',
      vehicleType: 'Medium Truck',
      capacity: 15000,
      make: 'Mahindra',
      model: 'Blazo X 28',
      year: 2022,
      driverName: 'Suresh Singh',
      driverPhone: '7654321098',
      driverLicense: 'DL456789123',
      companyName: 'Quick Logistics',
      companyContact: '7123456789',
      companyEmail: 'ops@quicklog.com',
      companyAddress: '789 Logistics Hub, Bangalore, Karnataka',
      registrationDate: '2024-02-15',
      lastInspection: '2024-07-10',
      status: 'maintenance'
    },
    {
      id: 'VEH004',
      vehicleNumber: 'DL08GH3456',
      vehicleType: 'Light Truck',
      capacity: 8000,
      make: 'Eicher',
      model: 'Pro 1049',
      year: 2019,
      driverName: 'Vikas Sharma',
      driverPhone: '6543210987',
      driverLicense: 'DL789123456',
      companyName: 'Metro Freight',
      companyContact: '6123456789',
      companyEmail: 'dispatch@metrofreight.com',
      companyAddress: '321 Metro Plaza, New Delhi',
      registrationDate: '2023-11-20',
      lastInspection: '2024-06-05',
      status: 'inactive'
    },
    {
      id: 'VEH005',
      vehicleNumber: 'TN11IJ7890',
      vehicleType: 'Heavy Truck',
      capacity: 30000,
      make: 'Volvo',
      model: 'FH 540',
      year: 2023,
      driverName: 'Murugan K',
      driverPhone: '5432109876',
      driverLicense: 'DL321654987',
      companyName: 'South Express',
      companyContact: '5123456789',
      companyEmail: 'fleet@southexpress.in',
      companyAddress: '654 Highway Road, Chennai, Tamil Nadu',
      registrationDate: '2024-03-01',
      lastInspection: '2024-09-30',
      status: 'active'
    }
  ]);

  const handleVehicleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingVehicle) {
      // Update existing vehicle
      setVehicles(vehicles.map(v => 
        v.id === editingVehicle.id ? { ...editingVehicle, ...formData } : v
      ));
    } else {
      // Add new vehicle
      const newVehicle: Vehicle = {
        id: `VEH${String(vehicles.length + 1).padStart(3, '0')}`,
        vehicleNumber: formData.vehicleNumber || '',
        vehicleType: formData.vehicleType || '',
        capacity: formData.capacity || 0,
        make: formData.make || '',
        model: formData.model || '',
        year: formData.year || new Date().getFullYear(),
        driverName: formData.driverName || '',
        driverPhone: formData.driverPhone || '',
        driverLicense: formData.driverLicense || '',
        companyName: formData.companyName || '',
        companyContact: formData.companyContact || '',
        companyEmail: formData.companyEmail || '',
        companyAddress: formData.companyAddress || '',
        registrationDate: formData.registrationDate || new Date().toISOString().split('T')[0],
        lastInspection: formData.lastInspection || '',
        status: formData.status || 'active',
        vehiclePhotos: formData.vehiclePhotos || [],
        driverPhoto: formData.driverPhoto || ''
      };
      setVehicles([...vehicles, newVehicle]);
    }

    // Reset form
    setShowVehicleForm(false);
    setEditingVehicle(null);
    setFormData({});
  };

  const handleInputChange = (field: keyof Vehicle, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const filteredVehicles = vehicles.filter(vehicle => {
    const matchesSearch = vehicle.vehicleNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      vehicle.driverName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      vehicle.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      vehicle.vehicleType.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || vehicle.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsRefreshing(false);
  };

  const handleEditVehicle = (vehicle: Vehicle) => {
    setEditingVehicle(vehicle);
    setFormData({
      vehicleNumber: vehicle.vehicleNumber,
      vehicleType: vehicle.vehicleType,
      capacity: vehicle.capacity,
      make: vehicle.make,
      model: vehicle.model,
      year: vehicle.year,
      driverName: vehicle.driverName,
      driverPhone: vehicle.driverPhone,
      driverLicense: vehicle.driverLicense,
      companyName: vehicle.companyName,
      companyContact: vehicle.companyContact,
      companyEmail: vehicle.companyEmail,
      companyAddress: vehicle.companyAddress,
      registrationDate: vehicle.registrationDate,
      lastInspection: vehicle.lastInspection,
      status: vehicle.status,
      vehiclePhotos: vehicle.vehiclePhotos || [],
      driverPhoto: vehicle.driverPhoto || ''
    });
    setShowVehicleForm(true);
  };

  const handleDeleteVehicle = (vehicle: Vehicle) => {
    // Implement delete logic here
    console.log('Delete vehicle:', vehicle.id);
  };

  const handleViewVehicle = (vehicle: Vehicle) => {
    // Implement view logic here
    console.log('View vehicle:', vehicle.id);
  };

  const handleFormClose = () => {
    setShowVehicleForm(false);
    setEditingVehicle(null);
    setFormData({});
  };

  const handleAddVehicle = () => {
    console.log('Add Vehicle clicked'); // Debug log
    setEditingVehicle(null);
    setFormData({
      status: 'active',
      registrationDate: new Date().toISOString().split('T')[0],
      year: new Date().getFullYear()
    });
    setShowVehicleForm(true); // Open vehicle form directly
    console.log('Modal should be open now'); // Debug log
  };

  return (
    <div className="vehicle-management">
      <div className="page-header">
        <div className="header-content">
          <div className="header-text">
            <h1 className="page-title">Vehicle Management</h1>
            <p className="page-subtitle">Manage your fleet vehicles, drivers, and company information</p>
          </div>
          <div className="header-actions">
            <button 
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="action-btn secondary refresh-btn"
            >
              <div className={`refresh-icon ${isRefreshing ? 'spinning' : ''}`}>
                <Settings size={20} />
              </div>
              Refresh
            </button>
            <button 
              onClick={handleAddVehicle}
              className="action-btn primary"
            >
              <Plus size={20} />
              Add Vehicle
            </button>
          </div>
        </div>
      </div>

      {/* Enhanced Stats Grid */}
      <div className="stats-grid">
        <div className="stat-card blue">
          <div className="stat-header">
            <div className="stat-icon">
              <Truck size={24} />
            </div>
            <div className="stat-change positive">+12%</div>
          </div>
          <div className="stat-content">
            <div className="stat-value">{vehicles.length}</div>
            <div className="stat-title">Total Vehicles</div>
          </div>
        </div>

        <div className="stat-card green">
          <div className="stat-header">
            <div className="stat-icon">
              <CheckCircle size={24} />
            </div>
            <div className="stat-change positive">+5%</div>
          </div>
          <div className="stat-content">
            <div className="stat-value">{vehicles.filter(v => v.status === 'active').length}</div>
            <div className="stat-title">Active Vehicles</div>
          </div>
        </div>

        <div className="stat-card orange">
          <div className="stat-header">
            <div className="stat-icon">
              <Settings size={24} />
            </div>
            <div className="stat-change positive">+8%</div>
          </div>
          <div className="stat-content">
            <div className="stat-value">{vehicles.filter(v => v.status === 'maintenance').length}</div>
            <div className="stat-title">Under Maintenance</div>
          </div>
        </div>

        <div className="stat-card purple">
          <div className="stat-header">
            <div className="stat-icon">
              <Building size={24} />
            </div>
            <div className="stat-change negative">-2%</div>
          </div>
          <div className="stat-content">
            <div className="stat-value">{new Set(vehicles.map(v => v.companyName)).size}</div>
            <div className="stat-title">Partner Companies</div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="content-card">
        {/* Enhanced Header with Search and Filters */}
        <div className="card-header">
          <div className="header-row">
            <h2 className="card-title">Vehicle Registry</h2>
            <div className="header-controls">
              <div className="header-controls-top">
                {/* Status Filter */}
                <div className="filter-group">
                  <Filter size={16} />
                  <select 
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="filter-select"
                  >
                    <option value="all">All Status</option>
                    <option value="active">Active</option>
                    <option value="maintenance">Maintenance</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
                
                {/* Search */}
                <div className="search-box">
                  <Search size={16} />
                  <input
                    type="text"
                    placeholder="Search vehicles..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
              
              {/* Status Pills */}
              <div className="header-controls-bottom">
                <div className="status-pills">
                  <div className="pill-group">
                    <span className="status-pill active">
                      <CheckCircle size={14} />
                      Active ({vehicles.filter(v => v.status === 'active').length})
                    </span>
                    <span className="status-pill maintenance">
                      <Clock size={14} />
                      Maintenance ({vehicles.filter(v => v.status === 'maintenance').length})
                    </span>
                    <span className="status-pill inactive">
                      <AlertTriangle size={14} />
                      Inactive ({vehicles.filter(v => v.status === 'inactive').length})
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Vehicle Grid */}
        <div className="vehicle-grid">
          {filteredVehicles.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">
                <Truck size={64} />
              </div>
              <h3 className="empty-title">No vehicles found</h3>
              <p className="empty-description">
                {searchTerm || statusFilter !== 'all' 
                  ? 'Try adjusting your search criteria or filters.' 
                  : 'Get started by adding your first vehicle to the registry.'
                }
              </p>
              {!searchTerm && statusFilter === 'all' && (
                <button
                  onClick={handleAddVehicle}
                  className="action-btn primary"
                >
                  <Plus size={20} />
                  Add Your First Vehicle
                </button>
              )}
            </div>
          ) : (
            filteredVehicles.map((vehicle) => (
              <div key={vehicle.id} className="vehicle-card">
                <div className="vehicle-header">
                  <div className="vehicle-info">
                    <div className="vehicle-icon">
                      <Truck size={24} />
                    </div>
                    <div className="vehicle-details">
                      <h3 className="vehicle-number">{vehicle.vehicleNumber}</h3>
                      <span className={`vehicle-status ${vehicle.status}`}>
                        {vehicle.status === 'active' && <CheckCircle size={12} />}
                        {vehicle.status === 'maintenance' && <Clock size={12} />}
                        {vehicle.status === 'inactive' && <AlertTriangle size={12} />}
                        {vehicle.status.charAt(0).toUpperCase() + vehicle.status.slice(1)}
                      </span>
                    </div>
                  </div>
                  <div className="vehicle-actions">
                    <button
                      onClick={() => handleViewVehicle(vehicle)}
                      className="action-icon-btn"
                      title="View Details"
                    >
                      <Eye size={16} />
                    </button>
                    <button
                      onClick={() => handleEditVehicle(vehicle)}
                      className="action-icon-btn"
                      title="Edit Vehicle"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      onClick={() => handleDeleteVehicle(vehicle)}
                      className="action-icon-btn danger"
                      title="Delete Vehicle"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                <div className="vehicle-body">
                  <div className="vehicle-specs">
                    <div className="spec-item">
                      <Gauge size={14} />
                      <span className="spec-label">Type:</span>
                      <span className="spec-value">{vehicle.vehicleType}</span>
                    </div>
                    <div className="spec-item">
                      <TrendingUp size={14} />
                      <span className="spec-label">Capacity:</span>
                      <span className="spec-value">{vehicle.capacity.toLocaleString()} kg</span>
                    </div>
                    <div className="spec-item">
                      <Calendar size={14} />
                      <span className="spec-label">Year:</span>
                      <span className="spec-value">{vehicle.year}</span>
                    </div>
                  </div>

                  <div className="vehicle-meta">
                    <div className="meta-item">
                      <Users size={14} />
                      <div className="meta-content">
                        <span className="meta-label">Driver</span>
                        <span className="meta-value">{vehicle.driverName}</span>
                      </div>
                    </div>
                    <div className="meta-item">
                      <Building size={14} />
                      <div className="meta-content">
                        <span className="meta-label">Company</span>
                        <span className="meta-value">{vehicle.companyName}</span>
                      </div>
                    </div>
                    <div className="meta-item">
                      <Phone size={14} />
                      <div className="meta-content">
                        <span className="meta-label">Contact</span>
                        <span className="meta-value">{vehicle.driverPhone}</span>
                      </div>
                    </div>
                  </div>

                  <div className="vehicle-footer">
                    <div className="inspection-info">
                      <Calendar size={12} />
                      <span>Last Inspection: {new Date(vehicle.lastInspection).toLocaleDateString()}</span>
                    </div>
                    <div className="vehicle-id">#{vehicle.id}</div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {showVehicleForm && (
        <Suspense fallback={<ModalLoader />}>
          <VehicleFormModal
            isOpen={showVehicleForm}
            onClose={handleFormClose}
            onSubmit={handleVehicleSubmit}
            editingVehicle={editingVehicle}
            formData={formData}
            onInputChange={handleInputChange}
          />
        </Suspense>
      )}
    </div>
  );
};

export default VehicleManagement;
