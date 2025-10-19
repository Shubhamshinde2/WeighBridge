import React from 'react';
import { Plus } from 'lucide-react';

interface AddVehicleButtonProps {
  onClick: () => void;
  text?: string;
  className?: string;
}

const AddVehicleButton: React.FC<AddVehicleButtonProps> = ({ 
  onClick, 
  text = "Register New Vehicle",
  className = ""
}) => {
  return (
    <div className={`flex-shrink-0 ${className}`}>
      <button
        onClick={onClick}
        className="group relative w-full lg:w-auto bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 hover:from-blue-700 hover:via-purple-700 hover:to-indigo-700 text-white font-bold py-4 px-8 rounded-2xl flex items-center justify-center transition-all duration-500 transform hover:scale-105 shadow-2xl hover:shadow-purple-500/25 border border-blue-500/20 overflow-hidden"
      >
        {/* Animated Background Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/20 via-transparent to-purple-300/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        {/* Shimmer Effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
        
        {/* Floating Particles Effect */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="absolute top-2 left-4 w-1 h-1 bg-white/60 rounded-full animate-ping"></div>
          <div className="absolute top-4 right-6 w-1 h-1 bg-white/60 rounded-full animate-ping" style={{animationDelay: '0.2s'}}></div>
          <div className="absolute bottom-3 left-8 w-1 h-1 bg-white/60 rounded-full animate-ping" style={{animationDelay: '0.4s'}}></div>
        </div>
        
        {/* Icon with Enhanced Animation */}
        <div className="relative z-10 mr-3 transform transition-all duration-300 group-hover:rotate-90 group-hover:scale-110">
          <Plus className="h-6 w-6" />
        </div>
        
        {/* Text with Glow Effect */}
        <span className="relative z-10 text-lg font-semibold tracking-wide group-hover:text-shadow-glow">{text}</span>
        
        {/* Pulse Ring on Hover */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500"></div>
      </button>
    </div>
  );
};

export default AddVehicleButton;
