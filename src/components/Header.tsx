import React from 'react';
import { Building2, SunMedium, Sparkles, FileText, Image as ImageIcon, Layers } from 'lucide-react';

interface HeaderProps {
  activeTab: 'elevation' | 'renders' | 'floors' | 'materials' | 'sustainability';
  onTabChange: (tab: 'elevation' | 'renders' | 'floors' | 'materials' | 'sustainability') => void;
  onOpenExport: () => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, onTabChange, onOpenExport }) => {
  return (
    <header className="border-b border-[#E6DEC6]/60 bg-[#FAF7F2]/90 backdrop-blur-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Identity */}
          <div className="flex items-center space-x-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#CF8772] text-[#FAF7F2] flex items-center justify-center shadow-sm">
              <Building2 className="w-6 h-6 stroke-[1.75]" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#CF8772] bg-[#CF8772]/10 px-2 py-0.5 rounded-md">
                  2026 Design Standard
                </span>
                <span className="text-xs text-[#8C7B6B]">4-Bay Harmonious Rhythm</span>
              </div>
              <h1 className="text-lg sm:text-xl font-bold text-[#3D342C] tracking-tight font-serif">
                Building Facade Elevation & Specification Studio
              </h1>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="hidden md:flex items-center space-x-1 bg-[#EFE9DF] p-1.5 rounded-xl border border-[#E3D9CC]">
            <button
              id="tab-elevation"
              onClick={() => onTabChange('elevation')}
              className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'elevation'
                  ? 'bg-white text-[#3D342C] shadow-sm font-semibold'
                  : 'text-[#7A6C5D] hover:text-[#3D342C]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Architectural Elevation</span>
            </button>
            <button
              id="tab-renders"
              onClick={() => onTabChange('renders')}
              className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'renders'
                  ? 'bg-white text-[#3D342C] shadow-sm font-semibold'
                  : 'text-[#7A6C5D] hover:text-[#3D342C]'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>Concept Renders</span>
            </button>
            <button
              id="tab-floors"
              onClick={() => onTabChange('floors')}
              className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'floors'
                  ? 'bg-white text-[#3D342C] shadow-sm font-semibold'
                  : 'text-[#7A6C5D] hover:text-[#3D342C]'
              }`}
            >
              <SunMedium className="w-3.5 h-3.5" />
              <span>Floor-by-Floor Specs</span>
            </button>
            <button
              id="tab-sustainability"
              onClick={() => onTabChange('sustainability')}
              className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'sustainability'
                  ? 'bg-white text-[#3D342C] shadow-sm font-semibold'
                  : 'text-[#7A6C5D] hover:text-[#3D342C]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>2026 Trends & Sustainability</span>
            </button>
          </nav>

          {/* Action Button */}
          <div className="flex items-center space-x-2">
            <button
              id="btn-export-spec"
              onClick={onOpenExport}
              className="inline-flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-medium bg-[#3D342C] text-[#FAF7F2] hover:bg-[#2A231C] shadow-sm transition-all"
            >
              <FileText className="w-3.5 h-3.5 text-[#E7DFD5]" />
              <span className="hidden sm:inline">Export Architectural Spec</span>
              <span className="sm:hidden">Export</span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Tabs */}
        <div className="md:hidden flex items-center space-x-1 overflow-x-auto py-2.5 scrollbar-none border-t border-[#E3D9CC]/60">
          <button
            onClick={() => onTabChange('elevation')}
            className={`whitespace-nowrap px-3 py-1 rounded-lg text-xs font-medium ${
              activeTab === 'elevation'
                ? 'bg-[#3D342C] text-white'
                : 'bg-[#EFE9DF] text-[#7A6C5D]'
            }`}
          >
            Elevation
          </button>
          <button
            onClick={() => onTabChange('renders')}
            className={`whitespace-nowrap px-3 py-1 rounded-lg text-xs font-medium ${
              activeTab === 'renders'
                ? 'bg-[#3D342C] text-white'
                : 'bg-[#EFE9DF] text-[#7A6C5D]'
            }`}
          >
            3D Renders
          </button>
          <button
            onClick={() => onTabChange('floors')}
            className={`whitespace-nowrap px-3 py-1 rounded-lg text-xs font-medium ${
              activeTab === 'floors'
                ? 'bg-[#3D342C] text-white'
                : 'bg-[#EFE9DF] text-[#7A6C5D]'
            }`}
          >
            Floor Specs
          </button>
          <button
            onClick={() => onTabChange('sustainability')}
            className={`whitespace-nowrap px-3 py-1 rounded-lg text-xs font-medium ${
              activeTab === 'sustainability'
                ? 'bg-[#3D342C] text-white'
                : 'bg-[#EFE9DF] text-[#7A6C5D]'
            }`}
          >
            2026 Trends
          </button>
        </div>
      </div>
    </header>
  );
};
