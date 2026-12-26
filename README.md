# Building Facade Elevation Studio (2026 Architectural Edition)

**Live site:** https://building-facade-elevation-studio.vercel.app

An interactive architectural facade visualization, material specification, and diurnal lighting simulation platform for multi-floor residential buildings. Designed around the 2026 post-minimalist movement—championing tactile warmth, biophilic integration, and circular low-carbon materials over sterile cold grays and stark glass curtain walls.

---

## Architectural Concept & Vertical Rhythm

This project demonstrates a multi-floor residential facade transformation where the **Ground and First Floor design acts as the vertical blueprint** replicated across all upper levels (Levels 2, 3, 4, and the rooftop crown):

### 4-Bay Vertical Blueprint
1. **Bay 1 (Far Left)**: Master residential aperture (1.50m × 1.80m) set within a 150mm deep shadow reveal, framed in slimline champagne bronze aluminum.
2. **Bay 2 (Center-Left Loggia)**: Deep recessed balcony featuring an inverted chevron-patterned extruded terracotta balustrade, integrated self-watering biophilic planters with cascading trailing vines, and warm oak-look soffits.
3. **Bay 3 (Center-Right Anchor)**: Solid masonry load-bearing anchor pillar in breathable creamy ivory mineral stucco, centering a proportioned portrait window.
4. **Bay 4 (Far Right Cantilever)**: Corner balcony with matching terracotta balustrades and an overhead concrete slab eyebrow providing natural solar shading.

### Ground Floor Transformation
- Replaces temporary construction barriers with a board-formed limestone-aggregate concrete plinth (`#D8CEBE`).
- Acoustic double-glazed boutique storefront with champagne bronze mullions (`#7A6453`).
- Fluted vertical timber entrance door and an expressed cast-in-place concrete transfer girder (`#DFD5C6`).

### Biophilic Rooftop Crown
- Open-air rooftop pergola crafted from thermally modified Nordic ash in gentle ochre (`#D1A36B`).
- Structural parapet cornice in pure warm alabaster (`#FAF7F2`) transitioning the facade harmoniously into the sky.

---

## Key Features

### 1. Interactive 1:100 Scale Vector Elevation
- Architectural elevation drawing featuring dimensional reference gridlines, structural level datums (`+0.00m` to `+19.20m`), and bay classification tags.
- Interactive level selection allowing architects, contractors, and clients to inspect floor-by-floor specifications.

### 2. Diurnal Lighting Simulator
Simulate sunlight behavior and material surface interactions throughout the daily solar path:
- **Morning Sun (07:30 AM • 3200K)**: Low-angle eastern sunlight casting crisp 45° diagonal shadows into recessed loggias.
- **Midday Daylight (12:30 PM • 5500K)**: High-altitude solar radiation demonstrating high SRI (84) thermal deflection and balcony overhang shading.
- **Golden Hour (06:15 PM • 2700K)**: Warm raking amber light exciting the natural iron oxide pigments within the terracotta balustrades.
- **Architectural Night (09:30 PM • 2700K Warm LED)**: Fully shielded dark-sky compliant downlights grazing textures and illuminating pedestrian areas without light pollution.

### 3. Master 2026 Color Palette & Surface Schedule
Four curated architectural color schemes complete with exact industry color references:
- **Primary Scheme**: Warm Earth & Terracotta (Creamy Ivory, Soft Terracotta, Gentle Ochre, Champagne Bronze).
- **Alternative Schemes**: Sunlit Ochre & Travertine, Desert Clay & Raw Umber, Olive Biophilia & Warm Sand.
- Exact **HEX**, **Pantone (TCX)**, **RAL**, and **LRV (Light Reflectance Value)** ratings for every tone.
- Modal inspector for one-click color code copying and finish analysis.

### 4. Photorealistic 3D Concept Renders
- Day and twilight architectural perspective renders depicting the realized facade in an urban context.
- Interactive architectural hotspot inspection highlighting loggias, mineral finishes, and ground plinths.

### 5. Architectural Specification & Export Sheet
- Comprehensive floor-by-floor execution schedule.
- Print and PDF-ready formatting for project teams, contractors, and regulatory submissions.
- Clipboard copy tool for quick export into architectural specification dossiers.

### 6. 2026 Sustainability & Material Science Report
- Material breakdown covering hydraulic lime stucco, kiln-fired extruded terracotta, bio-composite timber, and low-carbon concrete.
- Embodied carbon ratings, thermal resilience indices, and Euroclass fire safety certifications.

---

## Master Color Reference Table

| Architectural Role | Material & Color Name | HEX | Pantone Reference | RAL Reference | LRV |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Wall** | Creamy Ivory Mineral Stucco | `#F6F2EB` | 11-0604 TCX Gardenia | RAL 9001 Cremeweiß | 74% |
| **Secondary Trim** | Warm Oat Beige Band | `#E3D7C7` | 13-1008 TCX Bleached Sand | RAL 1015 Hellelfenbein | 58% |
| **Accent Balustrade** | Soft Terracotta Blush | `#CF8772` | 16-1434 TCX Adobe | RAL 3012 Beigerot | 34% |
| **Soffit Recesses** | Gentle Ochre Tint | `#D1A36B` | 15-1049 TCX Amberlight | RAL 1002 Sandgelb | 43% |
| **Window Profiles** | Champagne Warm Bronze | `#7A6453` | 18-1017 TCX Cub | RAL 8025 Blassbraun | 22% |
| **Crown Parapet** | Pure Warm Alabaster | `#FAF7F2` | 11-0601 TCX Bright White | RAL 9010 Reinweiß Warm | 79% |
| **Ground Plinth** | Textured Limestone Concrete | `#D8CEBE` | 14-1108 TCX Fossil | RAL 7032 Kieselgrau Warm | 48% |

---

## Subtle Tonality Gradation (Vertical Perspective)

To prevent visual top-heaviness while maintaining strict uniformity, the facade incorporates subtle optical adjustments across height levels:
- **Ground Floor (Base)**: `#D8CEBE` (LRV 48%) — Deep grounded base creating an architectural anchor.
- **Level 1 (Template)**: `#F6F2EB` (LRV 74%) — Baseline creamy ivory render.
- **Level 2 (+1.5% LRV)**: `#F7F4EE` — Compensates for distance and shadows from lower tiers.
- **Level 3 (+3.0% LRV)**: `#F8F5EF` — Tuned with a warm peach bloom to maintain luminosity.
- **Level 4 & Rooftop Crown**: `#FAF7F2` (LRV 79%) — Luminous warm alabaster meeting the skyline.

---

## Tech Stack

- **Framework**: React 19 + TypeScript
- **Bundler & Dev Server**: Vite
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Animations**: Motion

---

## Getting Started

### Prerequisites
- Node.js 18.x or higher
- npm 9.x or higher

### Installation
```bash
# Clone repository or navigate to workspace directory
git clone <repository-url>
cd <project-folder>

# Install dependencies
npm install
```

### Development
```bash
# Start the local development server on port 3000
npm run dev
```
Open your browser at `http://localhost:3000`.

### Production Build
```bash
# Compile and bundle the application for production
npm run build

# Preview the production build locally
npm run preview
```

### Verification & Linting
```bash
# Run TypeScript compilation and type-check
npm run lint
```

---

## License

Apache-2.0
