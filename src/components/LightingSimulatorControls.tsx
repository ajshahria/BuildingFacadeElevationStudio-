import React from 'react';
import { Sun, Sunrise, Sunset, Moon, Eye, EyeOff, Ruler } from 'lucide-react';
import { TimeOfDay } from '../types';

interface LightingSimulatorControlsProps {
  timeOfDay: TimeOfDay;
  onTimeChange: (time: TimeOfDay) => void;
  showGrid: boolean;
  onToggleGrid: () => void;
  showAnnotations: boolean;
  onToggleAnnotations: () => void;
}

export const LightingSimulatorControls: React.FC<LightingSimulatorControlsProps> = ({
  timeOfDay,
  onTimeChange,
  showGrid,
  onToggleGrid,
  showAnnotations,
  onToggleAnnotations
}) => {
  const timePresets: {
    id: TimeOfDay;
    label: string;
    timeStr: string;
    temp: string;
    icon: React.FC<{ className?: string }>;
    desc: string;
  }[] = [
    {
      id: 'dawn',
      label: 'Morning Sun',
      timeStr: '07:30 AM',
      temp: '3200K Warm Gold',
      icon: Sunrise,
      desc: 'Low raking eastern sunlight emphasizing lime stucco micro-texture and soft shadows'
    },
    {
      id: 'midday',
      label: 'Midday Daylight',
      timeStr: '12:30 PM',
      temp: '5500K True Daylight',
      icon: Sun,
      desc: 'High-zenith natural daylight demonstrating high-LRV creamy ivory reflectance & overhang shade'
    },
    {
      id: 'golden',
      label: 'Golden Hour',
      timeStr: '06:15 PM',
      temp: '2700K Amber Sunset',
      icon: Sunset,
      desc: 'Warm sunset light activating natural iron oxide pigments in the terracotta & ochre elements'
    },
    {
      id: 'night',
      label: 'Architectural Night',
      timeStr: '09:30 PM',
      temp: '2700K Dark-Sky LED',
      icon: Moon,
      desc: 'Concealed downward LED grazers highlighting balcony soffits, entrance portal & column lines'
    }
  ];

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 border border-[#E7DFD5] shadow-sm">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Left: Time Selection */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#8C7B6B] flex items-center gap-1.5">
              <Sun className="w-3.5 h-3.5 text-[#CF8772]" />
              Solar & Architectural Lighting Simulator
            </span>
            <span className="text-xs font-mono font-medium text-[#CF8772] bg-[#CF8772]/10 px-2 py-0.5 rounded">
              {timePresets.find((p) => p.id === timeOfDay)?.timeStr} •{' '}
              {timePresets.find((p) => p.id === timeOfDay)?.temp}
            </span>
          </div>

          {/* Time Preset Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {timePresets.map((preset) => {
              const Icon = preset.icon;
              const isActive = timeOfDay === preset.id;
              return (
                <button
                  key={preset.id}
                  id={`btn-time-${preset.id}`}
                  onClick={() => onTimeChange(preset.id)}
                  className={`flex flex-col items-start p-2.5 rounded-xl border text-left transition-all ${
                    isActive
                      ? 'bg-[#FAF6F0] border-[#CF8772] shadow-sm ring-1 ring-[#CF8772]/40'
                      : 'bg-[#F9F7F4] border-[#E8E0D5] hover:bg-white text-[#6F6357]'
                  }`}
                >
                  <div className="flex items-center space-x-1.5 mb-1">
                    <Icon
                      className={`w-4 h-4 ${
                        isActive ? 'text-[#CF8772]' : 'text-[#9A8B7B]'
                      }`}
                    />
                    <span
                      className={`text-xs font-semibold ${
                        isActive ? 'text-[#3D342C]' : 'text-[#6F6357]'
                      }`}
                    >
                      {preset.label}
                    </span>
                  </div>
                  <span className="text-[10px] text-[#8C7B6B] line-clamp-1">
                    {preset.desc}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Architectural View Toggles */}
        <div className="flex items-center space-x-2 pt-2 lg:pt-0 border-t lg:border-t-0 lg:border-l border-[#E7DFD5] lg:pl-4">
          <button
            id="toggle-grid"
            onClick={onToggleGrid}
            className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-medium border transition-all ${
              showGrid
                ? 'bg-[#3D342C] text-[#FAF7F2] border-[#3D342C]'
                : 'bg-white text-[#6F6357] border-[#E3D9CC] hover:bg-[#FAF7F4]'
            }`}
            title="Toggle architectural elevation gridlines & floor elevation heights"
          >
            <Ruler className="w-3.5 h-3.5" />
            <span>Floor Heights</span>
          </button>

          <button
            id="toggle-annotations"
            onClick={onToggleAnnotations}
            className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-medium border transition-all ${
              showAnnotations
                ? 'bg-[#CF8772] text-[#FAF7F2] border-[#CF8772]'
                : 'bg-white text-[#6F6357] border-[#E3D9CC] hover:bg-[#FAF7F4]'
            }`}
            title="Toggle architectural element annotations and bay labels"
          >
            {showAnnotations ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span>Bay Labels</span>
          </button>
        </div>
      </div>
    </div>
  );
};
