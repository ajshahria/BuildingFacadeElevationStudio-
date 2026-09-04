import React from 'react';
import { SUSTAINABILITY_AND_TREND_NOTES, MATERIAL_SPECS } from '../data/facadeData';
import {
  Sparkles,
  Heart,
  Leaf,
  Recycle,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  ThermometerSnowflake,
  Sun
} from 'lucide-react';

export const SustainabilityReport: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Hero Manifesto Banner */}
      <div className="bg-gradient-to-r from-[#FAF7F2] to-[#F5ECE1] rounded-3xl p-6 sm:p-10 border border-[#E7DFD5] shadow-sm">
        <div className="max-w-3xl">
          <div className="flex items-center space-x-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#CF8772] bg-[#CF8772]/15 px-3 py-1 rounded-full">
              2026 Architectural Forecast Dossier
            </span>
            <span className="text-xs text-[#8C7B6B]">Post-Minimalism & Biophilic Resilience</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#3D342C] tracking-tight font-serif mt-3">
            Why Warm Earth & Repetitive Rhythm Define Architecture in 2026
          </h2>
          <p className="text-sm sm:text-base text-[#6F6357] mt-3 leading-relaxed">
            The era of sterile glass towers, icy cool grays, and harsh stark whites has reached its biological expiration. Urban inhabitants are seeking architecture that restores the nervous system, celebrates tactile craftsmanship, and respects planetary boundaries.
          </p>
        </div>
      </div>

      {/* 3 Core Pillars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Pillar 1: Post-Minimalism */}
        <div className="bg-white/90 rounded-2xl p-6 border border-[#E7DFD5] shadow-sm flex flex-col justify-between">
          <div>
            <div className="w-10 h-10 rounded-xl bg-[#CF8772]/15 text-[#CF8772] flex items-center justify-center mb-4">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-[#3D342C]">
              {SUSTAINABILITY_AND_TREND_NOTES.postMinimalism2026.title}
            </h3>
            <p className="text-xs text-[#6F6357] mt-2 leading-relaxed">
              {SUSTAINABILITY_AND_TREND_NOTES.postMinimalism2026.summary}
            </p>
          </div>
          <div className="mt-4 pt-4 border-t border-[#EFE8DC] space-y-2">
            {SUSTAINABILITY_AND_TREND_NOTES.postMinimalism2026.keyPoints.map((point, idx) => (
              <div key={idx} className="flex items-start space-x-2 text-xs text-[#5D5246]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#CF8772] shrink-0 mt-0.5" />
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Pillar 2: Wellness & Biophilia */}
        <div className="bg-white/90 rounded-2xl p-6 border border-[#E7DFD5] shadow-sm flex flex-col justify-between">
          <div>
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-4">
              <Heart className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-[#3D342C]">
              {SUSTAINABILITY_AND_TREND_NOTES.wellnessBiophilia.title}
            </h3>
            <p className="text-xs text-[#6F6357] mt-2 leading-relaxed">
              {SUSTAINABILITY_AND_TREND_NOTES.wellnessBiophilia.summary}
            </p>
          </div>
          <div className="mt-4 pt-4 border-t border-[#EFE8DC] space-y-2">
            {SUSTAINABILITY_AND_TREND_NOTES.wellnessBiophilia.keyPoints.map((point, idx) => (
              <div key={idx} className="flex items-start space-x-2 text-xs text-[#5D5246]">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Pillar 3: Circular Low-Carbon Materials */}
        <div className="bg-white/90 rounded-2xl p-6 border border-[#E7DFD5] shadow-sm flex flex-col justify-between">
          <div>
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center mb-4">
              <Leaf className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-[#3D342C]">
              {SUSTAINABILITY_AND_TREND_NOTES.sustainableMaterials.title}
            </h3>
            <p className="text-xs text-[#6F6357] mt-2 leading-relaxed">
              {SUSTAINABILITY_AND_TREND_NOTES.sustainableMaterials.summary}
            </p>
          </div>
          <div className="mt-4 pt-4 border-t border-[#EFE8DC] space-y-2">
            {SUSTAINABILITY_AND_TREND_NOTES.sustainableMaterials.keyPoints.map((point, idx) => (
              <div key={idx} className="flex items-start space-x-2 text-xs text-[#5D5246]">
                <CheckCircle2 className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Comparative Matrix: 2018-2022 vs 2026 Trend Evolution */}
      <div className="bg-white/90 rounded-3xl p-6 sm:p-8 border border-[#E7DFD5] shadow-sm">
        <h3 className="text-base font-bold text-[#3D342C] uppercase tracking-wider mb-4 flex items-center gap-2">
          <Recycle className="w-4 h-4 text-[#CF8772]" />
          Architectural Paradigm Shift: Past Decades vs. 2026 Standard
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-[#E3D9CC] text-[#8C7B6B] uppercase font-mono">
                <th className="py-3 px-4">Design Dimension</th>
                <th className="py-3 px-4 text-rose-900 bg-rose-50/50 rounded-tl-xl">
                  2018-2022 (Sterile Minimalism)
                </th>
                <th className="py-3 px-4 text-emerald-900 bg-emerald-50/50 rounded-tr-xl font-bold">
                  2026 Projected Standard (Warm Biophilia)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFE8DC]">
              <tr>
                <td className="py-3.5 px-4 font-semibold text-[#3D342C]">Color Palette</td>
                <td className="py-3.5 px-4 text-[#7A6C5D] bg-rose-50/30">
                  <div className="flex items-center space-x-1.5">
                    <XCircle className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                    <span>Cool battleship grays (RAL 7016), stark clinic whites, cold tinted glass</span>
                  </div>
                </td>
                <td className="py-3.5 px-4 text-[#3D342C] bg-emerald-50/30 font-medium">
                  <div className="flex items-center space-x-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Creamy ivory, warm beige, soft terracotta, gentle ochre, brushed champagne</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-semibold text-[#3D342C]">Surface Tactility</td>
                <td className="py-3.5 px-4 text-[#7A6C5D] bg-rose-50/30">
                  <div className="flex items-center space-x-1.5">
                    <XCircle className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                    <span>Smooth sterile aluminum composite panels (ACP), flat synthetic sealants</span>
                  </div>
                </td>
                <td className="py-3.5 px-4 text-[#3D342C] bg-emerald-50/30 font-medium">
                  <div className="flex items-center space-x-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Hydraulic lime mineral plaster, fluted kiln-fired clay, board-formed concrete</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-semibold text-[#3D342C]">Vertical Rhythm</td>
                <td className="py-3.5 px-4 text-[#7A6C5D] bg-rose-50/30">
                  <div className="flex items-center space-x-1.5">
                    <XCircle className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                    <span>Chaotic "randomized" window scatter causing visual anxiety and disorientation</span>
                  </div>
                </td>
                <td className="py-3.5 px-4 text-[#3D342C] bg-emerald-50/30 font-medium">
                  <div className="flex items-center space-x-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Disciplined template repetition creating harmonious, grounding neurological calm</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-semibold text-[#3D342C]">Thermal Resilience</td>
                <td className="py-3.5 px-4 text-[#7A6C5D] bg-rose-50/30">
                  <div className="flex items-center space-x-1.5">
                    <XCircle className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                    <span>Dark gray heat-trapping surfaces driving Urban Heat Islands and AC loads</span>
                  </div>
                </td>
                <td className="py-3.5 px-4 text-[#3D342C] bg-emerald-50/30 font-medium">
                  <div className="flex items-center space-x-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>High Solar Reflectance (SRI 84) creamy mineral stucco + ventilated clay cavity</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-semibold text-[#3D342C]">Nighttime Lighting</td>
                <td className="py-3.5 px-4 text-[#7A6C5D] bg-rose-50/30">
                  <div className="flex items-center space-x-1.5">
                    <XCircle className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                    <span>Aggressive cool white (5000K) LED spotlights polluting night sky</span>
                  </div>
                </td>
                <td className="py-3.5 px-4 text-[#3D342C] bg-emerald-50/30 font-medium">
                  <div className="flex items-center space-x-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Shielded 2700K warm downlights preserving human circadian rhythm and dark skies</span>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Material Specification Cards */}
      <div className="space-y-4">
        <h3 className="text-base font-bold text-[#3D342C] uppercase tracking-wider flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#CF8772]" />
          2026 Sustainable Facade Material Specifications
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {MATERIAL_SPECS.map((mat, i) => (
            <div
              key={i}
              className="bg-white/90 rounded-2xl p-5 border border-[#E7DFD5] shadow-xs flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-mono uppercase text-[#CF8772] font-bold">
                  {mat.category.replace('_', ' ')}
                </span>
                <h4 className="text-sm font-bold text-[#3D342C] mt-1">{mat.name}</h4>
                <p className="text-xs text-[#6F6357] mt-1.5 leading-relaxed">
                  <strong>Texture:</strong> {mat.texture}
                </p>
                <p className="text-xs text-[#6F6357] mt-1 leading-relaxed">
                  <strong>Composition:</strong> {mat.composition}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#EFE8DC] text-[11px] space-y-1.5">
                <div className="flex items-start justify-between">
                  <span className="text-[#8C7B6B]">Embodied Carbon:</span>
                  <span className="font-semibold text-[#3D342C] text-right">{mat.embodiedCarbon}</span>
                </div>
                <div className="flex items-start justify-between">
                  <span className="text-[#8C7B6B]">Thermal Action:</span>
                  <span className="font-semibold text-emerald-800 text-right">
                    {mat.thermalPerformance}
                  </span>
                </div>
                <div className="flex items-start justify-between">
                  <span className="text-[#8C7B6B]">Design Life:</span>
                  <span className="font-semibold text-[#CF8772] text-right">
                    {mat.maintenanceLife}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
