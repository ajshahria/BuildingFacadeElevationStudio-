import React, { useState } from 'react';
import { FloorDesignSpec, PaletteTheme, TimeOfDay } from '../types';
import { Info, Sparkles, CheckCircle2 } from 'lucide-react';

interface FacadeElevationProps {
  floors: FloorDesignSpec[];
  selectedFloor: number | null;
  onSelectFloor: (floorNumber: number) => void;
  activePalette: PaletteTheme;
  timeOfDay: TimeOfDay;
  showGrid: boolean;
  showAnnotations: boolean;
}

export const FacadeElevation: React.FC<FacadeElevationProps> = ({
  floors,
  selectedFloor,
  onSelectFloor,
  activePalette,
  timeOfDay,
  showGrid,
  showAnnotations
}) => {
  const [hoveredElement, setHoveredElement] = useState<string | null>(null);

  // Time of day lighting styling parameters
  const getLightingStyle = () => {
    switch (timeOfDay) {
      case 'dawn':
        return {
          skyGradient: 'from-[#EBD9C6] via-[#F4EBE1] to-[#E3D4C4]',
          ambientFilter: 'contrast(102%) brightness(98%) sepia(18%) hue-rotate(-8deg)',
          shadowColor: 'rgba(120, 80, 50, 0.28)',
          shadowOffset: '4px 7px',
          nightMode: false,
          glowOpacity: 0
        };
      case 'midday':
        return {
          skyGradient: 'from-[#F7F4EC] via-[#FCFAF5] to-[#EFEAE1]',
          ambientFilter: 'contrast(105%) brightness(102%)',
          shadowColor: 'rgba(70, 60, 50, 0.22)',
          shadowOffset: '0px 8px',
          nightMode: false,
          glowOpacity: 0
        };
      case 'golden':
        return {
          skyGradient: 'from-[#F0CBB0] via-[#FCECE0] to-[#E5BE9E]',
          ambientFilter: 'contrast(106%) brightness(101%) sepia(35%) hue-rotate(-15deg)',
          shadowColor: 'rgba(140, 70, 30, 0.35)',
          shadowOffset: '-6px 7px',
          nightMode: false,
          glowOpacity: 0.25
        };
      case 'night':
        return {
          skyGradient: 'from-[#1B1924] via-[#2A2633] to-[#1E1C26]',
          ambientFilter: 'brightness(68%) contrast(118%) hue-rotate(10deg)',
          shadowColor: 'rgba(0, 0, 0, 0.65)',
          shadowOffset: '0px 10px',
          nightMode: true,
          glowOpacity: 0.88
        };
    }
  };

  const lighting = getLightingStyle();

  return (
    <div className="relative rounded-3xl overflow-hidden border border-[#E3D9CC] shadow-md bg-gradient-to-b transition-all duration-700">
      {/* Sky Background Container */}
      <div
        className={`w-full p-4 sm:p-8 bg-gradient-to-b ${lighting.skyGradient} transition-colors duration-700 relative`}
      >
        {/* Top Header & Architectural Legend */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6 relative z-10">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-mono font-bold tracking-widest text-[#8C7B6B] uppercase">
                SOUTH-FACING MAIN ELEVATION
              </span>
              <span className="text-xs font-bold text-[#CF8772] bg-[#CF8772]/15 px-2.5 py-0.5 rounded-full">
                1:100 Architectural Vector Model
              </span>
            </div>
            <p className="text-xs text-[#6F6357] mt-0.5">
              Ground & First Floor Template strictly replicated vertically across all 4 residential tiers.
            </p>
          </div>

          {/* Quick interactive note */}
          <div className="flex items-center space-x-2 text-xs text-[#5D5246] bg-white/70 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/60">
            <Info className="w-3.5 h-3.5 text-[#CF8772]" />
            <span>Click any floor level to isolate technical specifications</span>
          </div>
        </div>

        {/* Hovered Element Tooltip Floating HUD */}
        {hoveredElement && (
          <div className="absolute top-20 right-6 z-30 bg-white/95 backdrop-blur-md border border-[#CF8772]/40 shadow-lg rounded-xl px-3.5 py-2 text-xs text-[#3D342C] animate-fade-in flex items-center space-x-2 max-w-xs">
            <div className="w-2.5 h-2.5 rounded-full bg-[#CF8772] animate-pulse" />
            <span className="font-medium">{hoveredElement}</span>
          </div>
        )}

        {/* Main Elevation Canvas */}
        <div className="max-w-4xl mx-auto flex items-stretch">
          {/* Elevation Height Datum Markers (Left Ruler) */}
          {showGrid && (
            <div className="hidden md:flex flex-col justify-between py-2 pr-4 border-r border-[#C7BEAF]/60 text-[10px] font-mono text-[#8C7B6B] select-none text-right shrink-0 w-24">
              <div className="flex items-center justify-end space-x-1.5">
                <span>+19.20m</span>
                <span className="w-2 h-px bg-[#8C7B6B]" />
              </div>
              <div className="flex items-center justify-end space-x-1.5">
                <span>+16.40m</span>
                <span className="w-2 h-px bg-[#8C7B6B]" />
              </div>
              <div className="flex items-center justify-end space-x-1.5">
                <span>+13.20m</span>
                <span className="w-2 h-px bg-[#8C7B6B]" />
              </div>
              <div className="flex items-center justify-end space-x-1.5">
                <span>+10.00m</span>
                <span className="w-2 h-px bg-[#8C7B6B]" />
              </div>
              <div className="flex items-center justify-end space-x-1.5">
                <span>+6.80m</span>
                <span className="w-2 h-px bg-[#8C7B6B]" />
              </div>
              <div className="flex items-center justify-end space-x-1.5">
                <span>+3.60m</span>
                <span className="w-2 h-px bg-[#8C7B6B]" />
              </div>
              <div className="flex items-center justify-end space-x-1.5 font-bold text-[#3D342C]">
                <span>±0.00m</span>
                <span className="w-3 h-px bg-[#3D342C]" />
              </div>
            </div>
          )}

          {/* Building Elevation Stack */}
          <div className="flex-1 max-w-2xl mx-auto flex flex-col relative transition-all duration-500">
            {/* Bay Labels Top Annotation */}
            {showAnnotations && (
              <div className="grid grid-cols-12 text-[10px] font-mono text-[#8C7B6B] mb-2 px-2 text-center uppercase tracking-wider">
                <div className="col-span-3 border-b border-dashed border-[#8C7B6B]/40 pb-1">
                  Bay A: Master Aperture
                </div>
                <div className="col-span-3 border-b border-dashed border-[#8C7B6B]/40 pb-1 text-[#CF8772] font-bold">
                  Bay B: Recessed Loggia
                </div>
                <div className="col-span-4 border-b border-dashed border-[#8C7B6B]/40 pb-1">
                  Bay C: Masonry Anchor
                </div>
                <div className="col-span-2 border-b border-dashed border-[#8C7B6B]/40 pb-1 text-[#CF8772] font-bold">
                  Bay D: Corner
                </div>
              </div>
            )}

            {/* --- ROOFLINE & PERGOLA PARAPET (+16.40m to +19.20m) --- */}
            <div
              onClick={() => onSelectFloor(5)}
              className={`relative cursor-pointer transition-all rounded-t-xl group ${
                selectedFloor === 5
                  ? 'ring-2 ring-[#CF8772] ring-offset-2 z-20'
                  : 'hover:brightness-105'
              }`}
            >
              {/* Pergola Rafters */}
              <div className="h-10 w-full flex items-center justify-between px-6 relative">
                {/* Rooftop Pergola Slats in Gentle Ochre */}
                <div className="w-full flex justify-between items-end h-8 border-b-2 border-[#D1A36B]">
                  {[...Array(16)].map((_, i) => (
                    <div
                      key={i}
                      className="w-1.5 h-6 bg-[#D1A36B] rounded-t-xs shadow-xs"
                      title="Thermally modified ash timber pergola rafters"
                    />
                  ))}
                </div>
                {/* Trailing Greenery Overhang */}
                <div className="absolute -bottom-1 left-24 flex space-x-1.5 text-emerald-600/80">
                  <span className="text-xs">🌿</span>
                  <span className="text-xs">🌱</span>
                  <span className="text-xs">🌿</span>
                </div>
              </div>

              {/* Parapet Wall in Creamy Alabaster */}
              <div
                className="h-6 w-full border-b border-[#D8CEBE] flex items-center justify-between px-4 text-[10px] font-mono text-[#8C7B6B]"
                style={{ backgroundColor: activePalette.creamyIvory.hex }}
              >
                <span className="uppercase tracking-widest text-[9px] font-semibold">
                  Roof Parapet & Solarium Crown
                </span>
                <span className="text-[#CF8772] font-bold">+19.20m Top of Structure</span>
              </div>
            </div>

            {/* --- UPPER FLOORS (4, 3, 2, 1) --- */}
            {/* We render in reverse stack: Floor 4, Floor 3, Floor 2, Floor 1 (Master Template) */}
            {[4, 3, 2, 1].map((floorNum) => {
              const floorSpec = floors.find((f) => f.floorNumber === floorNum)!;
              const isSelected = selectedFloor === floorNum;
              const isTemplate = floorSpec.isTemplate;

              return (
                <div
                  key={floorNum}
                  onClick={() => onSelectFloor(floorNum)}
                  className={`relative cursor-pointer transition-all border-b-4 group ${
                    isSelected
                      ? 'ring-2 ring-[#CF8772] ring-offset-2 z-20 shadow-lg'
                      : 'hover:brightness-102'
                  }`}
                  style={{
                    borderBottomColor: activePalette.secondaryTrim.hex,
                    backgroundColor: floorSpec.colors.primaryWall.hex
                  }}
                >
                  {/* Master Template Banner Badge for Floor 1 */}
                  {isTemplate && (
                    <div className="absolute -left-2 sm:-left-28 top-3 z-30 flex items-center space-x-1 bg-[#CF8772] text-white px-2 py-1 rounded-md text-[10px] font-bold tracking-wide shadow-md">
                      <Sparkles className="w-3 h-3" />
                      <span>MASTER TEMPLATE</span>
                    </div>
                  )}

                  {/* Floor Level Label Pill (Floating on the right) */}
                  <div className="absolute right-2 top-2 z-20 bg-white/90 backdrop-blur-xs px-2 py-0.5 rounded text-[9px] font-mono font-bold text-[#5D5246] border border-[#E3D9CC]">
                    L{floorNum} • {floorSpec.elevationHeight}
                  </div>

                  {/* 4-Bay Architectural Composition:
                      Bay 1: Left Picture Window
                      Bay 2: Recessed Balcony with Chevron Terracotta Balustrade
                      Bay 3: Masonry Field with Centered Portrait Window
                      Bay 4: Cantilevered Corner Balcony
                  */}
                  <div className="grid grid-cols-12 h-28 sm:h-32 px-3 sm:px-5 py-2 gap-2 relative">
                    {/* Bay 1: Left Window Opening (Col 1-3) */}
                    <div
                      className="col-span-3 flex items-center justify-center p-1"
                      onMouseEnter={() =>
                        setHoveredElement(
                          `L${floorNum} Bay 1: Master Picture Aperture (Champagne Bronze ${activePalette.warmOakBronze.hex})`
                        )
                      }
                      onMouseLeave={() => setHoveredElement(null)}
                    >
                      <div
                        className="w-full h-20 sm:h-22 rounded-sm border-2 relative flex items-center justify-center overflow-hidden shadow-inner transition-transform group-hover:scale-[1.01]"
                        style={{
                          borderColor: activePalette.secondaryTrim.hex,
                          backgroundColor: lighting.nightMode ? '#2D2820' : '#E8EFF5'
                        }}
                      >
                        {/* Deep reveal shadow */}
                        <div className="absolute inset-0 border-t-2 border-l-2 border-black/15 pointer-events-none" />

                        {/* Bronze slimline frame & sash divider */}
                        <div
                          className="w-full h-full border border-[#7A6453]/60 relative flex flex-col justify-between p-1"
                          style={{ borderColor: activePalette.warmOakBronze.hex }}
                        >
                          {/* Warm interior lighting glow at night */}
                          {lighting.nightMode && (
                            <div className="absolute inset-0 bg-amber-400/25 blur-xs" />
                          )}
                          <div className="h-1/3 border-b border-[#7A6453]/40" />
                          {/* Window Sill */}
                          <div
                            className="absolute -bottom-1 -left-1 -right-1 h-1.5 rounded-xs shadow-xs"
                            style={{ backgroundColor: activePalette.secondaryTrim.hex }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Bay 2: Deep Recessed Balcony with Chevron Balustrade (Col 4-6) */}
                    <div
                      className="col-span-3 flex flex-col justify-between p-1 relative"
                      onMouseEnter={() =>
                        setHoveredElement(
                          `L${floorNum} Bay 2: Recessed Loggia & Geometric Chevron Balustrade (Soft Terracotta ${activePalette.accentTerracotta.hex})`
                        )
                      }
                      onMouseLeave={() => setHoveredElement(null)}
                    >
                      {/* Recessed Balcony Cavity / Loggia Interior */}
                      <div
                        className="w-full h-full rounded-sm relative overflow-hidden flex flex-col justify-between border-t border-x border-black/20"
                        style={{
                          backgroundColor: lighting.nightMode ? '#1C1920' : '#E0D4C5'
                        }}
                      >
                        {/* Soffit downlight fixture */}
                        <div className="w-full flex justify-center pt-0.5">
                          <div
                            className={`w-3 h-1 rounded-full transition-all ${
                              lighting.nightMode
                                ? 'bg-amber-300 shadow-[0_0_12px_#FCD34D]'
                                : 'bg-[#7A6453]/30'
                            }`}
                          />
                        </div>

                        {/* Recessed balcony door opening */}
                        <div
                          className="w-3/4 mx-auto h-12 border border-[#7A6453]/40 bg-white/20 relative"
                          style={{
                            backgroundColor: lighting.nightMode ? '#3C3026' : '#FAF6F0'
                          }}
                        >
                          {lighting.nightMode && (
                            <div className="absolute inset-0 bg-amber-300/30" />
                          )}
                        </div>

                        {/* Biophilic Planter Box with green trailing ivy */}
                        <div className="absolute bottom-9 left-2 right-2 flex justify-between z-10 pointer-events-none">
                          <span className="text-[10px] transform -translate-y-1">🌱</span>
                          <span className="text-[10px] transform -translate-y-1.5">🌿</span>
                          <span className="text-[10px] transform -translate-y-1">🌱</span>
                        </div>

                        {/* ICONIC CHEVRON BALUSTRADE RAILING */}
                        <div
                          className="w-full h-9 rounded-b-sm border-t-2 relative flex items-center justify-center p-0.5 shadow-sm"
                          style={{
                            backgroundColor: activePalette.accentTerracotta.hex,
                            borderColor: activePalette.secondaryTrim.hex
                          }}
                        >
                          {/* Geometric Chevron / Inverted V Pickett Pattern matching photo */}
                          <svg
                            viewBox="0 0 100 40"
                            className="w-full h-full text-white/90 stroke-current fill-none stroke-[2.5]"
                            preserveAspectRatio="none"
                          >
                            {/* Vertical pickets */}
                            <line x1="10" y1="0" x2="10" y2="40" />
                            <line x1="25" y1="0" x2="25" y2="40" />
                            {/* Center Inverted Triangle / Chevron truss from the photo */}
                            <polygon points="50,4 32,36 68,36" fill="rgba(255,255,255,0.15)" />
                            <line x1="75" y1="0" x2="75" y2="40" />
                            <line x1="90" y1="0" x2="90" y2="40" />
                          </svg>
                        </div>
                      </div>
                    </div>

                    {/* Bay 3: Solid Masonry Anchor & Centered Window (Col 7-10) */}
                    <div
                      className="col-span-4 flex items-center justify-center p-1 relative"
                      onMouseEnter={() =>
                        setHoveredElement(
                          `L${floorNum} Bay 3: Solid Masonry Field (${floorSpec.colors.primaryWall.name})`
                        )
                      }
                      onMouseLeave={() => setHoveredElement(null)}
                    >
                      {/* Centered grand portrait window */}
                      <div
                        className="w-3/5 h-20 sm:h-22 rounded-sm border-2 relative flex items-center justify-center overflow-hidden shadow-inner"
                        style={{
                          borderColor: activePalette.secondaryTrim.hex,
                          backgroundColor: lighting.nightMode ? '#2D2820' : '#E8EFF5'
                        }}
                      >
                        <div className="absolute inset-0 border-t-2 border-l-2 border-black/15 pointer-events-none" />
                        <div
                          className="w-full h-full border border-[#7A6453]/60 relative flex items-center justify-center"
                          style={{ borderColor: activePalette.warmOakBronze.hex }}
                        >
                          {lighting.nightMode && (
                            <div className="absolute inset-0 bg-amber-400/20 blur-xs" />
                          )}
                          <div className="w-px h-full bg-[#7A6453]/40" />
                          {/* Window Sill */}
                          <div
                            className="absolute -bottom-1 -left-1 -right-1 h-1.5 rounded-xs"
                            style={{ backgroundColor: activePalette.secondaryTrim.hex }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Bay 4: Projecting Cantilevered Corner Balcony (Col 11-12) */}
                    <div
                      className="col-span-2 flex flex-col justify-end p-1 relative"
                      onMouseEnter={() =>
                        setHoveredElement(
                          `L${floorNum} Bay 4: Cantilevered Corner Balcony (Terracotta ${activePalette.accentTerracotta.hex})`
                        )
                      }
                      onMouseLeave={() => setHoveredElement(null)}
                    >
                      {/* Corner opening aperture */}
                      <div
                        className="w-full h-full border-l border-t border-black/15 relative flex flex-col justify-end"
                        style={{
                          backgroundColor: lighting.nightMode ? '#1F1B24' : '#E4D9CA'
                        }}
                      >
                        {/* Overhead concrete cantilever fin */}
                        <div
                          className="w-full h-1.5 shadow-xs"
                          style={{ backgroundColor: activePalette.secondaryTrim.hex }}
                        />

                        {/* Trailing planter */}
                        <div className="absolute bottom-9 right-1 pointer-events-none">
                          <span className="text-[10px]">🌿</span>
                        </div>

                        {/* Matching Corner Balustrade */}
                        <div
                          className="w-full h-9 rounded-br-sm border-t-2 relative flex items-center justify-center p-0.5 shadow-sm"
                          style={{
                            backgroundColor: activePalette.accentTerracotta.hex,
                            borderColor: activePalette.secondaryTrim.hex
                          }}
                        >
                          <svg
                            viewBox="0 0 50 40"
                            className="w-full h-full text-white/90 stroke-current fill-none stroke-[2]"
                            preserveAspectRatio="none"
                          >
                            <line x1="12" y1="0" x2="12" y2="40" />
                            <line x1="25" y1="0" x2="25" y2="40" />
                            <line x1="38" y1="0" x2="38" y2="40" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Horizontal Continuous Slab Eyebrow Band (Separating floors) */}
                  <div
                    className="w-full h-3 flex items-center px-4 justify-between border-t border-black/10 shadow-xs"
                    style={{ backgroundColor: activePalette.secondaryTrim.hex }}
                  >
                    <div className="w-full h-0.5 bg-black/10" />
                  </div>
                </div>
              );
            })}

            {/* --- GROUND / COMMERCIAL BASE LEVEL (Floor 0: ±0.00m to +3.60m) --- */}
            {(() => {
              const groundSpec = floors.find((f) => f.floorNumber === 0)!;
              const isSelected = selectedFloor === 0;

              return (
                <div
                  onClick={() => onSelectFloor(0)}
                  className={`relative cursor-pointer transition-all group rounded-b-xl overflow-hidden border-t-4 ${
                    isSelected
                      ? 'ring-2 ring-[#CF8772] ring-offset-2 z-20 shadow-xl'
                      : 'hover:brightness-102'
                  }`}
                  style={{
                    backgroundColor: groundSpec.colors.primaryWall.hex,
                    borderTopColor: activePalette.secondaryTrim.hex
                  }}
                  onMouseEnter={() =>
                    setHoveredElement(
                      'Ground Floor: Textured Board-Formed Concrete Plinth & Commercial Storefront'
                    )
                  }
                  onMouseLeave={() => setHoveredElement(null)}
                >
                  {/* Heavy Structural Transfer Girder (matching the huge concrete beam in the photo) */}
                  <div
                    className="w-full h-5 border-b border-black/20 flex items-center px-4 justify-between"
                    style={{ backgroundColor: groundSpec.colors.slabBand.hex }}
                  >
                    <span className="text-[9px] font-mono text-[#5D5246] uppercase font-bold tracking-wider">
                      Continuous Structural Transfer Girder
                    </span>
                    <span className="text-[9px] font-mono text-[#8C7B6B]">+3.60m Transfer Datum</span>
                  </div>

                  {/* Ground Level Apertures:
                      Replacing the corrugated steel with warm board-formed textured concrete,
                      boutique storefront glazing, and warm oak residential lobby portal.
                  */}
                  <div className="grid grid-cols-12 h-36 sm:h-40 px-3 sm:px-5 py-3 gap-3 relative">
                    {/* Left Bay: Residential Entry Portal with Warm FSC Oak Door & Terracotta Pilaster */}
                    <div className="col-span-4 flex flex-col justify-end">
                      <div
                        className="w-full h-28 sm:h-32 rounded-t-sm border-2 relative flex flex-col justify-between p-2 shadow-md"
                        style={{
                          backgroundColor: '#6A5647',
                          borderColor: activePalette.warmOakBronze.hex
                        }}
                      >
                        {/* Transom light above door */}
                        <div
                          className="w-full h-6 border-b border-white/20 flex items-center justify-center text-[9px] font-mono text-white/80"
                          style={{
                            backgroundColor: lighting.nightMode ? '#FAF1C8' : '#D0DEE8',
                            color: lighting.nightMode ? '#3D342C' : '#333'
                          }}
                        >
                          No. 42 RESIDENCES
                        </div>

                        {/* Fluted Vertical Timber Slats Door */}
                        <div className="flex-1 flex items-center justify-center bg-[#544337] relative overflow-hidden">
                          <div className="w-full h-full flex justify-evenly opacity-30">
                            {[...Array(8)].map((_, i) => (
                              <div key={i} className="w-px h-full bg-black" />
                            ))}
                          </div>
                          {/* Brushed Bronze Door Pull */}
                          <div className="w-1 h-10 bg-[#D1A36B] rounded-full shadow-md" />
                        </div>
                      </div>
                    </div>

                    {/* Right Wide Bay: Boutique Commercial Storefront / Gallery with Champagne Glazing */}
                    <div className="col-span-8 flex flex-col justify-end">
                      <div
                        className="w-full h-28 sm:h-32 rounded-t-sm border-2 relative overflow-hidden flex flex-col justify-between p-2 shadow-md"
                        style={{
                          borderColor: activePalette.warmOakBronze.hex,
                          backgroundColor: lighting.nightMode ? '#2B241D' : '#E8EEF3'
                        }}
                      >
                        {/* Storefront Signage Band */}
                        <div
                          className="w-full h-5 rounded-xs flex items-center px-3 justify-between text-[9px] font-mono font-bold tracking-widest text-[#FAF7F2] uppercase shadow-inner"
                          style={{ backgroundColor: activePalette.warmOakBronze.hex }}
                        >
                          <span>ATELIER • DESIGN STUDIO</span>
                          <span className="text-[#D1A36B]">EST. 2026</span>
                        </div>

                        {/* Glazing Panes with Warm Interior Ambience */}
                        <div className="flex-1 flex items-stretch gap-1 pt-1.5">
                          <div
                            className="flex-1 border border-black/15 relative flex items-center justify-center text-[10px] text-black/40"
                            style={{
                              backgroundColor: lighting.nightMode ? '#543F2E' : '#F5F7FA'
                            }}
                          >
                            {lighting.nightMode && (
                              <div className="absolute inset-0 bg-amber-300/25 blur-xs" />
                            )}
                            <span className="relative z-10 text-[9px] font-sans">Showroom</span>
                          </div>
                          <div
                            className="flex-1 border border-black/15 relative flex items-center justify-center text-[10px] text-black/40"
                            style={{
                              backgroundColor: lighting.nightMode ? '#543F2E' : '#F5F7FA'
                            }}
                          >
                            {lighting.nightMode && (
                              <div className="absolute inset-0 bg-amber-300/25 blur-xs" />
                            )}
                            <span className="relative z-10 text-[9px] font-sans">Gallery</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Sidewalk Pavement Threshold */}
                  <div className="w-full h-4 bg-[#B8ACA0] border-t border-black/20 flex items-center px-4 justify-between text-[8px] font-mono text-[#4A4036]">
                    <span>PAVED URBAN SIDEWALK</span>
                    <span>±0.00m FINISHED GROUND LEVEL</span>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>

        {/* Bottom Interactive Elevation Status Bar */}
        <div className="mt-6 pt-4 border-t border-[#C7BEAF]/50 flex flex-col sm:flex-row items-center justify-between text-xs text-[#6F6357] gap-3">
          <div className="flex items-center space-x-2">
            <span className="font-semibold text-[#3D342C]">Visual Rhythm Rule:</span>
            <span>Floors 2, 3, and 4 replicate Floor 1 with 100% geometric uniformity and micro-calibrated tone gradation.</span>
          </div>

          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 inline-block" />
            <span className="font-medium text-emerald-800">Vertical Rhythm Synchronized</span>
          </div>
        </div>
      </div>
    </div>
  );
};
