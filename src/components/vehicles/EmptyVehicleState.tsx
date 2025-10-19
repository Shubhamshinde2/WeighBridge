import React from 'react';
import { Truck, Plus } from 'lucide-react';
import AddVehicleButton from './AddVehicleButton';

interface EmptyVehicleStateProps {
  searchTerm: string;
  onAddVehicle: () => void;
}

const EmptyVehicleState: React.FC<EmptyVehicleStateProps> = ({ searchTerm, onAddVehicle }) => {
  return (
    <div className="text-center py-20 lg:py-32 relative">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-10 w-20 h-20 bg-blue-200/30 dark:bg-blue-800/20 rounded-full animate-float"></div>
        <div className="absolute top-20 right-20 w-16 h-16 bg-purple-200/30 dark:bg-purple-800/20 rounded-full animate-float" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-20 left-20 w-12 h-12 bg-emerald-200/30 dark:bg-emerald-800/20 rounded-full animate-float" style={{animationDelay: '2s'}}></div>
      </div>
      
      {/* Main Icon Container */}
      <div className="relative mx-auto mb-8">
        <div className="w-32 h-32 lg:w-40 lg:h-40 bg-gradient-to-br from-blue-100 via-blue-200 to-purple-200 dark:from-blue-900/30 dark:via-blue-800/30 dark:to-purple-900/30 rounded-full flex items-center justify-center shadow-2xl mx-auto border border-blue-200/50 dark:border-blue-700/30 relative overflow-hidden">
          {/* Rotating border effect */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 animate-spin" style={{animationDuration: '3s'}}></div>
          <div className="absolute inset-1 bg-gradient-to-br from-blue-100 via-blue-200 to-purple-200 dark:from-blue-900/30 dark:via-blue-800/30 dark:to-purple-900/30 rounded-full"></div>
          
          {/* Icon with floating animation */}
          <div className="relative z-10 animate-float">
            <Truck className="h-16 w-16 lg:h-20 lg:w-20 text-blue-600 dark:text-blue-400" />
          </div>
        </div>
        
        {/* Glow effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-2xl animate-pulse"></div>
      </div>
      
      {/* Enhanced Text Content */}
      <div className="relative z-10 space-y-6">
        <h3 className="text-3xl lg:text-4xl font-black text-gray-900 dark:text-white mb-4 bg-gradient-to-r from-gray-900 via-blue-700 to-purple-700 dark:from-white dark:via-blue-300 dark:to-purple-300 bg-clip-text text-transparent">
          {searchTerm ? 'No vehicles found' : 'No vehicles registered'}
        </h3>
        
        <p className="text-gray-600 dark:text-gray-300 mb-10 max-w-lg mx-auto text-lg leading-relaxed">
          {searchTerm 
            ? (
              <>
                <span className="font-semibold">"{searchTerm}"</span> didn't match any vehicles. 
                <br />Try adjusting your search terms or clear the search to see all vehicles.
              </>
            ) 
            : (
              <>
                Start building your fleet by registering your first vehicle. 
                <br />Begin managing your transportation operations efficiently with our comprehensive system.
              </>
            )
          }
        </p>
        
        {/* Search suggestions for search state */}
        {searchTerm && (
          <div className="bg-amber-50/80 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700/30 rounded-2xl p-4 max-w-md mx-auto mb-8">
            <h4 className="text-sm font-semibold text-amber-800 dark:text-amber-300 mb-2">Search Tips:</h4>
            <ul className="text-xs text-amber-700 dark:text-amber-400 space-y-1">
              <li>• Try searching by vehicle number (e.g., MH12AB1234)</li>
              <li>• Search by driver name or company name</li>
              <li>• Use vehicle type (Truck, Trailer, etc.)</li>
            </ul>
          </div>
        )}
        
        {/* Action Button */}
        {!searchTerm && (
          <div className="relative">
            <AddVehicleButton 
              onClick={onAddVehicle}
              text="Register First Vehicle"
              className="inline-block"
            />
            
            {/* Additional Call-to-Action */}
            <div className="mt-6 text-sm text-gray-500 dark:text-gray-400">
              <p>Or explore our features:</p>
              <div className="flex justify-center space-x-4 mt-3">
                <button className="text-blue-600 dark:text-blue-400 hover:underline">Import from CSV</button>
                <span className="text-gray-300">•</span>
                <button className="text-purple-600 dark:text-purple-400 hover:underline">View Demo Data</button>
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-64 h-1 bg-gradient-to-r from-transparent via-blue-500/30 to-transparent"></div>
    </div>
  );
};

export default EmptyVehicleState;
