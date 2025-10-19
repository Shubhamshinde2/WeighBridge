import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { X, Save, Truck, User, Building2, Camera, Upload, Trash2 } from 'lucide-react';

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

interface VehicleFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
  editingVehicle: Vehicle | null;
  formData: Partial<Vehicle>;
  onInputChange: (field: keyof Vehicle, value: any) => void;
}

const VehicleFormModal: React.FC<VehicleFormModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  editingVehicle,
  formData,
  onInputChange
}) => {
  console.log('VehicleFormModal render - isOpen:', isOpen); // Debug log
  
  const [vehiclePhotos, setVehiclePhotos] = useState<string[]>(editingVehicle?.vehiclePhotos || []);
  const [driverPhoto, setDriverPhoto] = useState<string>(editingVehicle?.driverPhoto || '');
  
  if (!isOpen) return null;

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>, type: 'vehicle' | 'driver') => {
    const files = event.target.files;
    if (!files) return;

    Array.from(files).forEach(file => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        if (type === 'vehicle') {
          setVehiclePhotos(prev => [...prev, result]);
          onInputChange('vehiclePhotos', [...vehiclePhotos, result]);
        } else {
          setDriverPhoto(result);
          onInputChange('driverPhoto', result);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const removeVehiclePhoto = (index: number) => {
    const updatedPhotos = vehiclePhotos.filter((_, i) => i !== index);
    setVehiclePhotos(updatedPhotos);
    onInputChange('vehiclePhotos', updatedPhotos);
  };

  const removeDriverPhoto = () => {
    setDriverPhoto('');
    onInputChange('driverPhoto', '');
  };

  const modalContent = (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.6)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1rem',
      zIndex: 9999
    }}>
      <div style={{
        backgroundColor: 'var(--bg-secondary)',
        borderRadius: '20px',
        boxShadow: 'var(--shadow-md)',
        maxWidth: '1400px',
        width: '100%',
        maxHeight: '95vh',
        overflow: 'hidden',
        border: '1px solid var(--border-color)',
        position: 'relative',
        zIndex: 10000
      }}>
        {/* Modal Header */}
        <div style={{
          padding: '2rem',
          borderBottom: '1px solid var(--border-color)',
          background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <h3 style={{
                fontSize: '1.75rem',
                fontWeight: 'bold',
                color: 'white',
                marginBottom: '0.5rem',
                margin: 0
              }}>
                {editingVehicle ? 'Edit Vehicle' : 'Register New Vehicle'}
              </h3>
              <p style={{
                color: 'rgba(255, 255, 255, 0.9)',
                fontSize: '1rem',
                margin: 0
              }}>
                {editingVehicle ? 'Update vehicle information below' : 'Enter vehicle details to register a new vehicle in your fleet'}
              </p>
            </div>
            <button
              onClick={onClose}
              style={{
                padding: '0.75rem',
                color: 'rgba(255, 255, 255, 0.8)',
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                border: 'none',
                borderRadius: '12px',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.color = 'white';
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.color = 'rgba(255, 255, 255, 0.8)';
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
              }}
            >
              <X style={{ width: '24px', height: '24px' }} />
            </button>
          </div>
        </div>

        {/* Modal Content */}
        <div style={{ 
          overflowY: 'auto', 
          maxHeight: 'calc(95vh - 120px)',
          backgroundColor: 'var(--bg-primary)'
        }}>
          <form onSubmit={onSubmit} style={{ padding: '2rem' }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
              gap: '2rem'
            }}>
              {/* Vehicle Information */}
              <div style={{ 
                background: 'var(--bg-secondary)',
                padding: '1.5rem',
                borderRadius: '16px',
                border: '1px solid var(--border-color)',
                boxShadow: 'var(--shadow-sm)'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  marginBottom: '1.5rem'
                }}>
                  <div style={{
                    padding: '0.75rem',
                    background: 'linear-gradient(135deg, #3b82f6, #2563eb)',
                    borderRadius: '12px',
                    color: 'white'
                  }}>
                    <Truck style={{ width: '24px', height: '24px' }} />
                  </div>
                  <h4 style={{
                    fontSize: '1.25rem',
                    fontWeight: 'bold',
                    color: 'var(--text-primary)',
                    margin: 0
                  }}>
                    Vehicle Information
                  </h4>
                </div>
                
                {/* Vehicle Photos Section */}
                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{
                    display: 'block',
                    fontSize: '0.875rem',
                    fontWeight: '500',
                    color: 'var(--text-primary)',
                    marginBottom: '0.5rem'
                  }}>
                    Vehicle Photos (Max 4)
                  </label>
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))',
                    gap: '0.75rem',
                    marginBottom: '0.75rem'
                  }}>
                    {vehiclePhotos.map((photo, index) => (
                      <div key={index} style={{
                        position: 'relative',
                        aspectRatio: '1',
                        borderRadius: '8px',
                        overflow: 'hidden',
                        border: '2px solid var(--border-color)'
                      }}>
                        <img 
                          src={photo} 
                          alt={`Vehicle ${index + 1}`}
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover'
                          }}
                        />
                        <button
                          type="button"
                          onClick={() => removeVehiclePhoto(index)}
                          style={{
                            position: 'absolute',
                            top: '4px',
                            right: '4px',
                            background: 'rgba(239, 68, 68, 0.9)',
                            color: 'white',
                            border: 'none',
                            borderRadius: '50%',
                            width: '24px',
                            height: '24px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}
                        >
                          <Trash2 style={{ width: '12px', height: '12px' }} />
                        </button>
                      </div>
                    ))}
                    {vehiclePhotos.length < 4 && (
                      <label style={{
                        aspectRatio: '1',
                        border: '2px dashed var(--border-color)',
                        borderRadius: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        backgroundColor: 'var(--bg-primary)'
                      }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.borderColor = 'var(--accent-primary)';
                        e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.05)';
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.borderColor = 'var(--border-color)';
                        e.currentTarget.style.backgroundColor = 'var(--bg-primary)';
                      }}>
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          onChange={(e) => handleFileUpload(e, 'vehicle')}
                          style={{ display: 'none' }}
                        />
                        <Camera style={{ 
                          width: '24px', 
                          height: '24px', 
                          color: 'var(--text-secondary)' 
                        }} />
                      </label>
                    )}
                  </div>
                </div>
                
                <div style={{ marginBottom: '1rem' }}>
                  <label style={{
                    display: 'block',
                    fontSize: '0.875rem',
                    fontWeight: '500',
                    color: 'var(--text-primary)',
                    marginBottom: '0.5rem'
                  }}>
                    Vehicle Number *
                  </label>
                  <input
                    type="text"
                    required
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      border: '1px solid var(--border-color)',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      backgroundColor: 'var(--bg-primary)',
                      color: 'var(--text-primary)',
                      transition: 'all 0.2s ease',
                      outline: 'none'
                    }}
                    placeholder="Enter vehicle number (e.g., MH12AB1234)"
                    value={formData.vehicleNumber || editingVehicle?.vehicleNumber || ''}
                    onChange={(e) => onInputChange('vehicleNumber', e.target.value)}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = 'var(--accent-primary)';
                      e.currentTarget.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor = 'var(--border-color)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  />
                </div>

                <div style={{ marginBottom: '1rem' }}>
                  <label style={{
                    display: 'block',
                    fontSize: '0.875rem',
                    fontWeight: '500',
                    color: 'var(--text-primary)',
                    marginBottom: '0.5rem'
                  }}>
                    Vehicle Type *
                  </label>
                  <select
                    required
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      border: '1px solid var(--border-color)',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      backgroundColor: 'var(--bg-primary)',
                      color: 'var(--text-primary)',
                      transition: 'all 0.2s ease',
                      outline: 'none'
                    }}
                    value={formData.vehicleType || editingVehicle?.vehicleType || ''}
                    onChange={(e) => onInputChange('vehicleType', e.target.value)}
                  >
                    <option value="">Select vehicle type</option>
                    <option value="Heavy Truck">Heavy Truck</option>
                    <option value="Medium Truck">Medium Truck</option>
                    <option value="Light Truck">Light Truck</option>
                    <option value="Trailer">Trailer</option>
                    <option value="Dumper">Dumper</option>
                    <option value="Tanker">Tanker</option>
                    <option value="Container">Container</option>
                    <option value="Pickup">Pickup</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div style={{ marginBottom: '1rem' }}>
                  <label style={{
                    display: 'block',
                    fontSize: '0.875rem',
                    fontWeight: '500',
                    color: 'var(--text-primary)',
                    marginBottom: '0.5rem'
                  }}>
                    Capacity (kg) *
                  </label>
                  <input
                    type="number"
                    required
                    min="100"
                    max="100000"
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      border: '1px solid var(--border-color)',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      backgroundColor: 'var(--bg-primary)',
                      color: 'var(--text-primary)',
                      transition: 'all 0.2s ease',
                      outline: 'none'
                    }}
                    placeholder="Enter vehicle capacity"
                    value={formData.capacity || editingVehicle?.capacity || ''}
                    onChange={(e) => onInputChange('capacity', Number(e.target.value))}
                  />
                </div>

                <div style={{ 
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '1rem',
                  marginBottom: '1rem'
                }}>
                  <div>
                    <label style={{
                      display: 'block',
                      fontSize: '0.875rem',
                      fontWeight: '500',
                      color: 'var(--text-primary)',
                      marginBottom: '0.5rem'
                    }}>
                      Make *
                    </label>
                    <input
                      type="text"
                      required
                      style={{
                        width: '100%',
                        padding: '0.75rem 1rem',
                        border: '1px solid var(--border-color)',
                        borderRadius: '8px',
                        fontSize: '1rem',
                        backgroundColor: 'var(--bg-primary)',
                        color: 'var(--text-primary)',
                        transition: 'all 0.2s ease',
                        outline: 'none'
                      }}
                      placeholder="e.g., Tata, Ashok Leyland"
                      value={formData.make || editingVehicle?.make || ''}
                      onChange={(e) => onInputChange('make', e.target.value)}
                    />
                  </div>
                  <div>
                    <label style={{
                      display: 'block',
                      fontSize: '0.875rem',
                      fontWeight: '500',
                      color: 'var(--text-primary)',
                      marginBottom: '0.5rem'
                    }}>
                      Model *
                    </label>
                    <input
                      type="text"
                      required
                      style={{
                        width: '100%',
                        padding: '0.75rem 1rem',
                        border: '1px solid var(--border-color)',
                        borderRadius: '8px',
                        fontSize: '1rem',
                        backgroundColor: 'var(--bg-primary)',
                        color: 'var(--text-primary)',
                        transition: 'all 0.2s ease',
                        outline: 'none'
                      }}
                      placeholder="e.g., LPT 1618"
                      value={formData.model || editingVehicle?.model || ''}
                      onChange={(e) => onInputChange('model', e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.875rem',
                    fontWeight: '500',
                    color: 'var(--text-primary)',
                    marginBottom: '0.5rem'
                  }}>
                    Manufacturing Year *
                  </label>
                  <input
                    type="number"
                    required
                    min="1990"
                    max="2030"
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      border: '1px solid var(--border-color)',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      backgroundColor: 'var(--bg-primary)',
                      color: 'var(--text-primary)',
                      transition: 'all 0.2s ease',
                      outline: 'none'
                    }}
                    placeholder="e.g., 2020"
                    value={formData.year || editingVehicle?.year || ''}
                    onChange={(e) => onInputChange('year', Number(e.target.value))}
                  />
                </div>
              </div>

              {/* Driver Information */}
              <div style={{ 
                background: 'var(--bg-secondary)',
                padding: '1.5rem',
                borderRadius: '16px',
                border: '1px solid var(--border-color)',
                boxShadow: 'var(--shadow-sm)'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  marginBottom: '1.5rem'
                }}>
                  <div style={{
                    padding: '0.75rem',
                    background: 'linear-gradient(135deg, #10b981, #059669)',
                    borderRadius: '12px',
                    color: 'white'
                  }}>
                    <User style={{ width: '24px', height: '24px' }} />
                  </div>
                  <h4 style={{
                    fontSize: '1.25rem',
                    fontWeight: 'bold',
                    color: 'var(--text-primary)',
                    margin: 0
                  }}>
                    Driver Information
                  </h4>
                </div>

                {/* Driver Photo Section */}
                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{
                    display: 'block',
                    fontSize: '0.875rem',
                    fontWeight: '500',
                    color: 'var(--text-primary)',
                    marginBottom: '0.5rem'
                  }}>
                    Driver Photo
                  </label>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem'
                  }}>
                    {driverPhoto ? (
                      <div style={{
                        position: 'relative',
                        width: '100px',
                        height: '100px',
                        borderRadius: '50%',
                        overflow: 'hidden',
                        border: '3px solid var(--accent-primary)'
                      }}>
                        <img 
                          src={driverPhoto} 
                          alt="Driver"
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover'
                          }}
                        />
                        <button
                          type="button"
                          onClick={removeDriverPhoto}
                          style={{
                            position: 'absolute',
                            top: '4px',
                            right: '4px',
                            background: 'rgba(239, 68, 68, 0.9)',
                            color: 'white',
                            border: 'none',
                            borderRadius: '50%',
                            width: '24px',
                            height: '24px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}
                        >
                          <Trash2 style={{ width: '12px', height: '12px' }} />
                        </button>
                      </div>
                    ) : (
                      <label style={{
                        width: '100px',
                        height: '100px',
                        borderRadius: '50%',
                        border: '2px dashed var(--border-color)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        backgroundColor: 'var(--bg-primary)'
                      }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.borderColor = 'var(--accent-primary)';
                        e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.05)';
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.borderColor = 'var(--border-color)';
                        e.currentTarget.style.backgroundColor = 'var(--bg-primary)';
                      }}>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleFileUpload(e, 'driver')}
                          style={{ display: 'none' }}
                        />
                        <Upload style={{ 
                          width: '24px', 
                          height: '24px', 
                          color: 'var(--text-secondary)' 
                        }} />
                      </label>
                    )}
                  </div>
                </div>

                <div style={{ marginBottom: '1rem' }}>
                  <label style={{
                    display: 'block',
                    fontSize: '0.875rem',
                    fontWeight: '500',
                    color: 'var(--text-primary)',
                    marginBottom: '0.5rem'
                  }}>
                    Driver Name *
                  </label>
                  <input
                    type="text"
                    required
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      border: '1px solid var(--border-color)',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      backgroundColor: 'var(--bg-primary)',
                      color: 'var(--text-primary)',
                      transition: 'all 0.2s ease',
                      outline: 'none'
                    }}
                    placeholder="Enter driver's full name"
                    value={formData.driverName || editingVehicle?.driverName || ''}
                    onChange={(e) => onInputChange('driverName', e.target.value)}
                  />
                </div>

                <div style={{ marginBottom: '1rem' }}>
                  <label style={{
                    display: 'block',
                    fontSize: '0.875rem',
                    fontWeight: '500',
                    color: 'var(--text-primary)',
                    marginBottom: '0.5rem'
                  }}>
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    pattern="[0-9]{10}"
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      border: '1px solid var(--border-color)',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      backgroundColor: 'var(--bg-primary)',
                      color: 'var(--text-primary)',
                      transition: 'all 0.2s ease',
                      outline: 'none'
                    }}
                    placeholder="Enter 10-digit phone number"
                    value={formData.driverPhone || editingVehicle?.driverPhone || ''}
                    onChange={(e) => onInputChange('driverPhone', e.target.value)}
                  />
                </div>

                <div style={{ marginBottom: '1rem' }}>
                  <label style={{
                    display: 'block',
                    fontSize: '0.875rem',
                    fontWeight: '500',
                    color: 'var(--text-primary)',
                    marginBottom: '0.5rem'
                  }}>
                    License Number *
                  </label>
                  <input
                    type="text"
                    required
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      border: '1px solid var(--border-color)',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      backgroundColor: 'var(--bg-primary)',
                      color: 'var(--text-primary)',
                      transition: 'all 0.2s ease',
                      outline: 'none'
                    }}
                    placeholder="Enter driving license number"
                    value={formData.driverLicense || editingVehicle?.driverLicense || ''}
                    onChange={(e) => onInputChange('driverLicense', e.target.value)}
                  />
                </div>

                <div style={{ 
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '1rem',
                  marginBottom: '1rem'
                }}>
                  <div>
                    <label style={{
                      display: 'block',
                      fontSize: '0.875rem',
                      fontWeight: '500',
                      color: 'var(--text-primary)',
                      marginBottom: '0.5rem'
                    }}>
                      Registration Date
                    </label>
                    <input
                      type="date"
                      style={{
                        width: '100%',
                        padding: '0.75rem 1rem',
                        border: '1px solid var(--border-color)',
                        borderRadius: '8px',
                        fontSize: '1rem',
                        backgroundColor: 'var(--bg-primary)',
                        color: 'var(--text-primary)',
                        transition: 'all 0.2s ease',
                        outline: 'none'
                      }}
                      value={formData.registrationDate || editingVehicle?.registrationDate || ''}
                      onChange={(e) => onInputChange('registrationDate', e.target.value)}
                    />
                  </div>
                  <div>
                    <label style={{
                      display: 'block',
                      fontSize: '0.875rem',
                      fontWeight: '500',
                      color: 'var(--text-primary)',
                      marginBottom: '0.5rem'
                    }}>
                      Last Inspection
                    </label>
                    <input
                      type="date"
                      style={{
                        width: '100%',
                        padding: '0.75rem 1rem',
                        border: '1px solid var(--border-color)',
                        borderRadius: '8px',
                        fontSize: '1rem',
                        backgroundColor: 'var(--bg-primary)',
                        color: 'var(--text-primary)',
                        transition: 'all 0.2s ease',
                        outline: 'none'
                      }}
                      value={formData.lastInspection || editingVehicle?.lastInspection || ''}
                      onChange={(e) => onInputChange('lastInspection', e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.875rem',
                    fontWeight: '500',
                    color: 'var(--text-primary)',
                    marginBottom: '0.5rem'
                  }}>
                    Vehicle Status
                  </label>
                  <select
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      border: '1px solid var(--border-color)',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      backgroundColor: 'var(--bg-primary)',
                      color: 'var(--text-primary)',
                      transition: 'all 0.2s ease',
                      outline: 'none'
                    }}
                    value={formData.status || editingVehicle?.status || 'active'}
                    onChange={(e) => onInputChange('status', e.target.value as 'active' | 'inactive' | 'maintenance')}
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="maintenance">Under Maintenance</option>
                  </select>
                </div>
              </div>

              {/* Company Information */}
              <div style={{ 
                background: 'var(--bg-secondary)',
                padding: '1.5rem',
                borderRadius: '16px',
                border: '1px solid var(--border-color)',
                boxShadow: 'var(--shadow-sm)'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  marginBottom: '1.5rem'
                }}>
                  <div style={{
                    padding: '0.75rem',
                    background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
                    borderRadius: '12px',
                    color: 'white'
                  }}>
                    <Building2 style={{ width: '24px', height: '24px' }} />
                  </div>
                  <h4 style={{
                    fontSize: '1.25rem',
                    fontWeight: 'bold',
                    color: 'var(--text-primary)',
                    margin: 0
                  }}>
                    Company Information
                  </h4>
                </div>

                <div style={{ marginBottom: '1rem' }}>
                  <label style={{
                    display: 'block',
                    fontSize: '0.875rem',
                    fontWeight: '500',
                    color: 'var(--text-primary)',
                    marginBottom: '0.5rem'
                  }}>
                    Company Name *
                  </label>
                  <input
                    type="text"
                    required
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      border: '1px solid var(--border-color)',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      backgroundColor: 'var(--bg-primary)',
                      color: 'var(--text-primary)',
                      transition: 'all 0.2s ease',
                      outline: 'none'
                    }}
                    placeholder="Enter company/organization name"
                    value={formData.companyName || editingVehicle?.companyName || ''}
                    onChange={(e) => onInputChange('companyName', e.target.value)}
                  />
                </div>

                <div style={{ marginBottom: '1rem' }}>
                  <label style={{
                    display: 'block',
                    fontSize: '0.875rem',
                    fontWeight: '500',
                    color: 'var(--text-primary)',
                    marginBottom: '0.5rem'
                  }}>
                    Contact Number *
                  </label>
                  <input
                    type="tel"
                    required
                    pattern="[0-9]{10}"
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      border: '1px solid var(--border-color)',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      backgroundColor: 'var(--bg-primary)',
                      color: 'var(--text-primary)',
                      transition: 'all 0.2s ease',
                      outline: 'none'
                    }}
                    placeholder="Company contact number"
                    value={formData.companyContact || editingVehicle?.companyContact || ''}
                    onChange={(e) => onInputChange('companyContact', e.target.value)}
                  />
                </div>

                <div style={{ marginBottom: '1rem' }}>
                  <label style={{
                    display: 'block',
                    fontSize: '0.875rem',
                    fontWeight: '500',
                    color: 'var(--text-primary)',
                    marginBottom: '0.5rem'
                  }}>
                    Email Address
                  </label>
                  <input
                    type="email"
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      border: '1px solid var(--border-color)',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      backgroundColor: 'var(--bg-primary)',
                      color: 'var(--text-primary)',
                      transition: 'all 0.2s ease',
                      outline: 'none'
                    }}
                    placeholder="company@example.com"
                    value={formData.companyEmail || editingVehicle?.companyEmail || ''}
                    onChange={(e) => onInputChange('companyEmail', e.target.value)}
                  />
                </div>

                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.875rem',
                    fontWeight: '500',
                    color: 'var(--text-primary)',
                    marginBottom: '0.5rem'
                  }}>
                    Company Address *
                  </label>
                  <textarea
                    required
                    rows={4}
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      border: '1px solid var(--border-color)',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      backgroundColor: 'var(--bg-primary)',
                      color: 'var(--text-primary)',
                      transition: 'all 0.2s ease',
                      outline: 'none',
                      resize: 'vertical',
                      fontFamily: 'inherit'
                    }}
                    placeholder="Enter complete company address"
                    value={formData.companyAddress || editingVehicle?.companyAddress || ''}
                    onChange={(e) => onInputChange('companyAddress', e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Form Footer */}
            <div style={{
              display: 'flex',
              justifyContent: 'flex-end',
              gap: '1rem',
              marginTop: '2rem',
              paddingTop: '2rem',
              borderTop: '1px solid var(--border-color)'
            }}>
              <button
                type="button"
                onClick={onClose}
                style={{
                  padding: '0.75rem 2rem',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-secondary)',
                  backgroundColor: 'var(--bg-secondary)',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  fontWeight: '500',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--bg-primary)';
                  e.currentTarget.style.borderColor = 'var(--accent-primary)';
                  e.currentTarget.style.color = 'var(--text-primary)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--bg-secondary)';
                  e.currentTarget.style.borderColor = 'var(--border-color)';
                  e.currentTarget.style.color = 'var(--text-secondary)';
                }}
              >
                Cancel
              </button>
              <button
                type="submit"
                style={{
                  padding: '0.75rem 2rem',
                  background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-1px)';
                  e.currentTarget.style.boxShadow = '0 6px 16px rgba(59, 130, 246, 0.4)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(59, 130, 246, 0.3)';
                }}
              >
                <Save style={{ width: '20px', height: '20px' }} />
                {editingVehicle ? 'Update Vehicle' : 'Register Vehicle'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );

  // Use createPortal to render the modal at the root level
  return createPortal(modalContent, document.body);
};

export default VehicleFormModal;
