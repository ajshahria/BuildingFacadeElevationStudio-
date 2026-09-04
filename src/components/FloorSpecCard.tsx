import React, { useState } from 'react';
import { FloorDesignSpec, PaletteTheme } from '../types';
import {
  Sun,
  Sunrise,
  Sunset,
  Moon,
  Layers,
  Copy,
  Check,
  CheckCircle2,
  Sparkles,
  Shield,
  Feather
} from 'lucide-react';

interface FloorSpecCardProps {
  floors: FloorDesignSpec[];
  selectedFloor: number;
  onSelectFloor: (floorNumber: number) => void;
  activePalette: PaletteTheme;
}

export const FloorSpecCard: React.FC<FloorSpecCardProps> = ({
  floors,
  selectedFloor,
  onSelectFloor,
  activePalette
}) => {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const currentFloor = floors.find((f) => f.floorNumber === selectedFloor) || floors[1];

  const handleCopy = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1800);
  };

  return (
    <div className="space-y-6">
      {/* Floor Navigation Bar */}
      <div className="bg-white/85 rounded-2xl p-4 border border-[#E7DFD5] shadow-sm">
        <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
          <div className="flex items-center space-x-2">
            <Layers className="w-4 h-4 text-[#CF8772]" />
            <h3 className="text-sm font-bold text-[#3D342C] uppercase tracking-wider">
              Select Floor Level Specification
            </h3>
          </div>
          <span className="text-xs text-[#8C7B6B]">
            Uniform 4-Bay Rhythm with Micro-Graduated Warmth
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {floors.map((floor) => {
            const isSelected = floor.floorNumber === selectedFloor;
            return (
              <button
                key={floor.floorNumber}
                onClick={() => onSelectFloor(floor.floorNumber)}
                className={`flex flex-col items-start p-3 rounded-xl border text-left transition-all ${
                  isSelected
                    ? 'bg-[#3D342C] text-[#FAF7F2] border-[#3D342C] shadow-md'
                    : 'bg-[#FAF7F4] border-[#E8E0D5] hover:bg-white text-[#6F6357]'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span
                    className={`text-xs font-mono font-bold ${
                      isSelected ? 'text-[#CF8772]' : 'text-[#8C7B6B]'
                    }`}
                  >
                    {floor.floorNumber === 0 ? 'GROUND' : `TIER ${floor.floorNumber}`}
                  </span>
                  {floor.isTemplate && (
                    <span className="text-[9px] bg-[#CF8772] text-white px-1.5 py-0.2 rounded font-bold">
                      TEMPLATE
                    </span>
                  )}
                </div>
                <h4
                  className={`text-xs font-bold mt-1 line-clamp-1 ${
                    isSelected ? 'text-white' : 'text-[#3D342C]'
                  }`}
                >
                  {floor.floorTitle.split('(')[0]}
                </h4>
                <span
                  className={`text-[10px] font-mono mt-0.5 ${
                    isSelected ? 'text-[#D8CEBE]' : 'text-[#A49483]'
                  }`}
                >
                  {floor.elevationHeight}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Floor Technical Dossier */}
      <div className="bg-white/90 rounded-3xl p-6 sm:p-8 border border-[#E7DFD5] shadow-md space-y-8">
        {/* Floor Overview Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#EAE3D5]">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#CF8772] bg-[#CF8772]/15 px-2.5 py-0.5 rounded-full">
                {currentFloor.levelTag}
              </span>
              <span className="text-xs font-mono text-[#8C7B6B]">{currentFloor.elevationHeight}</span>
              {currentFloor.isTemplate && (
                <span className="text-xs bg-amber-100 text-amber-900 px-2 py-0.5 rounded-full font-bold flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-[#CF8772]" /> Master Facade Template
                </span>
              )}
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#3D342C] tracking-tight font-serif mt-1">
              {currentFloor.floorTitle}
            </h2>
            <p className="text-xs sm:text-sm text-[#6F6357] mt-1 max-w-3xl leading-relaxed">
              {currentFloor.roleDescription}
            </p>
          </div>

          {/* Subtle Tone Gradation Rationale Box */}
          <div className="bg-[#FAF6F0] p-3.5 rounded-2xl border border-[#E8E0D5] md:max-w-xs shrink-0">
            <div className="flex items-center space-x-1.5 text-xs font-bold text-[#CF8772] mb-1">
              <Feather className="w-3.5 h-3.5" />
              <span>Subtle Floor-to-Floor Tonality</span>
            </div>
            <p className="text-xs text-[#6F6357] leading-relaxed">
              {currentFloor.subtleVariationNotes}
            </p>
          </div>
        </div>

        {/* 1. Exact Color Codes & Finish Specification (HEX, Pantone, RAL, LRV) */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-[#3D342C] uppercase tracking-wider flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#CF8772]" />
              Color Codes & Facade Surface Materials
            </h3>
            <span className="text-xs text-[#8C7B6B]">Click any card to copy HEX code</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {/* Primary Wall */}
            <div
              onClick={() => handleCopy(currentFloor.colors.primaryWall.hex)}
              className="cursor-pointer group rounded-2xl border border-[#E3D9CC] bg-[#FAF7F4] p-3.5 transition-all hover:shadow-md hover:border-[#CF8772] flex flex-col justify-between"
            >
              <div>
                <div
                  className="w-full h-16 rounded-xl border border-black/5 shadow-inner mb-2.5 relative flex items-end justify-end p-2"
                  style={{ backgroundColor: currentFloor.colors.primaryWall.hex }}
                >
                  <button className="bg-black/40 hover:bg-black/60 text-white p-1 rounded transition-opacity opacity-0 group-hover:opacity-100">
                    {copiedHex === currentFloor.colors.primaryWall.hex ? (
                      <Check className="w-3 h-3 text-emerald-300" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                  </button>
                </div>
                <span className="text-[10px] font-mono uppercase text-[#8C7B6B] font-semibold">
                  PRIMARY WALL COAT
                </span>
                <h4 className="text-xs font-bold text-[#3D342C] mt-0.5">
                  {currentFloor.colors.primaryWall.name}
                </h4>
                <p className="text-[11px] text-[#6F6357] mt-1 leading-snug">
                  {currentFloor.colors.primaryWall.finish}
                </p>
              </div>

              <div className="mt-3 pt-2 border-t border-[#EAE3D5] text-[10px] font-mono text-[#5A4E43] space-y-0.5">
                <div className="flex justify-between">
                  <span className="text-[#8C7B6B]">HEX:</span>
                  <span className="font-bold">{currentFloor.colors.primaryWall.hex}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8C7B6B]">Pantone:</span>
                  <span className="truncate max-w-[110px]" title={currentFloor.colors.primaryWall.pantone}>
                    {currentFloor.colors.primaryWall.pantone.replace('PANTONE ', '')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8C7B6B]">RAL:</span>
                  <span>{currentFloor.colors.primaryWall.ral}</span>
                </div>
                <div className="flex justify-between text-[#CF8772] font-semibold">
                  <span>Reflectance:</span>
                  <span>LRV {currentFloor.colors.primaryWall.lrv}%</span>
                </div>
              </div>
            </div>

            {/* Secondary Trim */}
            <div
              onClick={() => handleCopy(currentFloor.colors.secondaryTrim.hex)}
              className="cursor-pointer group rounded-2xl border border-[#E3D9CC] bg-[#FAF7F4] p-3.5 transition-all hover:shadow-md hover:border-[#CF8772] flex flex-col justify-between"
            >
              <div>
                <div
                  className="w-full h-16 rounded-xl border border-black/5 shadow-inner mb-2.5 relative flex items-end justify-end p-2"
                  style={{ backgroundColor: currentFloor.colors.secondaryTrim.hex }}
                >
                  <button className="bg-black/40 hover:bg-black/60 text-white p-1 rounded transition-opacity opacity-0 group-hover:opacity-100">
                    {copiedHex === currentFloor.colors.secondaryTrim.hex ? (
                      <Check className="w-3 h-3 text-emerald-300" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                  </button>
                </div>
                <span className="text-[10px] font-mono uppercase text-[#8C7B6B] font-semibold">
                  SECONDARY TRIM
                </span>
                <h4 className="text-xs font-bold text-[#3D342C] mt-0.5">
                  {currentFloor.colors.secondaryTrim.name}
                </h4>
                <p className="text-[11px] text-[#6F6357] mt-1 leading-snug">
                  {currentFloor.colors.secondaryTrim.finish}
                </p>
              </div>

              <div className="mt-3 pt-2 border-t border-[#EAE3D5] text-[10px] font-mono text-[#5A4E43] space-y-0.5">
                <div className="flex justify-between">
                  <span className="text-[#8C7B6B]">HEX:</span>
                  <span className="font-bold">{currentFloor.colors.secondaryTrim.hex}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8C7B6B]">Pantone:</span>
                  <span className="truncate max-w-[110px]" title={currentFloor.colors.secondaryTrim.pantone}>
                    {currentFloor.colors.secondaryTrim.pantone.replace('PANTONE ', '')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8C7B6B]">RAL:</span>
                  <span>{currentFloor.colors.secondaryTrim.ral}</span>
                </div>
                <div className="flex justify-between text-[#CF8772] font-semibold">
                  <span>Reflectance:</span>
                  <span>LRV {currentFloor.colors.secondaryTrim.lrv}%</span>
                </div>
              </div>
            </div>

            {/* Accent Balcony Feature */}
            <div
              onClick={() => handleCopy(currentFloor.colors.accentFeature.hex)}
              className="cursor-pointer group rounded-2xl border border-[#E3D9CC] bg-[#FAF7F4] p-3.5 transition-all hover:shadow-md hover:border-[#CF8772] flex flex-col justify-between"
            >
              <div>
                <div
                  className="w-full h-16 rounded-xl border border-black/5 shadow-inner mb-2.5 relative flex items-end justify-end p-2"
                  style={{ backgroundColor: currentFloor.colors.accentFeature.hex }}
                >
                  <button className="bg-black/40 hover:bg-black/60 text-white p-1 rounded transition-opacity opacity-0 group-hover:opacity-100">
                    {copiedHex === currentFloor.colors.accentFeature.hex ? (
                      <Check className="w-3 h-3 text-emerald-300" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                  </button>
                </div>
                <span className="text-[10px] font-mono uppercase text-[#CF8772] font-bold">
                  ACCENT FEATURE
                </span>
                <h4 className="text-xs font-bold text-[#3D342C] mt-0.5">
                  {currentFloor.colors.accentFeature.name}
                </h4>
                <p className="text-[11px] text-[#6F6357] mt-1 leading-snug">
                  {currentFloor.colors.accentFeature.finish}
                </p>
              </div>

              <div className="mt-3 pt-2 border-t border-[#EAE3D5] text-[10px] font-mono text-[#5A4E43] space-y-0.5">
                <div className="flex justify-between">
                  <span className="text-[#8C7B6B]">HEX:</span>
                  <span className="font-bold">{currentFloor.colors.accentFeature.hex}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8C7B6B]">Pantone:</span>
                  <span className="truncate max-w-[110px]" title={currentFloor.colors.accentFeature.pantone}>
                    {currentFloor.colors.accentFeature.pantone.replace('PANTONE ', '')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8C7B6B]">RAL:</span>
                  <span>{currentFloor.colors.accentFeature.ral}</span>
                </div>
                <div className="flex justify-between text-[#CF8772] font-semibold">
                  <span>Reflectance:</span>
                  <span>LRV {currentFloor.colors.accentFeature.lrv}%</span>
                </div>
              </div>
            </div>

            {/* Window Framing */}
            <div
              onClick={() => handleCopy(currentFloor.colors.framingLouver.hex)}
              className="cursor-pointer group rounded-2xl border border-[#E3D9CC] bg-[#FAF7F4] p-3.5 transition-all hover:shadow-md hover:border-[#CF8772] flex flex-col justify-between"
            >
              <div>
                <div
                  className="w-full h-16 rounded-xl border border-black/5 shadow-inner mb-2.5 relative flex items-end justify-end p-2"
                  style={{ backgroundColor: currentFloor.colors.framingLouver.hex }}
                >
                  <button className="bg-black/40 hover:bg-black/60 text-white p-1 rounded transition-opacity opacity-0 group-hover:opacity-100">
                    {copiedHex === currentFloor.colors.framingLouver.hex ? (
                      <Check className="w-3 h-3 text-emerald-300" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                  </button>
                </div>
                <span className="text-[10px] font-mono uppercase text-[#8C7B6B] font-semibold">
                  WINDOW PROFILES
                </span>
                <h4 className="text-xs font-bold text-[#3D342C] mt-0.5">
                  {currentFloor.colors.framingLouver.name}
                </h4>
                <p className="text-[11px] text-[#6F6357] mt-1 leading-snug">
                  {currentFloor.colors.framingLouver.finish}
                </p>
              </div>

              <div className="mt-3 pt-2 border-t border-[#EAE3D5] text-[10px] font-mono text-[#5A4E43] space-y-0.5">
                <div className="flex justify-between">
                  <span className="text-[#8C7B6B]">HEX:</span>
                  <span className="font-bold">{currentFloor.colors.framingLouver.hex}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8C7B6B]">Pantone:</span>
                  <span className="truncate max-w-[110px]" title={currentFloor.colors.framingLouver.pantone}>
                    {currentFloor.colors.framingLouver.pantone.replace('PANTONE ', '')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8C7B6B]">RAL:</span>
                  <span>{currentFloor.colors.framingLouver.ral}</span>
                </div>
                <div className="flex justify-between text-[#CF8772] font-semibold">
                  <span>Reflectance:</span>
                  <span>LRV {currentFloor.colors.framingLouver.lrv}%</span>
                </div>
              </div>
            </div>

            {/* Slab Band */}
            <div
              onClick={() => handleCopy(currentFloor.colors.slabBand.hex)}
              className="cursor-pointer group rounded-2xl border border-[#E3D9CC] bg-[#FAF7F4] p-3.5 transition-all hover:shadow-md hover:border-[#CF8772] flex flex-col justify-between"
            >
              <div>
                <div
                  className="w-full h-16 rounded-xl border border-black/5 shadow-inner mb-2.5 relative flex items-end justify-end p-2"
                  style={{ backgroundColor: currentFloor.colors.slabBand.hex }}
                >
                  <button className="bg-black/40 hover:bg-black/60 text-white p-1 rounded transition-opacity opacity-0 group-hover:opacity-100">
                    {copiedHex === currentFloor.colors.slabBand.hex ? (
                      <Check className="w-3 h-3 text-emerald-300" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                  </button>
                </div>
                <span className="text-[10px] font-mono uppercase text-[#8C7B6B] font-semibold">
                  SLAB STRINGCOURSE
                </span>
                <h4 className="text-xs font-bold text-[#3D342C] mt-0.5">
                  {currentFloor.colors.slabBand.name}
                </h4>
                <p className="text-[11px] text-[#6F6357] mt-1 leading-snug">
                  {currentFloor.colors.slabBand.finish}
                </p>
              </div>

              <div className="mt-3 pt-2 border-t border-[#EAE3D5] text-[10px] font-mono text-[#5A4E43] space-y-0.5">
                <div className="flex justify-between">
                  <span className="text-[#8C7B6B]">HEX:</span>
                  <span className="font-bold">{currentFloor.colors.slabBand.hex}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8C7B6B]">Pantone:</span>
                  <span className="truncate max-w-[110px]" title={currentFloor.colors.slabBand.pantone}>
                    {currentFloor.colors.slabBand.pantone.replace('PANTONE ', '')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8C7B6B]">RAL:</span>
                  <span>{currentFloor.colors.slabBand.ral}</span>
                </div>
                <div className="flex justify-between text-[#CF8772] font-semibold">
                  <span>Reflectance:</span>
                  <span>LRV {currentFloor.colors.slabBand.lrv}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Diurnal Lighting Interaction Matrix */}
        <div>
          <h3 className="text-sm font-bold text-[#3D342C] uppercase tracking-wider mb-4 flex items-center gap-2">
            <Sun className="w-4 h-4 text-[#CF8772]" />
            Natural & Artificial Lighting Interaction at Different Times of Day
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Morning */}
            <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-[#E8E0D5]">
              <div className="flex items-center space-x-2 text-xs font-bold text-[#3D342C] mb-2">
                <Sunrise className="w-4 h-4 text-amber-600" />
                <span>Morning Sun (07:30 AM)</span>
              </div>
              <p className="text-xs text-[#6F6357] leading-relaxed">
                {currentFloor.lightingResponse.morning}
              </p>
            </div>

            {/* Midday */}
            <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-[#E8E0D5]">
              <div className="flex items-center space-x-2 text-xs font-bold text-[#3D342C] mb-2">
                <Sun className="w-4 h-4 text-amber-500" />
                <span>Midday Zenith (12:30 PM)</span>
              </div>
              <p className="text-xs text-[#6F6357] leading-relaxed">
                {currentFloor.lightingResponse.midday}
              </p>
            </div>

            {/* Golden Hour */}
            <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-[#E8E0D5]">
              <div className="flex items-center space-x-2 text-xs font-bold text-[#3D342C] mb-2">
                <Sunset className="w-4 h-4 text-[#CF8772]" />
                <span>Golden Hour (06:15 PM)</span>
              </div>
              <p className="text-xs text-[#6F6357] leading-relaxed">
                {currentFloor.lightingResponse.goldenHour}
              </p>
            </div>

            {/* Night Artificial */}
            <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-[#E8E0D5]">
              <div className="flex items-center space-x-2 text-xs font-bold text-[#3D342C] mb-2">
                <Moon className="w-4 h-4 text-indigo-700" />
                <span>Night Illumination (09:30 PM)</span>
              </div>
              <p className="text-xs text-[#6F6357] leading-relaxed">
                {currentFloor.lightingResponse.nightArtificial}
              </p>
            </div>
          </div>
        </div>

        {/* 3. Replicated Architectural Elements Across the 4-Bay Rhythm */}
        <div>
          <h3 className="text-sm font-bold text-[#3D342C] uppercase tracking-wider mb-4 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#CF8772]" />
            4-Bay Architectural Replication Breakdown
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="border border-[#E3D9CC] rounded-2xl p-4 bg-white shadow-xs">
              <span className="text-[10px] font-mono text-[#8C7B6B] uppercase font-semibold">
                Bay 1: Left Aperture
              </span>
              <h4 className="text-xs font-bold text-[#3D342C] mt-1">Master Picture Window</h4>
              <p className="text-xs text-[#6F6357] mt-1.5 leading-relaxed">
                {currentFloor.architecturalElements.bay1Left}
              </p>
            </div>

            <div className="border border-[#CF8772]/40 rounded-2xl p-4 bg-[#FAF6F0] shadow-xs">
              <span className="text-[10px] font-mono text-[#CF8772] uppercase font-bold">
                Bay 2: Center-Left
              </span>
              <h4 className="text-xs font-bold text-[#3D342C] mt-1">Recessed Loggia Balcony</h4>
              <p className="text-xs text-[#6F6357] mt-1.5 leading-relaxed">
                {currentFloor.architecturalElements.bay2RecessedBalcony}
              </p>
            </div>

            <div className="border border-[#E3D9CC] rounded-2xl p-4 bg-white shadow-xs">
              <span className="text-[10px] font-mono text-[#8C7B6B] uppercase font-semibold">
                Bay 3: Center-Right
              </span>
              <h4 className="text-xs font-bold text-[#3D342C] mt-1">Solid Masonry Anchor</h4>
              <p className="text-xs text-[#6F6357] mt-1.5 leading-relaxed">
                {currentFloor.architecturalElements.bay3CenterMasonry}
              </p>
            </div>

            <div className="border border-[#CF8772]/40 rounded-2xl p-4 bg-[#FAF6F0] shadow-xs">
              <span className="text-[10px] font-mono text-[#CF8772] uppercase font-bold">
                Bay 4: Far Right Corner
              </span>
              <h4 className="text-xs font-bold text-[#3D342C] mt-1">Corner Cantilever Balcony</h4>
              <p className="text-xs text-[#6F6357] mt-1.5 leading-relaxed">
                {currentFloor.architecturalElements.bay4CornerBalcony}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
