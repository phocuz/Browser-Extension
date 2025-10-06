// Extension Card Component

import { useState } from "react";

export default function ExtensionCard  ({ extension, onToggle, onRemove, isDark })  {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <div 
      className={`${isDark ? 'bg-slate-800' : 'bg-white'} rounded-xl p-6 transition-all duration-200 ${
        isHovered ? 'transform -translate-y-1 shadow-xl' : 'shadow-md'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex items-start gap-4 mb-4">
        <div className={`${extension.color} w-14 h-14 rounded-xl flex items-center justify-center text-2xl flex-shrink-0`}>
          <img src={extension.icon} alt="icon" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'} mb-1`}>
            {extension.name}
          </h3>
          <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'} leading-relaxed max-w-xs text-xl text-start`}>
            {extension.description}
          </p>
        </div>
      </div>
      
      <div className="flex items-center justify-between">
        <button
          onClick={() => onRemove(extension.id)}
          className={`px-5 py-2 rounded-lg font-medium transition-all duration-200 ${
            isDark 
              ? 'bg-slate-700 text-slate-300 hover:bg-slate-600' 
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          } focus:outline-none focus:ring-2 focus:ring-offset-2 ${
            isDark ? 'focus:ring-slate-500' : 'focus:ring-slate-400'
          }`}
        >
          Remove
        </button>
        
        <button
          onClick={() => onToggle(extension.id)}
          className={`w-14 h-7 rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-400 ${
            extension.isActive 
              ? 'bg-red-500 hover:bg-red-600' 
              : isDark ? 'bg-slate-600 hover:bg-slate-500' : 'bg-slate-300 hover:bg-slate-400'
          }`}
          aria-label={extension.isActive ? 'Deactivate extension' : 'Activate extension'}
        >
          <div className={`w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-200 ${
            extension.isActive ? 'translate-x-8' : 'translate-x-1'
          }`} />
        </button>
      </div>
    </div>
  );
};