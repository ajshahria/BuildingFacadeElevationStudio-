import React, { useState } from 'react';
import { Sun, Moon, Maximize2, Sparkles, CheckCircle2, ShieldAlert } from 'lucide-react';
import dayRender from '../assets/images/facade_render_day_1788447409537.jpg';
import duskRender from '../assets/images/facade_render_dusk_1788447428673.jpg';

export const PhotoRendersView: React.FC = () => {
  const [activeRender, setActiveRender] = useState<'day' | 'dusk'>('day');
  const [activeHotspot, setActiveHotspot] = useState<number | null>(null);

  const hotspots = [
    {
      id: 1,
      title: 'Ground Level Transformation',
      x: '38%',
      y: '82%',
      desc: 'Replaced temporary corrugated construction sheets with board-formed warm architectural concrete, champagne bronze commercial storefronts, and an FSC oak residential portal.'
    },
    {
      id: 2,
      title: 'First Floor Master Template',
      x: '35%',
      y: '62%',
      desc: 'The template origin: deep recessed loggia with custom fluted terracotta chevron balustrade and bio-hydraulic lime mineral stucco (#F6F2EB).'
    },
    {
      id: 3,
      title: 'Vertical Bay Replication (L2 - L4)',
      x: '35%',
      y: '38%',
      desc: 'Upper floors duplicate the exact aperture sizes, window reveals, and balcony positions of Floor 1, establishing calm, harmonious vertical rhythm.'
    },
    {
      id: 4,
      title: 'Cantilevered Corner Balconies',
      x: '78%',
      y: '50%',
      desc: 'Corner projections wrapped in matching natural terracotta pickets with overhead concrete slab eyebrows, providing panoramic light intake.'
    },
    {
      id: 5,
      title: 'Biophilic Roofline Pergola',
      x: '50%',
      y: '14%',
      desc: 'Thermally modified Nordic ash shade pergola in gentle ochre (#D1A36B) with cascading greenery terminating the vertical composition.'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Top Controls & Explanation */}
      <div className="bg-white/85 rounded-2xl p-5 border border-[#E7DFD5] shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-[#CF8772]" />
            <h3 className="text-base font-bold text-[#3D342C]">
              2026 Photorealistic Concept Renders
            </h3>
            <span className="text-xs bg-emerald-100 text-emerald-800 font-semibold px-2 py-0.5 rounded-full">
              Finished Vision
            </span>
          </div>
          <p className="text-xs text-[#7A6C5D] mt-1">
            Visualizing the transformation of the bare reinforced concrete and brick frame into a refined 2026 warm post-minimalist residential landmark.
          </p>
        </div>

        {/* Day / Dusk Lighting Toggle */}
        <div className="flex items-center space-x-1.5 bg-[#FAF6F0] p-1.5 rounded-xl border border-[#E8E0D5]">
          <button
            onClick={() => setActiveRender('day')}
            className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeRender === 'day'
                ? 'bg-white text-[#3D342C] shadow-sm'
                : 'text-[#7A6C5D] hover:text-[#3D342C]'
            }`}
          >
            <Sun className="w-4 h-4 text-amber-500" />
            <span>Golden Daylight (3200K)</span>
          </button>
          <button
            onClick={() => setActiveRender('dusk')}
            className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeRender === 'dusk'
                ? 'bg-[#2A231C] text-white shadow-sm'
                : 'text-[#7A6C5D] hover:text-[#3D342C]'
            }`}
          >
            <Moon className="w-4 h-4 text-amber-300" />
            <span>Twilight & LED Lighting (2700K)</span>
          </button>
        </div>
      </div>

      {/* Main Render Display with Interactive Hotspots */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Render Frame (Col 1-8) */}
        <div className="lg:col-span-8 bg-[#2A231C] rounded-3xl overflow-hidden shadow-xl border border-[#E3D9CC] relative group">
          <img
            src={activeRender === 'day' ? dayRender : duskRender}
            alt={`Finished building facade render during ${activeRender}`}
            className="w-full h-auto max-h-[750px] object-cover mx-auto transition-opacity duration-500"
            referrerPolicy="no-referrer"
          />

          {/* Time badge overlay */}
          <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md text-white px-3 py-1.5 rounded-xl text-xs font-mono font-medium flex items-center space-x-2">
            {activeRender === 'day' ? (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-400" />
                <span>07:30 AM Golden Sunlight • Soft Terracotta Glow</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-amber-300" />
                <span>09:30 PM Architectural Twilight • 2700K Soffit LEDs</span>
              </>
            )}
          </div>

          {/* Interactive Hotspot Pins */}
          {hotspots.map((spot) => (
            <button
              key={spot.id}
              onClick={() => setActiveHotspot(activeHotspot === spot.id ? null : spot.id)}
              style={{ left: spot.x, top: spot.y }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs shadow-lg transition-all ${
                activeHotspot === spot.id
                  ? 'bg-[#CF8772] text-white scale-125 ring-4 ring-white/80 z-30'
                  : 'bg-white/90 text-[#3D342C] hover:scale-110 hover:bg-[#FAF6F0] z-20'
              }`}
              title={spot.title}
            >
              {spot.id}
            </button>
          ))}

          {/* Active Hotspot Modal Overlay on mobile or bottom overlay */}
          {activeHotspot && (
            <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-[#CF8772]/40 shadow-2xl z-30 animate-fade-in text-[#3D342C]">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold uppercase tracking-wider text-[#CF8772]">
                  Architectural Detail #{activeHotspot}
                </span>
                <button
                  onClick={() => setActiveHotspot(null)}
                  className="text-xs text-[#8C7B6B] hover:text-[#3D342C] font-semibold"
                >
                  ✕ Close
                </button>
              </div>
              <h4 className="text-sm font-bold text-[#3D342C]">
                {hotspots.find((h) => h.id === activeHotspot)?.title}
              </h4>
              <p className="text-xs text-[#6F6357] mt-1">
                {hotspots.find((h) => h.id === activeHotspot)?.desc}
              </p>
            </div>
          )}
        </div>

        {/* Hotspots Sidebar & Architectural Transformation Dossier (Col 9-12) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white/85 rounded-2xl p-5 border border-[#E7DFD5] shadow-sm">
            <h4 className="text-sm font-bold text-[#3D342C] uppercase tracking-wider mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#CF8772]" />
              Architectural Key Details
            </h4>
            <p className="text-xs text-[#7A6C5D] mb-4">
              Click any detail below to locate on the high-resolution render:
            </p>

            <div className="space-y-2.5">
              {hotspots.map((spot) => {
                const isActive = activeHotspot === spot.id;
                return (
                  <div
                    key={spot.id}
                    onClick={() => setActiveHotspot(spot.id)}
                    className={`p-3 rounded-xl border text-left cursor-pointer transition-all ${
                      isActive
                        ? 'bg-[#FAF6F0] border-[#CF8772] shadow-sm ring-1 ring-[#CF8772]/40'
                        : 'bg-white border-[#E8E0D5] hover:bg-[#FCFAF7]'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <span
                        className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                          isActive
                            ? 'bg-[#CF8772] text-white'
                            : 'bg-[#EFE9DF] text-[#6F6357]'
                        }`}
                      >
                        {spot.id}
                      </span>
                      <h5 className="text-xs font-bold text-[#3D342C]">{spot.title}</h5>
                    </div>
                    <p className="text-xs text-[#6F6357] mt-1.5 pl-7">{spot.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 2026 Lighting Interaction Summary Card */}
          <div className="bg-[#FAF7F2] rounded-2xl p-5 border border-[#E3D9CC]">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#CF8772] mb-1">
              Lighting Physics & Material Interaction
            </h4>
            <ul className="text-xs text-[#5D5246] space-y-2 mt-2">
              <li className="flex items-start gap-1.5">
                <span className="text-[#CF8772] font-bold">•</span>
                <span>
                  <strong>Creamy Ivory Stucco (LRV 74):</strong> High daylight bounce without glare; reduces internal cooling loads by reflecting 74% of incident infrared solar radiation.
                </span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-[#CF8772] font-bold">•</span>
                <span>
                  <strong>Fluted Terracotta (LRV 34):</strong> Micro-ribbed profiles cast linear shadows during midday, deepening to an ember-like glow at sunset.
                </span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-[#CF8772] font-bold">•</span>
                <span>
                  <strong>2700K Architectural Downlights:</strong> Grazes the vertical textures downward, eliminating sky glow to safeguard urban biodiversity.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
