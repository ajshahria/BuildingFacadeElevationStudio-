import React, { useState } from 'react';
import { X, Copy, Check, Sun, Sparkles, Droplets } from 'lucide-react';
import { ColorDefinition } from '../types';

interface ColorDetailModalProps {
  color: ColorDefinition | null;
  onClose: () => void;
}

export const ColorDetailModal: React.FC<ColorDetailModalProps> = ({ color, onClose }) => {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  if (!color) return null;

  const handleCopy = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 1800);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-[#E3D9CC]">
        {/* Color Block Banner */}
        <div
          className="w-full h-36 relative flex items-end justify-between p-4 shadow-inner"
          style={{ backgroundColor: color.hex }}
        >
          <div className="bg-black/40 backdrop-blur-xs px-2.5 py-1 rounded-lg text-white text-[11px] font-mono font-semibold uppercase">
            {color.role} Tone
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase text-[#8C7B6B] font-bold tracking-wider">
                2026 ARCHITECTURAL FORMULA
              </span>
              <span className="text-xs font-bold text-[#CF8772] bg-[#CF8772]/15 px-2 py-0.5 rounded">
                LRV {color.lrv}%
              </span>
            </div>
            <h3 className="text-lg font-bold text-[#3D342C] mt-1">{color.name}</h3>
            <p className="text-xs text-[#6F6357] mt-1 leading-relaxed">{color.description}</p>
          </div>

          {/* Color Codes Grid */}
          <div className="bg-[#FAF7F4] rounded-2xl p-3.5 border border-[#EAE3D5] space-y-2.5 text-xs font-mono">
            <div className="flex items-center justify-between">
              <span className="text-[#8C7B6B]">HEX CODE:</span>
              <button
                onClick={() => handleCopy(color.hex, 'hex')}
                className="flex items-center space-x-1.5 font-bold text-[#3D342C] hover:text-[#CF8772]"
              >
                <span>{color.hex}</span>
                {copiedField === 'hex' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-[#8C7B6B]" />}
              </button>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-[#8C7B6B]">PANTONE:</span>
              <button
                onClick={() => handleCopy(color.pantone, 'pantone')}
                className="flex items-center space-x-1.5 font-bold text-[#3D342C] hover:text-[#CF8772]"
              >
                <span>{color.pantone}</span>
                {copiedField === 'pantone' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-[#8C7B6B]" />}
              </button>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-[#8C7B6B]">RAL REFERENCE:</span>
              <button
                onClick={() => handleCopy(color.ral, 'ral')}
                className="flex items-center space-x-1.5 font-bold text-[#3D342C] hover:text-[#CF8772]"
              >
                <span>{color.ral}</span>
                {copiedField === 'ral' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-[#8C7B6B]" />}
              </button>
            </div>
          </div>

          {/* Texture & Material Specification */}
          <div className="border-t border-[#EFE8DC] pt-3 text-xs space-y-2">
            <div className="flex items-start gap-2">
              <Droplets className="w-4 h-4 text-[#CF8772] shrink-0 mt-0.5" />
              <div>
                <strong className="text-[#3D342C]">Finish & Application: </strong>
                <span className="text-[#6F6357]">{color.finish}</span>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <Sun className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <strong className="text-[#3D342C]">Solar Response: </strong>
                <span className="text-[#6F6357]">
                  Light Reflectance Value of {color.lrv}% balances daylight absorption without harsh optical glare or heat buildup.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
