import React from 'react';
import { Search } from 'lucide-react';

interface VehicleSearchProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

const VehicleSearch: React.FC<VehicleSearchProps> = ({ 
  searchTerm, 
  onSearchChange, 
  placeholder = "Search vehicles, drivers, companies...",
  className = ""
}) => {
  return (
    <div className={`relative group w-full sm:w-auto sm:max-w-sm lg:max-w-md ${className}`}>
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
      <div className="relative">
        <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-blue-500 transition-colors duration-300" />
        <input
          type="text"
          placeholder={placeholder}
          className="w-full pl-14 pr-6 py-4 bg-white/90 dark:bg-gray-700/90 border border-gray-300/50 dark:border-gray-600/50 rounded-2xl focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 text-gray-900 dark:text-white backdrop-blur-sm transition-all duration-300 text-sm placeholder-gray-500 dark:placeholder-gray-400 shadow-lg focus:shadow-xl font-medium"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
    </div>
  );
};

export default VehicleSearch;
