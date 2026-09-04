import React, { useState } from 'react';
import { X, Printer, Copy, Check, FileCheck, Building2 } from 'lucide-react';
import { FLOOR_SPECIFICATIONS, PALETTES, MATERIAL_SPECS } from '../data/facadeData';

interface ExportSpecModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ExportSpecModal: React.FC<ExportSpecModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const mainPalette = PALETTES[0];

  const handlePrint = () => {
    window.print();
  };

  const handleCopyText = () => {
    let specText = `ARCHITECTURAL FACADE ELEVATION & FINISH SCHEDULE (2026 SPECIFICATION)\n`;
    specText += `========================================================================\n\n`;
    specText += `PROJECT ARCHETYPE: Multi-Floor Residential Building Facade (5 Floors + Roofline)\n`;
    specText += `TEMPLATE RULE: Ground/First floor front design serves as vertical blueprint for all upper tiers.\n`;
    specText += `AESTHETIC PARADIGM: 2026 Post-Minimalist Warmth, Biophilic Terracotta & Mineral Lime Render.\n\n`;
    specText += `MASTER PALETTE CODES:\n`;
    specText += `- Primary Facade Wall: ${mainPalette.primaryWall.name} (${mainPalette.primaryWall.hex} / ${mainPalette.primaryWall.pantone} / ${mainPalette.primaryWall.ral})\n`;
    specText += `- Secondary Trim / Bands: ${mainPalette.secondaryTrim.name} (${mainPalette.secondaryTrim.hex} / ${mainPalette.secondaryTrim.pantone} / ${mainPalette.secondaryTrim.ral})\n`;
    specText += `- Accent Balcony Railing: ${mainPalette.accentTerracotta.name} (${mainPalette.accentTerracotta.hex} / ${mainPalette.accentTerracotta.pantone} / ${mainPalette.accentTerracotta.ral})\n`;
    specText += `- Gentle Ochre Soffits: ${mainPalette.gentleOchre.name} (${mainPalette.gentleOchre.hex} / ${mainPalette.gentleOchre.pantone} / ${mainPalette.gentleOchre.ral})\n`;
    specText += `- Window & Door Profiles: ${mainPalette.warmOakBronze.name} (${mainPalette.warmOakBronze.hex} / ${mainPalette.warmOakBronze.pantone} / ${mainPalette.warmOakBronze.ral})\n`;
    specText += `- Ground Plinth Base: ${mainPalette.groundBase.name} (${mainPalette.groundBase.hex} / ${mainPalette.groundBase.pantone} / ${mainPalette.groundBase.ral})\n\n`;
    specText += `FLOOR-BY-FLOOR BREAKDOWN:\n`;

    FLOOR_SPECIFICATIONS.forEach((f) => {
      specText += `------------------------------------------------------------------------\n`;
      specText += `LEVEL: ${f.floorTitle} (${f.elevationHeight})\n`;
      specText += `Role: ${f.roleDescription}\n`;
      specText += `Tone Gradation: ${f.subtleVariationNotes}\n`;
      specText += `Primary Wall: ${f.colors.primaryWall.name} [${f.colors.primaryWall.hex}, LRV ${f.colors.primaryWall.lrv}]\n`;
      specText += `Secondary Trim: ${f.colors.secondaryTrim.name} [${f.colors.secondaryTrim.hex}]\n`;
      specText += `Accent Feature: ${f.colors.accentFeature.name} [${f.colors.accentFeature.hex}]\n`;
      specText += `Lighting Performance (Day): ${f.lightingResponse.midday}\n`;
      specText += `Lighting Performance (Night): ${f.lightingResponse.nightArtificial}\n`;
      specText += `Bay 1: ${f.architecturalElements.bay1Left}\n`;
      specText += `Bay 2: ${f.architecturalElements.bay2RecessedBalcony}\n`;
      specText += `Bay 3: ${f.architecturalElements.bay3CenterMasonry}\n`;
      specText += `Bay 4: ${f.architecturalElements.bay4CornerBalcony}\n\n`;
    });

    navigator.clipboard.writeText(specText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-[#E3D9CC]">
        {/* Modal Header */}
        <div className="p-6 border-b border-[#EAE3D5] flex items-center justify-between bg-[#FAF7F4] rounded-t-3xl">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-[#CF8772] text-white flex items-center justify-center">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#3D342C] font-serif">
                Architectural Specification Sheet
              </h3>
              <p className="text-xs text-[#7A6C5D]">
                Official 2026 Facade Color, Material & Lighting Schedule
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleCopyText}
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border border-[#E3D9CC] bg-white text-[#3D342C] hover:bg-[#FAF7F4] shadow-xs"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Copied Text</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Schedule</span>
                </>
              )}
            </button>

            <button
              onClick={handlePrint}
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-medium bg-[#3D342C] text-white hover:bg-[#2A231C] shadow-xs"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / PDF</span>
            </button>

            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full flex items-center justify-center text-[#8C7B6B] hover:text-[#3D342C] hover:bg-[#EFE8DC]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Content Scroll Area */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6 text-[#3D342C] font-sans">
          {/* Executive Summary */}
          <div className="bg-[#FAF7F2] p-5 rounded-2xl border border-[#E8E0D5]">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#CF8772] mb-1">
              Design Philosophy & 2026 Architectural Intent
            </h4>
            <p className="text-xs leading-relaxed text-[#5D5246]">
              This specification provides an integrated facade execution for a multi-floor building. The ground and first residential floor establish the architectural template—featuring a 4-bay rhythm (left window, recessed chevron loggia, solid masonry anchor, and cantilevered corner balcony)—which is replicated across every upper tier to achieve vertical serenity. The warm palette pairs breathable creamy ivory mineral stucco with soft terracotta clay balustrades, gentle ochre soffits, and textured board-formed concrete.
            </p>
          </div>

          {/* Master Color Schedule Table */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#3D342C] mb-3">
              Master Facade Color Schedule
            </h4>
            <div className="border border-[#E3D9CC] rounded-xl overflow-hidden">
              <table className="w-full text-xs text-left">
                <thead className="bg-[#FAF7F4] text-[#8C7B6B] font-mono border-b border-[#E3D9CC]">
                  <tr>
                    <th className="p-2.5">Role</th>
                    <th className="p-2.5">Material & Name</th>
                    <th className="p-2.5">HEX</th>
                    <th className="p-2.5">Pantone</th>
                    <th className="p-2.5">RAL</th>
                    <th className="p-2.5">LRV</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFE8DC]">
                  <tr>
                    <td className="p-2.5 font-bold text-[#3D342C]">Primary Facade</td>
                    <td className="p-2.5 flex items-center gap-2">
                      <div className="w-3.5 h-3.5 rounded border" style={{ backgroundColor: mainPalette.primaryWall.hex }} />
                      <span>{mainPalette.primaryWall.name}</span>
                    </td>
                    <td className="p-2.5 font-mono">{mainPalette.primaryWall.hex}</td>
                    <td className="p-2.5 font-mono">{mainPalette.primaryWall.pantone}</td>
                    <td className="p-2.5 font-mono">{mainPalette.primaryWall.ral}</td>
                    <td className="p-2.5 font-semibold text-[#CF8772]">{mainPalette.primaryWall.lrv}%</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold text-[#3D342C]">Secondary Trim</td>
                    <td className="p-2.5 flex items-center gap-2">
                      <div className="w-3.5 h-3.5 rounded border" style={{ backgroundColor: mainPalette.secondaryTrim.hex }} />
                      <span>{mainPalette.secondaryTrim.name}</span>
                    </td>
                    <td className="p-2.5 font-mono">{mainPalette.secondaryTrim.hex}</td>
                    <td className="p-2.5 font-mono">{mainPalette.secondaryTrim.pantone}</td>
                    <td className="p-2.5 font-mono">{mainPalette.secondaryTrim.ral}</td>
                    <td className="p-2.5 font-semibold text-[#CF8772]">{mainPalette.secondaryTrim.lrv}%</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold text-[#3D342C]">Accent Balcony</td>
                    <td className="p-2.5 flex items-center gap-2">
                      <div className="w-3.5 h-3.5 rounded border" style={{ backgroundColor: mainPalette.accentTerracotta.hex }} />
                      <span>{mainPalette.accentTerracotta.name}</span>
                    </td>
                    <td className="p-2.5 font-mono">{mainPalette.accentTerracotta.hex}</td>
                    <td className="p-2.5 font-mono">{mainPalette.accentTerracotta.pantone}</td>
                    <td className="p-2.5 font-mono">{mainPalette.accentTerracotta.ral}</td>
                    <td className="p-2.5 font-semibold text-[#CF8772]">{mainPalette.accentTerracotta.lrv}%</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold text-[#3D342C]">Soffit Recesses</td>
                    <td className="p-2.5 flex items-center gap-2">
                      <div className="w-3.5 h-3.5 rounded border" style={{ backgroundColor: mainPalette.gentleOchre.hex }} />
                      <span>{mainPalette.gentleOchre.name}</span>
                    </td>
                    <td className="p-2.5 font-mono">{mainPalette.gentleOchre.hex}</td>
                    <td className="p-2.5 font-mono">{mainPalette.gentleOchre.pantone}</td>
                    <td className="p-2.5 font-mono">{mainPalette.gentleOchre.ral}</td>
                    <td className="p-2.5 font-semibold text-[#CF8772]">{mainPalette.gentleOchre.lrv}%</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold text-[#3D342C]">Window Profiles</td>
                    <td className="p-2.5 flex items-center gap-2">
                      <div className="w-3.5 h-3.5 rounded border" style={{ backgroundColor: mainPalette.warmOakBronze.hex }} />
                      <span>{mainPalette.warmOakBronze.name}</span>
                    </td>
                    <td className="p-2.5 font-mono">{mainPalette.warmOakBronze.hex}</td>
                    <td className="p-2.5 font-mono">{mainPalette.warmOakBronze.pantone}</td>
                    <td className="p-2.5 font-mono">{mainPalette.warmOakBronze.ral}</td>
                    <td className="p-2.5 font-semibold text-[#CF8772]">{mainPalette.warmOakBronze.lrv}%</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold text-[#3D342C]">Ground Plinth</td>
                    <td className="p-2.5 flex items-center gap-2">
                      <div className="w-3.5 h-3.5 rounded border" style={{ backgroundColor: mainPalette.groundBase.hex }} />
                      <span>{mainPalette.groundBase.name}</span>
                    </td>
                    <td className="p-2.5 font-mono">{mainPalette.groundBase.hex}</td>
                    <td className="p-2.5 font-mono">{mainPalette.groundBase.pantone}</td>
                    <td className="p-2.5 font-mono">{mainPalette.groundBase.ral}</td>
                    <td className="p-2.5 font-semibold text-[#CF8772]">{mainPalette.groundBase.lrv}%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Floor-by-Floor Specifications Breakdown */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#3D342C]">
              Floor-by-Floor Execution Schedule
            </h4>
            {FLOOR_SPECIFICATIONS.map((f) => (
              <div key={f.floorNumber} className="border border-[#E3D9CC] rounded-xl p-4 bg-[#FAF7F4] text-xs">
                <div className="flex items-center justify-between font-bold text-[#3D342C] mb-1">
                  <span>
                    Level {f.floorNumber}: {f.floorTitle} ({f.elevationHeight})
                  </span>
                  {f.isTemplate && (
                    <span className="text-[10px] text-white bg-[#CF8772] px-2 py-0.5 rounded font-mono">
                      MASTER TEMPLATE
                    </span>
                  )}
                </div>
                <p className="text-[#6F6357] mb-2 leading-relaxed">{f.roleDescription}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-[#5D5246] bg-white p-2.5 rounded-lg border border-[#EAE3D5]">
                  <div>
                    <strong>Subtle Tone Gradation:</strong> {f.subtleVariationNotes}
                  </div>
                  <div>
                    <strong>Night LED Interaction:</strong> {f.lightingResponse.nightArtificial}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Environmental Compliance Sign-off */}
          <div className="border-t border-[#EAE3D5] pt-4 text-[11px] text-[#8C7B6B] flex items-center justify-between">
            <span>Certification: 2026 Biophilic & High Solar Reflectance (SRI 84) Standard</span>
            <span>Document ID: SPEC-2026-FACADE-0042</span>
          </div>
        </div>
      </div>
    </div>
  );
};
