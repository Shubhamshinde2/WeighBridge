import React from 'react';
import { Building2, Truck } from 'lucide-react';

interface Vehicle {
  status: 'active' | 'inactive' | 'maintenance';
  companyName: string;
}

interface VehicleStatsProps {
  vehicles: Vehicle[];
}

const VehicleStats: React.FC<VehicleStatsProps> = ({ vehicles }) => {
  const activeCount = vehicles.filter(v => v.status === 'active').length;
  const maintenanceCount = vehicles.filter(v => v.status === 'maintenance').length;
  const inactiveCount = vehicles.filter(v => v.status === 'inactive').length;
  const companiesCount = new Set(vehicles.map(v => v.companyName)).size;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-8 mb-8 lg:mb-12">
      {/* Total Vehicles */}
      <div className="group relative bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700 text-white p-6 lg:p-8 rounded-3xl shadow-2xl hover:shadow-blue-500/25 transition-all duration-500 hover:scale-105 border border-blue-400/20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        <div className="absolute top-4 right-4 opacity-20">
          <svg className="h-16 w-16" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
          </svg>
        </div>
        <div className="relative z-10 flex items-center justify-between">
          <div className="space-y-2">
            <p className="text-blue-100 text-xs sm:text-sm font-bold uppercase tracking-wider">Total Vehicles</p>
            <p className="text-3xl sm:text-4xl lg:text-5xl font-black">{vehicles.length}</p>
            <p className="text-blue-200 text-sm flex items-center">
              <span className="w-2 h-2 bg-blue-300 rounded-full mr-2 animate-pulse"></span>
              All registered
            </p>
            {/* Progress bar for visual appeal */}
            <div className="w-full bg-blue-400/30 rounded-full h-2 mt-3">
              <div className="bg-blue-200 h-2 rounded-full" style={{width: '100%'}}></div>
            </div>
          </div>
          <div className="bg-blue-400/30 p-4 lg:p-6 rounded-2xl backdrop-blur-sm border border-blue-300/30 group-hover:scale-110 transition-transform duration-500">
            <Truck className="h-10 w-10 lg:h-12 lg:w-12 text-blue-100" />
          </div>
        </div>
      </div>

      {/* Active Vehicles */}
      <div className="group relative bg-gradient-to-br from-emerald-500 via-green-600 to-teal-700 text-white p-6 lg:p-8 rounded-3xl shadow-2xl hover:shadow-emerald-500/25 transition-all duration-500 hover:scale-105 border border-emerald-400/20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        <div className="absolute top-4 right-4 opacity-20">
          <svg className="h-16 w-16" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
        </div>
        <div className="relative z-10 flex items-center justify-between">
          <div className="space-y-2">
            <p className="text-emerald-100 text-xs sm:text-sm font-bold uppercase tracking-wider">Active Vehicles</p>
            <p className="text-3xl sm:text-4xl lg:text-5xl font-black">{activeCount}</p>
            <p className="text-emerald-200 text-sm flex items-center">
              <span className="w-2 h-2 bg-emerald-300 rounded-full mr-2 animate-pulse"></span>
              Ready to operate
            </p>
            {/* Dynamic progress bar */}
            <div className="w-full bg-emerald-400/30 rounded-full h-2 mt-3">
              <div className="bg-emerald-200 h-2 rounded-full transition-all duration-1000" 
                   style={{width: `${vehicles.length > 0 ? (activeCount / vehicles.length) * 100 : 0}%`}}></div>
            </div>
          </div>
          <div className="bg-emerald-400/30 p-4 lg:p-6 rounded-2xl backdrop-blur-sm border border-emerald-300/30 group-hover:scale-110 transition-transform duration-500">
            <Truck className="h-10 w-10 lg:h-12 lg:w-12 text-emerald-100" />
          </div>
        </div>
      </div>

      {/* Under Maintenance */}
      <div className="group relative bg-gradient-to-br from-amber-500 via-orange-500 to-red-500 text-white p-6 lg:p-8 rounded-3xl shadow-2xl hover:shadow-orange-500/25 transition-all duration-500 hover:scale-105 border border-orange-400/20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        <div className="absolute top-4 right-4 opacity-20">
          <svg className="h-16 w-16" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
        </div>
        <div className="relative z-10 flex items-center justify-between">
          <div className="space-y-2">
            <p className="text-orange-100 text-xs sm:text-sm font-bold uppercase tracking-wider">Under Maintenance</p>
            <p className="text-3xl sm:text-4xl lg:text-5xl font-black">{maintenanceCount}</p>
            <p className="text-orange-200 text-sm flex items-center">
              <span className="w-2 h-2 bg-orange-300 rounded-full mr-2 animate-pulse"></span>
              Being serviced
            </p>
            {/* Maintenance progress bar */}
            <div className="w-full bg-orange-400/30 rounded-full h-2 mt-3">
              <div className="bg-orange-200 h-2 rounded-full transition-all duration-1000" 
                   style={{width: `${vehicles.length > 0 ? (maintenanceCount / vehicles.length) * 100 : 0}%`}}></div>
            </div>
          </div>
          <div className="bg-orange-400/30 p-4 lg:p-6 rounded-2xl backdrop-blur-sm border border-orange-300/30 group-hover:scale-110 transition-transform duration-500">
            <Truck className="h-10 w-10 lg:h-12 lg:w-12 text-orange-100" />
          </div>
        </div>
      </div>

      {/* Companies */}
      <div className="group relative bg-gradient-to-br from-purple-500 via-indigo-600 to-blue-600 text-white p-6 lg:p-8 rounded-3xl shadow-2xl hover:shadow-purple-500/25 transition-all duration-500 hover:scale-105 border border-purple-400/20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        <div className="absolute top-4 right-4 opacity-20">
          <svg className="h-16 w-16" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm2 3a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
          </svg>
        </div>
        <div className="relative z-10 flex items-center justify-between">
          <div className="space-y-2">
            <p className="text-purple-100 text-xs sm:text-sm font-bold uppercase tracking-wider">Registered Companies</p>
            <p className="text-3xl sm:text-4xl lg:text-5xl font-black">{companiesCount}</p>
            <p className="text-purple-200 text-sm flex items-center">
              <span className="w-2 h-2 bg-purple-300 rounded-full mr-2 animate-pulse"></span>
              Trusted partners
            </p>
            {/* Growth indicator */}
            <div className="flex items-center space-x-2 mt-3">
              <div className="text-xs font-medium text-purple-200">Growth:</div>
              <div className="flex items-center text-xs text-purple-200">
                <svg className="h-3 w-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3.293 9.707a1 1 0 010-1.414l6-6a1 1 0 011.414 0l6 6a1 1 0 01-1.414 1.414L11 5.414V17a1 1 0 11-2 0V5.414L4.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
                </svg>
                +12% this month
              </div>
            </div>
          </div>
          <div className="bg-purple-400/30 p-4 lg:p-6 rounded-2xl backdrop-blur-sm border border-purple-300/30 group-hover:scale-110 transition-transform duration-500">
            <Building2 className="h-10 w-10 lg:h-12 lg:w-12 text-purple-100" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default VehicleStats;
