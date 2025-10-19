import React from 'react';

interface Vehicle {
  status: 'active' | 'inactive' | 'maintenance';
}

interface VehicleStatusPillsProps {
  vehicles: Vehicle[];
  className?: string;
}

const VehicleStatusPills: React.FC<VehicleStatusPillsProps> = ({ vehicles, className = "" }) => {
  const activeCount = vehicles.filter(v => v.status === 'active').length;
  const maintenanceCount = vehicles.filter(v => v.status === 'maintenance').length;
  const inactiveCount = vehicles.filter(v => v.status === 'inactive').length;

  return (
    <div className={`flex flex-col space-y-4 sm:space-y-0 sm:flex-row sm:gap-6 ${className}`}>
      <div className="hidden sm:flex gap-4">
        <div className="group bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300 py-3 px-6 rounded-2xl text-sm font-bold flex items-center shadow-lg border border-green-200/50 dark:border-green-700/30 hover:scale-105 transition-all duration-300">
          <div className="w-3 h-3 bg-green-500 rounded-full mr-3 animate-pulse"></div>
          <span className="text-green-600 dark:text-green-400">Active:</span>
          <span className="ml-2 text-lg font-bold">{activeCount}</span>
        </div>
        <div className="group bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 py-3 px-6 rounded-2xl text-sm font-bold flex items-center shadow-lg border border-amber-200/50 dark:border-amber-700/30 hover:scale-105 transition-all duration-300">
          <div className="w-3 h-3 bg-amber-500 rounded-full mr-3 animate-pulse"></div>
          <span className="text-amber-600 dark:text-amber-400">Maintenance:</span>
          <span className="ml-2 text-lg font-bold">{maintenanceCount}</span>
        </div>
        <div className="group bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300 py-3 px-6 rounded-2xl text-sm font-bold flex items-center shadow-lg border border-red-200/50 dark:border-red-700/30 hover:scale-105 transition-all duration-300">
          <div className="w-3 h-3 bg-red-500 rounded-full mr-3 animate-pulse"></div>
          <span className="text-red-600 dark:text-red-400">Inactive:</span>
          <span className="ml-2 text-lg font-bold">{inactiveCount}</span>
        </div>
      </div>
      
      {/* Mobile Status Grid */}
      <div className="grid grid-cols-3 gap-3 sm:hidden">
        <div className="bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300 py-3 px-4 rounded-2xl text-xs font-bold text-center shadow-lg border border-green-200/50">
          Active<br/><span className="text-lg">{activeCount}</span>
        </div>
        <div className="bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 py-3 px-4 rounded-2xl text-xs font-bold text-center shadow-lg border border-amber-200/50">
          Maintenance<br/><span className="text-lg">{maintenanceCount}</span>
        </div>
        <div className="bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300 py-3 px-4 rounded-2xl text-xs font-bold text-center shadow-lg border border-red-200/50">
          Inactive<br/><span className="text-lg">{inactiveCount}</span>
        </div>
      </div>
    </div>
  );
};

export default VehicleStatusPills;
