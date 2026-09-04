import React, { useState } from 'react';
import { Palette, Check, Copy, Sparkles, ShieldCheck } from 'lucide-react';
import { PaletteTheme, ColorDefinition } from '../types';

interface PaletteSelectorProps {
  palettes: PaletteTheme[];
  activePalette: PaletteTheme;
  onSelectPalette: (palette: PaletteTheme) => void;
  onSelectColorDetail: (color: ColorDefinition) => void;
}

export const PaletteSelector: React.FC<PaletteSelectorProps> = ({
  palettes,
  activePalette,
  onSelectPalette,
  onSelectColorDetail
}) => {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const handleCopy = (hex: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1800);
  };

  const activeColors: ColorDefinition[] = [
    activePalette.primaryWall,
    activePalette.secondaryTrim,
    activePalette.accentTerracotta,
    activePalette.gentleOchre,
    activePalette.creamyIvory,
    activePalette.warmOakBronze,
    activePalette.groundBase
  ];

  return (
    <div className="bg-white/85 rounded-2xl p-5 border border-[#E7DFD5] shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Palette className="w-4 h-4 text-[#CF8772]" />
            <h3 className="text-sm font-bold text-[#3D342C] uppercase tracking-wider">
              2026 Architectural Color Curations
            </h3>
            <span className="text-[11px] bg-[#CF8772]/15 text-[#B85F49] px-2 py-0.5 rounded-full font-semibold">
              Post-Minimalist Warmth
            </span>
          </div>
          <p className="text-xs text-[#7A6C5D] mt-0.5">
            Designed to replace sterile grays with comforting, bio-resonant mineral earth tones.
          </p>
        </div>

        {/* Palette Switcher Pills */}
        <div className="flex items-center space-x-1.5 bg-[#FAF6F0] p-1 rounded-xl border border-[#E8E0D5]">
          {palettes.map((p) => (
            <button
              key={p.id}
              onClick={() => onSelectPalette(p)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activePalette.id === p.id
                  ? 'bg-[#3D342C] text-white shadow-xs'
                  : 'text-[#6F6357] hover:text-[#3D342C]'
              }`}
            >
              {p.id === 'biophilic-warm-earth'
                ? 'Biophilic Earth (Main)'
                : p.id === 'mediterranean-mineral'
                ? 'Mediterranean'
                : 'Nordic Warmth'}
            </button>
          ))}
        </div>
      </div>

      {/* Palette Description Box */}
      <div className="bg-[#FAF7F2] rounded-xl p-3 border border-[#E8E0D5] mb-4 text-xs text-[#5D5246] flex items-start gap-2.5">
        <Sparkles className="w-4 h-4 text-[#CF8772] shrink-0 mt-0.5" />
        <div>
          <span className="font-semibold text-[#3D342C]">{activePalette.name}: </span>
          <span>{activePalette.description}</span>
        </div>
      </div>

      {/* Swatches Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
        {activeColors.map((color) => {
          const isCopied = copiedHex === color.hex;
          return (
            <div
              key={color.hex + color.role}
              onClick={() => onSelectColorDetail(color)}
              className="group cursor-pointer rounded-xl border border-[#E3D9CC] bg-white p-2.5 transition-all hover:shadow-md hover:border-[#CF8772]/60 flex flex-col justify-between"
            >
              {/* Color Block */}
              <div
                className="w-full h-14 rounded-lg shadow-inner border border-black/5 relative flex items-end justify-end p-1.5 mb-2 transition-transform group-hover:scale-[1.02]"
                style={{ backgroundColor: color.hex }}
              >
                <button
                  onClick={(e) => handleCopy(color.hex, e)}
                  className="bg-black/40 hover:bg-black/60 text-white p-1 rounded-md transition-opacity opacity-0 group-hover:opacity-100 backdrop-blur-xs"
                  title="Copy HEX"
                >
                  {isCopied ? <Check className="w-3 h-3 text-emerald-300" /> : <Copy className="w-3 h-3" />}
                </button>
              </div>

              {/* Info */}
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase text-[#8C7B6B] font-semibold">
                    {color.role}
                  </span>
                  <span className="text-[10px] text-[#A69788]">LRV {color.lrv}</span>
                </div>
                <h4 className="text-xs font-bold text-[#3D342C] truncate mt-0.5" title={color.name}>
                  {color.name}
                </h4>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-[11px] font-mono text-[#5A4E43] font-medium">
                    {color.hex}
                  </span>
                  <span className="text-[9px] text-[#A69788] truncate ml-1" title={color.pantone}>
                    {color.pantone.replace('PANTONE ', '')}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 2026 Trend Guard Note */}
      <div className="mt-3.5 pt-3 border-t border-[#EFE8DC] flex flex-wrap items-center justify-between text-[11px] text-[#8C7B6B]">
        <div className="flex items-center space-x-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>Strictly compliant with 2026 anti-glare, biophilic wellness, and high-reflectance (SRI) mandates.</span>
        </div>
        <span className="text-[#A49382] italic">Click any swatch to view technical specification & finish</span>
      </div>
    </div>
  );
};
