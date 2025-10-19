import React from 'react';
import { Truck, Edit, Trash2, Calendar, Phone, User, Building2, Eye } from 'lucide-react';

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
}

interface VehicleCardProps {
  vehicle: Vehicle;
  onEdit: (vehicle: Vehicle) => void;
  onDelete: (vehicle: Vehicle) => void;
  onView: (vehicle: Vehicle) => void;
}

const getStatusColor = (status: string) => {
  switch (status) {
    case 'active': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
    case 'maintenance': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
    case 'inactive': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
    default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
  }
};

const VehicleCard: React.FC<VehicleCardProps> = ({ vehicle, onEdit, onDelete, onView }) => {
  return (
    <div className="group relative bg-white/90 dark:bg-gray-800/90 border border-gray-200/50 dark:border-gray-700/50 rounded-3xl p-6 hover:shadow-2xl hover:scale-[1.02] transition-all duration-500 backdrop-blur-xl overflow-hidden">
      {/* Enhanced Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/60 via-white/30 to-purple-50/60 dark:from-blue-900/20 dark:via-gray-800/30 dark:to-purple-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      {/* Animated Border Glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm rounded-3xl"></div>
      
      {/* Enhanced Status Badge */}
      <div className="absolute top-4 right-4 z-20">
        <div className="relative">
          <span className={`px-3 py-1.5 rounded-full text-xs font-bold ${getStatusColor(vehicle.status)} shadow-lg border backdrop-blur-sm`}>
            {vehicle.status.charAt(0).toUpperCase() + vehicle.status.slice(1)}
          </span>
          {vehicle.status === 'active' && (
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          )}
        </div>
      </div>
      
      <div className="relative z-10">
        {/* Enhanced Header Section */}
        <div className="mb-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="relative p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg group-hover:shadow-blue-500/25 transition-shadow duration-300">
              <Truck className="h-6 w-6 text-white" />
              {/* Glow effect */}
              <div className="absolute inset-0 bg-blue-400 rounded-2xl blur-lg opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300 mb-1">
                {vehicle.vehicleNumber}
              </h3>
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  {vehicle.vehicleType}
                </span>
                <span className="text-gray-400">•</span>
                <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                  {vehicle.capacity.toLocaleString()} kg
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Info Cards Grid */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          {/* Vehicle Info Card */}
          <div className="bg-gradient-to-br from-blue-50/80 to-blue-100/80 dark:from-blue-900/30 dark:to-blue-800/30 rounded-2xl p-4 border border-blue-200/50 dark:border-blue-700/30 shadow-sm hover:shadow-md transition-shadow duration-300 group/card">
            <div className="flex items-center space-x-2 mb-3">
              <div className="p-1.5 bg-blue-500 rounded-lg shadow-sm group-hover/card:shadow-blue-500/25 transition-shadow duration-300">
                <Truck className="h-3 w-3 text-white" />
              </div>
              <p className="text-xs uppercase tracking-wide font-bold text-blue-700 dark:text-blue-300">Vehicle</p>
            </div>
            <p className="text-sm font-bold text-gray-900 dark:text-white mb-1">{vehicle.make}</p>
            <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">{vehicle.model}</p>
            <p className="text-xs text-gray-600 dark:text-gray-400 flex items-center">
              <Calendar className="h-3 w-3 mr-1" />
              <span className="font-medium">{vehicle.year}</span>
            </p>
          </div>
          
          {/* Driver Info Card */}
          <div className="bg-gradient-to-br from-emerald-50/80 to-emerald-100/80 dark:from-emerald-900/30 dark:to-emerald-800/30 rounded-2xl p-4 border border-emerald-200/50 dark:border-emerald-700/30 shadow-sm hover:shadow-md transition-shadow duration-300 group/card">
            <div className="flex items-center space-x-2 mb-3">
              <div className="p-1.5 bg-emerald-500 rounded-lg shadow-sm group-hover/card:shadow-emerald-500/25 transition-shadow duration-300">
                <User className="h-3 w-3 text-white" />
              </div>
              <p className="text-xs uppercase tracking-wide font-bold text-emerald-700 dark:text-emerald-300">Driver</p>
            </div>
            <p className="text-sm font-bold text-gray-900 dark:text-white mb-2 truncate" title={vehicle.driverName}>
              {vehicle.driverName}
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-400 flex items-center">
              <Phone className="h-3 w-3 mr-1" />
              <span className="font-medium">{vehicle.driverPhone}</span>
            </p>
          </div>
        </div>

        {/* Enhanced Company Info */}
        <div className="bg-gradient-to-r from-purple-50/80 to-indigo-50/80 dark:from-purple-900/30 dark:to-indigo-900/30 rounded-2xl p-4 border border-purple-200/50 dark:border-purple-700/30 shadow-sm hover:shadow-md transition-shadow duration-300 mb-6 group/company">
          <div className="flex items-center space-x-2 mb-3">
            <div className="p-1.5 bg-purple-500 rounded-lg shadow-sm group-hover/company:shadow-purple-500/25 transition-shadow duration-300">
              <Building2 className="h-3 w-3 text-white" />
            </div>
            <p className="text-xs uppercase tracking-wide font-bold text-purple-700 dark:text-purple-300">Company</p>
          </div>
          <p className="text-sm font-bold text-gray-900 dark:text-white mb-2 truncate" title={vehicle.companyName}>
            {vehicle.companyName}
          </p>
          <p className="text-xs text-gray-600 dark:text-gray-400 flex items-center">
            <Phone className="h-3 w-3 mr-1" />
            <span className="font-medium">{vehicle.companyContact}</span>
          </p>
        </div>

        {/* Enhanced Action Section */}
        <div className="flex justify-between items-center pt-4 border-t border-gray-200/50 dark:border-gray-600/30">
          <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">
            <div>Registered: {new Date(vehicle.registrationDate).toLocaleDateString()}</div>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => onEdit(vehicle)}
              className="group/btn flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
              title="Edit Vehicle"
            >
              <Edit className="h-4 w-4 group-hover/btn:rotate-12 transition-transform duration-200" />
              <span>Edit</span>
            </button>
            <button
              onClick={() => onView(vehicle)}
              className="group/btn flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
              title="View Details"
            >
              <Eye className="h-4 w-4 group-hover/btn:scale-110 transition-transform duration-200" />
              <span>View</span>
            </button>
            <button 
              onClick={() => onDelete(vehicle)}
              className="group/btn p-2.5 bg-red-100 hover:bg-red-200 dark:bg-red-900/30 dark:hover:bg-red-900/50 text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
              title="Delete Vehicle"
            >
              <Trash2 className="h-4 w-4 group-hover/btn:rotate-12 transition-transform duration-200" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VehicleCard;
