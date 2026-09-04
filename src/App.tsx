/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header } from './components/Header';
import { FacadeElevation } from './components/FacadeElevation';
import { LightingSimulatorControls } from './components/LightingSimulatorControls';
import { PaletteSelector } from './components/PaletteSelector';
import { PhotoRendersView } from './components/PhotoRendersView';
import { FloorSpecCard } from './components/FloorSpecCard';
import { SustainabilityReport } from './components/SustainabilityReport';
import { ExportSpecModal } from './components/ExportSpecModal';
import { ColorDetailModal } from './components/ColorDetailModal';
import { PALETTES, FLOOR_SPECIFICATIONS } from './data/facadeData';
import { TimeOfDay, ColorDefinition, PaletteTheme } from './types';
import { Sparkles, ArrowRight, ShieldCheck, Compass, CheckCircle2 } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<
    'elevation' | 'renders' | 'floors' | 'materials' | 'sustainability'
  >('elevation');
  const [activePalette, setActivePalette] = useState<PaletteTheme>(PALETTES[0]);
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>('golden');
  const [selectedFloor, setSelectedFloor] = useState<number>(1);
  const [showGrid, setShowGrid] = useState<boolean>(true);
  const [showAnnotations, setShowAnnotations] = useState<boolean>(true);
  const [isExportOpen, setIsExportOpen] = useState<boolean>(false);
  const [inspectColor, setInspectColor] = useState<ColorDefinition | null>(null);

  const handleFloorSelect = (floorNumber: number) => {
    setSelectedFloor(floorNumber);
  };

  return (
    <div className="min-h-screen bg-[#F7F4EC] text-[#3D342C] flex flex-col font-sans selection:bg-[#CF8772]/20 selection:text-[#3D342C]">
      {/* Top Application Header */}
      <Header
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onOpenExport={() => setIsExportOpen(true)}
      />

      {/* Main Content Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
        {/* Architectural Overview Strip */}
        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-[#E7DFD5] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start space-x-3">
            <div className="w-9 h-9 rounded-xl bg-[#CF8772]/15 text-[#CF8772] flex items-center justify-center shrink-0 mt-0.5">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#CF8772]">
                  Template Floor Alignment
                </span>
                <span className="text-xs text-[#8C7B6B]">|</span>
                <span className="text-xs text-[#8C7B6B]">4-Bay Facade Discipline</span>
              </div>
              <p className="text-xs sm:text-sm text-[#5D5246] mt-0.5">
                The Ground & 1st Floor design serves as the permanent blueprint for all upper levels—replicating aperture proportions, recessed chevron loggias, and corner cantilever balconies in a warm 2026 mineral palette.
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 shrink-0">
            <button
              onClick={() => {
                setActiveTab('floors');
                setSelectedFloor(1);
              }}
              className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#FAF6F0] text-[#7A6C5D] border border-[#E3D9CC] hover:bg-white hover:text-[#3D342C] transition-all"
            >
              <span>Inspect L1 Template</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#CF8772]" />
            </button>
          </div>
        </div>

        {/* View Switcher Container */}
        {activeTab === 'elevation' && (
          <div className="space-y-6">
            {/* Lighting Simulator Controls Bar */}
            <LightingSimulatorControls
              timeOfDay={timeOfDay}
              onTimeChange={setTimeOfDay}
              showGrid={showGrid}
              onToggleGrid={() => setShowGrid(!showGrid)}
              showAnnotations={showAnnotations}
              onToggleAnnotations={() => setShowAnnotations(!showAnnotations)}
            />

            {/* Facade Elevation Interactive Graphic */}
            <FacadeElevation
              floors={FLOOR_SPECIFICATIONS}
              selectedFloor={selectedFloor}
              onSelectFloor={handleFloorSelect}
              activePalette={activePalette}
              timeOfDay={timeOfDay}
              showGrid={showGrid}
              showAnnotations={showAnnotations}
            />

            {/* 2026 Warm Color Palette Selector */}
            <PaletteSelector
              palettes={PALETTES}
              activePalette={activePalette}
              onSelectPalette={setActivePalette}
              onSelectColorDetail={setInspectColor}
            />

            {/* Quick Floor Context Panel */}
            <div className="bg-white/90 rounded-2xl p-5 border border-[#E7DFD5] shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-mono uppercase text-[#CF8772] font-bold">
                  Currently Focused Level
                </span>
                <h3 className="text-base font-bold text-[#3D342C]">
                  {FLOOR_SPECIFICATIONS.find((f) => f.floorNumber === selectedFloor)?.floorTitle}
                </h3>
                <p className="text-xs text-[#6F6357] mt-0.5">
                  {FLOOR_SPECIFICATIONS.find((f) => f.floorNumber === selectedFloor)?.subtleVariationNotes}
                </p>
              </div>

              <button
                onClick={() => setActiveTab('floors')}
                className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold bg-[#3D342C] text-white hover:bg-[#2A231C] shadow-sm transition-all shrink-0"
              >
                <span>View Full Technical Specification</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {activeTab === 'renders' && <PhotoRendersView />}

        {activeTab === 'floors' && (
          <FloorSpecCard
            floors={FLOOR_SPECIFICATIONS}
            selectedFloor={selectedFloor}
            onSelectFloor={handleFloorSelect}
            activePalette={activePalette}
          />
        )}

        {activeTab === 'sustainability' && <SustainabilityReport />}
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E6DEC6]/80 bg-[#FAF7F2] py-8 mt-12 text-xs text-[#8C7B6B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <span className="font-bold text-[#3D342C]">Building Facade Elevation Studio (2026 Edition)</span>
            <p className="mt-0.5 text-[11px] text-[#A49483]">
              Formulated with bio-lime hydraulic stucco, non-combustible extruded terracotta, and circular recycled metals.
            </p>
          </div>

          <div className="flex items-center space-x-3 text-[11px]">
            <span className="flex items-center space-x-1 text-emerald-800 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Euroclass A1 & High-SRI Compliant</span>
            </span>
            <span>•</span>
            <button
              onClick={() => setIsExportOpen(true)}
              className="text-[#CF8772] hover:underline font-semibold"
            >
              Export Spec Sheet
            </button>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <ExportSpecModal isOpen={isExportOpen} onClose={() => setIsExportOpen(false)} />
      <ColorDetailModal color={inspectColor} onClose={() => setInspectColor(null)} />
    </div>
  );
}
