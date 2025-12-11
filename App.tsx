import React, { useState } from 'react';
import { Smartphone } from 'lucide-react';
import { ControlPanel } from './components/ControlPanel';
import { MockCameraApp } from './components/MockCameraApp';
import { AppContextType, VirtualCamState } from './types';

const App: React.FC = () => {
  // App State
  const [virtualCamState, setVirtualCamState] = useState<VirtualCamState>({
    isActive: false,
    selectedImage: null,
  });

  const [currentView, setCurrentView] = useState<'settings' | 'camera'>('settings');

  // State Helpers
  const contextValue: AppContextType = {
    state: virtualCamState,
    setImage: (image) => setVirtualCamState(prev => ({ ...prev, selectedImage: image })),
    toggleActive: (isActive) => setVirtualCamState(prev => ({ ...prev, isActive })),
  };

  return (
    <div className="w-full h-screen bg-black flex items-center justify-center">
      {/* Mobile Frame Simulation */}
      <div className="w-full h-full sm:w-[375px] sm:h-[800px] bg-white sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col relative">
        
        {/* Top Status Bar (Fake) - Show only in Settings */}
        {currentView === 'settings' && (
            <div className="h-8 bg-gray-900 text-white flex items-center justify-between px-4 text-xs z-30 select-none shrink-0">
            <span>09:41</span>
            <div className="flex gap-1">
                <span className="opacity-80">5G</span>
                <span className="opacity-80">100%</span>
            </div>
            </div>
        )}

        {/* Main Content Area */}
        <div className="flex-1 relative overflow-hidden bg-gray-50 flex flex-col">
           {currentView === 'settings' ? (
             <>
                {/* Header */}
                <div className="p-4 bg-white border-b border-gray-100 shadow-sm z-10 shrink-0">
                  <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                    <Smartphone className="text-blue-600" />
                    VCamera
                  </h1>
                  <p className="text-xs text-gray-400">Virtual Camera Manager v2.4.1</p>
                </div>
                <div className="flex-1 overflow-hidden">
                  <ControlPanel 
                    context={contextValue} 
                    onLaunchCamera={() => setCurrentView('camera')} 
                  />
                </div>
             </>
           ) : (
             <MockCameraApp 
                context={contextValue} 
                onClose={() => setCurrentView('settings')} 
             />
           )}
        </div>

      </div>
    </div>
  );
};

export default App;