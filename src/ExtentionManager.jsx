import { useState } from "react";
import ExtensionCard from "./ExtentionCard";
import { Moon, Sun } from "lucide-react";

export default function ExtensionManager({initialExtensions}) {
  const [extensions, setExtensions] = useState(initialExtensions);
  const [filter, setFilter] = useState('all');
  const [isDark, setIsDark] = useState(true);

  const toggleExtension = (id) => {
    setExtensions(extensions.map(ext => 
      ext.id === id ? { ...ext, isActive: !ext.isActive } : ext
    ));
  };

  const removeExtension = (id) => {
    setExtensions(extensions.filter(ext => ext.id !== id));
  };

  const filteredExtensions = extensions.filter(ext => {
    if (filter === 'active') return ext.isActive;
    if (filter === 'inactive') return !ext.isActive;
    return true;
  });

  return (
    <div className={`min-h-screen ${isDark ? 'bg-slate-950' : 'bg-slate-50'} transition-colors duration-200`}>
      {/* Header */}
      <header className={`${isDark ? 'bg-slate-900' : 'bg-white'} shadow-md sticky top-0 z-10`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-red-400 to-pink-500 rounded-lg flex items-center justify-center">
                <div className="w-6 h-6 border-2 border-white rounded-md" />
              </div>
              <h1 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Extensions
              </h1>
            </div>
            
            <button
              onClick={() => setIsDark(!isDark)}
              className={`p-2.5 rounded-lg transition-all duration-200 cursor-pointer ${
                isDark 
                  ? 'bg-slate-800 text-slate-300 hover:bg-slate-700' 
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              } focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-400`}
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Title and Filters */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <h2 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Extensions List
          </h2>
          
          <div className="flex gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-6 py-2.5 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                filter === 'all'
                  ? 'bg-red-500 text-white hover:bg-red-600 focus:ring-red-400'
                  : isDark 
                    ? 'bg-slate-800 text-slate-300 hover:bg-slate-700 focus:ring-slate-500' 
                    : 'bg-white text-slate-700 hover:bg-slate-100 focus:ring-slate-400'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter('active')}
              className={`px-6 py-2.5 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                filter === 'active'
                  ? 'bg-red-500 text-white hover:bg-red-600 focus:ring-red-400'
                  : isDark 
                    ? 'bg-slate-800 text-slate-300 hover:bg-slate-700 focus:ring-slate-500' 
                    : 'bg-white text-slate-700 hover:bg-slate-100 focus:ring-slate-400'
              }`}
            >
              Active
            </button>
            <button
              onClick={() => setFilter('inactive')}
              className={`px-6 py-2.5 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                filter === 'inactive'
                  ? 'bg-red-500 text-white hover:bg-red-600 focus:ring-red-400'
                  : isDark 
                    ? 'bg-slate-800 text-slate-300 hover:bg-slate-700 focus:ring-slate-500' 
                    : 'bg-white text-slate-700 hover:bg-slate-100 focus:ring-slate-400'
              }`}
            >
              Inactive
            </button>
          </div>
        </div>

        {/* Extensions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredExtensions.map(extension => (
            <ExtensionCard
              key={extension.id}
              extension={extension}
              onToggle={toggleExtension}
              onRemove={removeExtension}
              isDark={isDark}
            />
          ))}
        </div>

        {filteredExtensions.length === 0 && (
          <div className={`text-center py-16 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            <p className="text-xl">No extensions found</p>
          </div>
        )}
      </main>
    </div>
  );
}