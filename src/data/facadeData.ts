import { FloorDesignSpec, PaletteTheme, MaterialSpec } from '../types';

export const PALETTES: PaletteTheme[] = [
  {
    id: 'biophilic-warm-earth',
    name: '2026 Biophilic Warm Earth (Primary Proposal)',
    subtitle: 'Soft Terracotta, Warm Beige, Creamy Ivory & Gentle Ochre',
    description:
      'Curated specifically for the 2026 post-minimalist aesthetic. Emphasizes restorative warmth, low-carbon mineral plasters, sun-baked clay, and soft biophilic hues that eliminate the clinical chill of gray modernist facades.',
    primaryWall: {
      name: 'Creamy Ivory Stucco',
      hex: '#F6F2EB',
      pantone: 'PANTONE 11-0604 TCX Gardenia',
      ral: 'RAL 9001 Cremeweiß',
      role: 'primary',
      lrv: 74,
      finish: 'Fine mineral lime float finish, breathable and matte',
      description: 'High solar-reflectance base facade that softens glare while maintaining luminous daylight bounce.'
    },
    secondaryTrim: {
      name: 'Warm Oat Beige',
      hex: '#E3D7C7',
      pantone: 'PANTONE 13-1008 TCX Bleached Sand',
      ral: 'RAL 1015 Hellelfenbein',
      role: 'secondary',
      lrv: 58,
      finish: 'Honed architectural stone & recessed reveal profile',
      description: 'Provides gentle contrast for horizontal floor slab stringcourses and structural column reveals.'
    },
    accentTerracotta: {
      name: 'Soft Terracotta Blush',
      hex: '#CF8772',
      pantone: 'PANTONE 16-1434 TCX Adobe',
      ral: 'RAL 3012 Beigerot',
      role: 'accent',
      lrv: 34,
      finish: 'Extruded natural terracotta clay with subtle fluting',
      description: 'Applied to balcony chevron balustrades and cantilevered railings to anchor vertical rhythm with natural warmth.'
    },
    gentleOchre: {
      name: 'Gentle Ochre Tint',
      hex: '#D1A36B',
      pantone: 'PANTONE 15-1049 TCX Amberlight',
      ral: 'RAL 1002 Sandgelb',
      role: 'accent',
      lrv: 43,
      finish: 'Satin micro-textured mineral wash',
      description: 'Used for window lintel soffits and balcony ceiling recesses to bounce warm golden ambient light inward.'
    },
    creamyIvory: {
      name: 'Pure Warm Alabaster',
      hex: '#FCF9F3',
      pantone: 'PANTONE 11-0601 TCX Bright White Warm',
      ral: 'RAL 9010 Reinweiß (Warm)',
      role: 'primary',
      lrv: 82,
      finish: 'Smooth scraped lime plaster',
      description: 'Highlights window jamb reveals and crown parapet coping to define crisp architectural silhouettes.'
    },
    warmOakBronze: {
      name: 'Champagne Warm Bronze',
      hex: '#7A6453',
      pantone: 'PANTONE 18-1017 TCX Cub',
      ral: 'RAL 8025 Blassbraun',
      role: 'secondary',
      lrv: 22,
      finish: 'Anodized brushed architectural aluminum',
      description: 'Ultra-slim thermally broken window frames and balcony edge trims providing refined tailored definition.'
    },
    groundBase: {
      name: 'Textured Warm Limestone Concrete',
      hex: '#D8CEBE',
      pantone: 'PANTONE 14-1108 TCX Fossil',
      ral: 'RAL 7032 Kieselgrau Warm',
      role: 'base',
      lrv: 48,
      finish: 'Board-formed exposed aggregate with micro-bush-hammered finish',
      description: 'Pedestrian street-level base offering tactile durability, visual mass, and an organic connection to the ground.'
    }
  },
  {
    id: 'mediterranean-mineral',
    name: 'Mediterranean Mineral & Sunlit Clay',
    subtitle: 'Tuscan Sienese Earth, Muted Peach & Lime Wash',
    description:
      'Inspired by timeless southern European earth architecture, modernised with razor-sharp 2026 lines and bioclimatic thermal performance.',
    primaryWall: {
      name: 'Warm Linen Mineral Wash',
      hex: '#EFE9DE',
      pantone: 'PANTONE 12-0804 TCX Cloud Dancer',
      ral: 'RAL 9002 Grauweiß Warm',
      role: 'primary',
      lrv: 72,
      finish: 'Silicate mineral facade coating',
      description: 'Breathable lime base that resists fungal growth and develops an authentic architectural patina.'
    },
    secondaryTrim: {
      name: 'Muted Sun-Baked Sand',
      hex: '#D7C4B0',
      pantone: 'PANTONE 14-1212 TCX Chinchilla',
      ral: 'RAL 1019 Graubeige',
      role: 'secondary',
      lrv: 52,
      finish: 'Fine textured sandstone cladding',
      description: 'Delineates structural floor bands and creates unified continuous lintels.'
    },
    accentTerracotta: {
      name: 'Warm Tuscan Terracotta',
      hex: '#C07860',
      pantone: 'PANTONE 17-1436 TCX Raw Sienna',
      ral: 'RAL 3014 Altrosa Warm',
      role: 'accent',
      lrv: 28,
      finish: 'Natural unglazed kiln-fired clay',
      description: 'Emphasizes balcony screens, creating rich shadow play during low sun angles.'
    },
    gentleOchre: {
      name: 'Toasted Sienese Ochre',
      hex: '#C69458',
      pantone: 'PANTONE 16-1144 TCX Prairie Sand',
      ral: 'RAL 1024 Ockergelb',
      role: 'accent',
      lrv: 38,
      finish: 'Matte thermal powder coat',
      description: 'Adds an artisanal depth to decorative metalwork and balcony underside lighting coves.'
    },
    creamyIvory: {
      name: 'Soft Roman Travertine',
      hex: '#F9F5EC',
      pantone: 'PANTONE 11-0606 TCX Pristine',
      ral: 'RAL 9001',
      role: 'primary',
      lrv: 78,
      finish: 'Porous cross-cut mineral surface',
      description: 'Applied to window surround liners and balcony reveals.'
    },
    warmOakBronze: {
      name: 'Smoked Walnut Composite',
      hex: '#6A5647',
      pantone: 'PANTONE 19-1220 TCX Cappuccino',
      ral: 'RAL 8019 Graubraun Warm',
      role: 'secondary',
      lrv: 18,
      finish: 'Thermo-treated bio-composite slats',
      description: 'Warm, low-maintenance wood-look accents on entrance doors and window frames.'
    },
    groundBase: {
      name: 'Earth-Tamped Architectural Stone',
      hex: '#CFBEAA',
      pantone: 'PANTONE 15-1214 TCX Warm Sand',
      ral: 'RAL 1019',
      role: 'base',
      lrv: 44,
      finish: 'Textured fluted concrete plinth',
      description: 'Solid foundation stone aesthetic anchoring the commercial base to the sidewalk.'
    }
  },
  {
    id: 'scandi-warm-minimalism',
    name: 'Nordic Warmth & Amber Wood',
    subtitle: 'Creamy Oat, Muted Peach & Honey Amber Accents',
    description:
      'A serene, wellness-driven interpretation pairing light creamy off-whites with honeyed Nordic ash and soft peach reflections.',
    primaryWall: {
      name: 'Warm Oat Plaster',
      hex: '#F4EFE6',
      pantone: 'PANTONE 12-0710 TCX Panna Cotta',
      ral: 'RAL 9003 Warm Tint',
      role: 'primary',
      lrv: 76,
      finish: 'Fine quartz textured render',
      description: 'High-diffusivity wall surface providing visual calm and light amplification.'
    },
    secondaryTrim: {
      name: 'Muted Cashmere',
      hex: '#DED5C6',
      pantone: 'PANTONE 13-1006 TCX Crème Brûlée',
      ral: 'RAL 1013 Perlweiß',
      role: 'secondary',
      lrv: 60,
      finish: 'Matte composite stone band',
      description: 'Minimalist horizontal floor dividers celebrating visual restraint.'
    },
    accentTerracotta: {
      name: 'Muted Rose Terracotta',
      hex: '#C88574',
      pantone: 'PANTONE 16-1422 TCX Cedar Wood',
      ral: 'RAL 3012',
      role: 'accent',
      lrv: 32,
      finish: 'Satin terracotta baguettes',
      description: 'Linear vertical slats on balconies bringing organic warmth.'
    },
    gentleOchre: {
      name: 'Honey Amber Glaze',
      hex: '#D8A869',
      pantone: 'PANTONE 15-1040 TCX Nugget',
      ral: 'RAL 1017 Safrangelb Warm',
      role: 'accent',
      lrv: 46,
      finish: 'Translucent bio-oil timber finish',
      description: 'Golden timber under-soffits that glow warmly when bathed in ambient sky light.'
    },
    creamyIvory: {
      name: 'Pure Oat Cream',
      hex: '#FAF7F0',
      pantone: 'PANTONE 11-0104 TCX Coconut Milk',
      ral: 'RAL 9001',
      role: 'primary',
      lrv: 80,
      finish: 'Matte smooth mineral coat',
      description: 'Reflective envelope finish maximizing natural daylight intake.'
    },
    warmOakBronze: {
      name: 'Natural Honey Teak',
      hex: '#8C6C4E',
      pantone: 'PANTONE 17-1040 TCX Aztec Gold',
      ral: 'RAL 8001 Ockerbraun',
      role: 'secondary',
      lrv: 26,
      finish: 'FSC-certified thermally modified timber',
      description: 'Rich organic window jambs that soften the window boundary.'
    },
    groundBase: {
      name: 'Nordic Granite aggregate concrete',
      hex: '#D3C7B5',
      pantone: 'PANTONE 14-1107 TCX Oyster',
      ral: 'RAL 7044 Seidengrau Warm',
      role: 'base',
      lrv: 46,
      finish: 'Honed terrazzo concrete finish',
      description: 'Durable urban threshold connecting pedestrian public realm to residential sanctuary.'
    }
  }
];

export const MATERIAL_SPECS: MaterialSpec[] = [
  {
    name: 'Bio-Lime Mineral Float Stucco',
    category: 'rendered_stucco',
    composition: 'Natural hydraulic lime (NHL 3.5), recycled marble aggregate, mineral iron oxide pigments',
    texture: '0.8mm velvety fine float with subtle hand-troweled micro-depth',
    sustainability: 'Carbon-negative curing (absorbs CO₂ as it carbonates), zero VOC, 100% biodegradable',
    embodiedCarbon: '0.12 kg CO₂e / m² (70% lower than standard Portland cement renders)',
    thermalPerformance: 'High thermal mass damping, vapor-permeable μ=10 (eliminates condensation & mold)',
    maintenanceLife: '40+ year lifecycle; self-healing micro-fissures via autogenous lime crystallization'
  },
  {
    name: 'Extruded Terracotta Rainscreen & Balusters',
    category: 'terracotta',
    composition: '100% natural kiln-fired regional alluvial clay with fine grog inclusions',
    texture: 'Dry-pressed matte terracotta with micro-ribbed fluting (linear shadow texture)',
    sustainability: 'Non-combustible (A1 fire rating), 100% recyclable, circular cradle-to-cradle certified',
    embodiedCarbon: '0.45 kg CO₂e / kg (local solar kiln firing, zero synthetic glazes)',
    thermalPerformance: 'Back-ventilated cavity prevents thermal bridging and shields masonry from direct solar gain',
    maintenanceLife: '75+ year zero-maintenance lifespan; color never fades due to integral mineral clay body'
  },
  {
    name: 'Bio-Composite Wood-Look Louvers & Reveals',
    category: 'wood_composite',
    composition: '70% reclaimed timber milling byproduct fibers + 30% bio-derived vegetable resin binder',
    texture: 'Deep wire-brushed natural timber grain with warm low-sheen organic oil tactile feel',
    sustainability: 'Zero forest harvesting, recyclable composite, bio-degradable polymer matrix',
    embodiedCarbon: 'Carbon sequestered: -0.28 kg CO₂e / m²',
    thermalPerformance: 'Thermal conductivity λ = 0.11 W/mK (acts as continuous external thermal insulation)',
    maintenanceLife: '30-year rot, UV, and termite guarantee with zero periodic staining or chemical sealants required'
  },
  {
    name: 'Board-Formed Warm Architectural Concrete',
    category: 'textured_concrete',
    composition: 'Portland-limestone cement (PLC Type 1L) with 40% slag/pozzolan replacement + local crushed river stone',
    texture: 'Horizontal rough-sawn pine board impressions with authentic grain, knot reliefs, and tie-hole details',
    sustainability: 'Low-carbon concrete mix utilizing 40% industrial byproducts; high durability reducing lifecycle footprint',
    embodiedCarbon: '145 kg CO₂e / m³ (45% reduction versus conventional C30/37 mixes)',
    thermalPerformance: 'Massive diurnal thermal lag, storing nighttime cool and dampening daytime heat peaks',
    maintenanceLife: '60+ year design life; impenetrable to urban wear, bicycle scuffs, and street-level impact'
  },
  {
    name: 'Champagne Warm Bronze Anodized Aluminum',
    category: 'metal_trim',
    composition: 'Hydro CIRCAL 75R (certified minimum 75% post-consumer recycled aluminum)',
    texture: 'Class 1 architectural satin electrolytic anodized finish (25 micron depth)',
    sustainability: 'Manufactured with 100% renewable hydroelectric power; infinite circular recyclability',
    embodiedCarbon: '2.3 kg CO₂e / kg (85% reduction compared to global virgin aluminum average)',
    thermalPerformance: 'Multi-chamber polyamide thermal break profiles achieving Uw = 0.95 W/m²K',
    maintenanceLife: '50-year atmospheric corrosion resistance, unaffected by urban smog or humidity'
  }
];

export const FLOOR_SPECIFICATIONS: FloorDesignSpec[] = [
  {
    floorNumber: 0,
    floorTitle: 'Ground / Commercial Base Level',
    levelTag: 'Street Threshold & Foundation Plinth',
    elevationHeight: '0.00m to +3.60m',
    isTemplate: false,
    roleDescription:
      'The foundational anchor of the elevation. Preserves the structural opening dimensions of the existing building while replacing corrugated sheets with a refined boutique storefront, warm board-formed textured concrete plinth, and FSC-certified timber entry doors.',
    subtleVariationNotes:
      'Anchored tone: Deepest and warmest beige/limestone value (#D8CEBE) on the plinth to visually ground the structure, transitioning into the massive horizontal concrete transfer beam that supports the template floors above.',
    colors: {
      primaryWall: {
        name: 'Board-Formed Warm Concrete Base',
        hex: '#D8CEBE',
        pantone: 'PANTONE 14-1108 TCX Fossil',
        ral: 'RAL 7032 Kieselgrau',
        role: 'base',
        lrv: 48,
        finish: 'Micro-textured tactile board-formed concrete with warm sandy aggregate',
        description: 'Street-level plinth resisting pedestrian wear while radiating warm mineral durability.'
      },
      secondaryTrim: {
        name: 'Deep Warm Oat Band',
        hex: '#CDBFAF',
        pantone: 'PANTONE 15-1215 TCX Feather Gray',
        ral: 'RAL 1019 Graubeige',
        role: 'secondary',
        lrv: 44,
        finish: 'Honed transfer beam edge with micro-chamfered shadow drip edge',
        description: 'Expressed 450mm structural transfer girder delineating ground commercial from residential levels.'
      },
      accentFeature: {
        name: 'Warm Terracotta Entry Surrounds',
        hex: '#CF8772',
        pantone: 'PANTONE 16-1434 TCX Adobe',
        ral: 'RAL 3012 Beigerot',
        role: 'accent',
        lrv: 34,
        finish: 'Fluted terracotta entry pilaster tiles',
        description: 'Flanks the main building entrance, providing tactile welcome and biophilic human scale.'
      },
      framingLouver: {
        name: 'Champagne Bronze Storefront Profile',
        hex: '#7A6453',
        pantone: 'PANTONE 18-1017 TCX Cub',
        ral: 'RAL 8025 Blassbraun',
        role: 'secondary',
        lrv: 22,
        finish: 'Electrolytic anodized storefront mullions & integrated security louvers',
        description: 'Replaces raw corrugated metal with acoustic double-glazing and warm anodized frames.'
      },
      slabBand: {
        name: 'Transfer Girder Stone Wash',
        hex: '#DFD5C6',
        pantone: 'PANTONE 13-1008 TCX Bleached Sand',
        ral: 'RAL 1015',
        role: 'secondary',
        lrv: 56,
        finish: 'Anti-carbonation protective mineral silicate coat',
        description: 'Crisp horizontal structural band cleanly defining the podium.'
      }
    },
    materials: {
      primaryWall: 'Board-formed low-carbon textured concrete with river sand aggregate',
      secondaryTrim: 'Honed mineral lintel casing with integrated drip-groove detail',
      accentBalcony: 'Commercial glazed frontage with fluted terracotta entrance pilasters',
      windowFrames: 'Champagne bronze thermally broken curtain wall profiles with warm oak entry door',
      slabBand: 'Expressed cast concrete transfer beam with protective hydrophobic silane coating'
    },
    lightingResponse: {
      morning:
        'Soft morning eastern light grazes the horizontal board-form ridges, creating delicate micro-shadows that emphasize the handmade timber craftsmanship.',
      midday:
        'Overhead midday sun is shaded by the projecting first-floor cantilever, casting a cool, protective shadow across the entrance threshold to reduce solar heat load.',
      goldenHour:
        'Low golden-hour rays strike the warm terracotta portal and bronze mullions, transforming the street-level retail frontage into a glowing, welcoming beacon.',
      nightArtificial:
        'Recessed 2700K warm LED soffit downlights illuminate the entrance walkway, while subtle linear grazing lights cast soft warm gradients upward along the board-formed concrete piers (Dark-Sky approved).'
    },
    architecturalElements: {
      bay1Left: 'Secondary pedestrian portal / secured parcel vestibule with fluted timber door & bronze intercom plaque.',
      bay2RecessedBalcony: 'Continuous glazed entrance threshold featuring floor-to-ceiling Low-E double glazing with champagne mullions.',
      bay3CenterMasonry: 'Main commercial display frontage with integrated flush signage band in brushed bronze.',
      bay4CornerBalcony: 'Glazed return corner bay offering dual-aspect street visibility and integrated architectural planter box.',
      structuralGrid: 'Reinforced concrete perimeter columns clad in micro-bush-hammered warm limestone plinth tiles.'
    }
  },
  {
    floorNumber: 1,
    floorTitle: 'First Floor (Master Template Level)',
    levelTag: 'Template Standard Floor Level',
    elevationHeight: '+3.60m to +6.80m',
    isTemplate: true,
    roleDescription:
      'The foundational blueprint for the entire residential facade. Every proportion, window aperture, recessed balcony recess, and cantilevered corner balcony is established here and precisely repeated on all upper levels.',
    subtleVariationNotes:
      'Baseline Master Tone: Creamy Ivory Stucco (#F6F2EB) with Soft Terracotta (#CF8772) balustrades. Provides the benchmark visual density and color saturation against which subtle upper-floor lightness is calibrated.',
    colors: {
      primaryWall: {
        name: 'Creamy Ivory Mineral Stucco',
        hex: '#F6F2EB',
        pantone: 'PANTONE 11-0604 TCX Gardenia',
        ral: 'RAL 9001 Cremeweiß',
        role: 'primary',
        lrv: 74,
        finish: 'Fine breathable lime float finish with natural white sand texture',
        description: 'Main body wall field with luminous diffuse daylight reflection.'
      },
      secondaryTrim: {
        name: 'Warm Oat Beige Band',
        hex: '#E3D7C7',
        pantone: 'PANTONE 13-1008 TCX Bleached Sand',
        ral: 'RAL 1015 Hellelfenbein',
        role: 'secondary',
        lrv: 58,
        finish: 'Smooth scraped lime plaster surround',
        description: 'Frames window openings with 120mm deep reveals to create deep architectural shadow lines.'
      },
      accentFeature: {
        name: 'Soft Terracotta Blush',
        hex: '#CF8772',
        pantone: 'PANTONE 16-1434 TCX Adobe',
        ral: 'RAL 3012 Beigerot',
        role: 'accent',
        lrv: 34,
        finish: 'Extruded matte terracotta baluster profiles with central geometric chevron motif',
        description: 'Custom architectural railing replicating the physical construction geometry in warm fired earth.'
      },
      framingLouver: {
        name: 'Champagne Warm Bronze',
        hex: '#7A6453',
        pantone: 'PANTONE 18-1017 TCX Cub',
        ral: 'RAL 8025 Blassbraun',
        role: 'secondary',
        lrv: 22,
        finish: 'Brushed anodized aluminum window casements',
        description: 'Slimline thermally broken 65mm profile frames with warm internal timber veneer.'
      },
      slabBand: {
        name: 'Warm Limestone Stringcourse',
        hex: '#E7DFD5',
        pantone: 'PANTONE 12-0804 TCX Cloud Dancer Warm',
        ral: 'RAL 9002',
        role: 'secondary',
        lrv: 64,
        finish: 'Engineered lightweight mineral composite band',
        description: 'Continuous horizontal slab eyebrow providing horizontal continuity and solar shading.'
      }
    },
    materials: {
      primaryWall: 'Breathable bio-hydraulic lime plaster over high-insulation clay masonry',
      secondaryTrim: 'Precast lightweight mineral sill & lintel units with integrated drip edge',
      accentBalcony: 'Extruded unglazed terracotta pickets with inverted geometric chevron truss center & teak handrail',
      windowFrames: 'Triple-glazed low-emissivity windows in champagne anodized aluminum frames',
      slabBand: 'Continuous 250mm cantilevered slab drip-edge molding in warm oat mineral plaster'
    },
    lightingResponse: {
      morning:
        'Crisp morning daylight strikes the facade at 45 degrees, casting clean diagonal shadows into the recessed balcony and highlighting the three-dimensional depth of the chevron railing.',
      midday:
        'Direct overhead sun is tempered by the high LRV (74) creamy ivory surface, bouncing diffuse light into interior living rooms while deep reveals prevent glare.',
      goldenHour:
        'Low golden sun activates the iron oxides in the soft terracotta balustrade, making it glow like embers against the velvety creamy wall background.',
      nightArtificial:
        'Concealed warm 2700K linear LED grazers under the balcony slab wash the fluted terracotta balustrade in a soft downward veil of light, while small up-down column sconces frame the bays.'
    },
    architecturalElements: {
      bay1Left: 'Single residential master aperture (1.50m x 1.80m) with deep 150mm shadow reveal and champagne bronze casement.',
      bay2RecessedBalcony: 'Deep recessed loggia balcony (2.10m wide x 1.40m deep) with signature chevron balustrade, integrated planter, and oak-look ceiling lining.',
      bay3CenterMasonry: 'Solid masonry facade pillar in creamy ivory, anchoring the central vertical bay with a centered double-hung portrait window.',
      bay4CornerBalcony: 'Cantilevered corner balcony offering 270-degree panorama, wrapped in matching terracotta geometric balustrade and overhead concrete shade fin.',
      structuralGrid: 'Vertical concrete structural columns flush-rendered into the primary plane with crisp 25mm recessed shadow reveal reveals.'
    }
  },
  {
    floorNumber: 2,
    floorTitle: 'Second Floor (Harmonious Repetition)',
    levelTag: 'Upper Residential Tier 1',
    elevationHeight: '+6.80m to +10.00m',
    isTemplate: false,
    roleDescription:
      'Exact architectural clone of the First Floor template. Replicates identical window dimensions, recessed loggia balcony, solid masonry center, and corner cantilever with rigorous millimeter discipline.',
    subtleVariationNotes:
      'Micro-Lightness Gradation (+1.5% LRV): The creamy ivory wall tone is formulated with a featherweight increase in luminous calcined lime (#F7F4EE) to compensate for atmospheric perspective and ensure visual buoyancy.',
    colors: {
      primaryWall: {
        name: 'Creamy Ivory Stucco (Airy Gradation)',
        hex: '#F7F4EE',
        pantone: 'PANTONE 11-0604 TCX Variant',
        ral: 'RAL 9001',
        role: 'primary',
        lrv: 75.5,
        finish: 'Fine breathable lime float finish',
        description: 'Micro-adjusted tone providing natural vertical lift while appearing completely uniform from street eye-level.'
      },
      secondaryTrim: {
        name: 'Warm Oat Beige Band',
        hex: '#E4D9CA',
        pantone: 'PANTONE 13-1008 TCX',
        ral: 'RAL 1015',
        role: 'secondary',
        lrv: 59,
        finish: 'Smooth scraped lime plaster surround',
        description: 'Matches the lower template exactly for uninterrupted vertical rhythm.'
      },
      accentFeature: {
        name: 'Soft Terracotta Blush',
        hex: '#CF8772',
        pantone: 'PANTONE 16-1434 TCX Adobe',
        ral: 'RAL 3012',
        role: 'accent',
        lrv: 34,
        finish: 'Extruded natural terracotta with geometric chevron motif',
        description: 'Repeated faithfully to create a strong vertical column of terracotta warmth up the elevation.'
      },
      framingLouver: {
        name: 'Champagne Warm Bronze',
        hex: '#7A6453',
        pantone: 'PANTONE 18-1017 TCX',
        ral: 'RAL 8025',
        role: 'secondary',
        lrv: 22,
        finish: 'Anodized architectural aluminum profiles',
        description: 'Consistent mullion rhythm aligning perfectly with Floor 1 beneath.'
      },
      slabBand: {
        name: 'Warm Limestone Stringcourse',
        hex: '#E8E1D7',
        pantone: 'PANTONE 12-0804 TCX',
        ral: 'RAL 9002',
        role: 'secondary',
        lrv: 65,
        finish: 'Continuous horizontal slab eyebrow',
        description: 'Divides floors with crisp horizontal shadow lines.'
      }
    },
    materials: {
      primaryWall: 'Breathable bio-hydraulic lime plaster over high-insulation clay masonry',
      secondaryTrim: 'Precast lightweight mineral sill & lintel units with integrated drip edge',
      accentBalcony: 'Extruded unglazed terracotta pickets with inverted geometric chevron truss center & teak handrail',
      windowFrames: 'Triple-glazed low-emissivity windows in champagne anodized aluminum frames',
      slabBand: 'Continuous 250mm cantilevered slab drip-edge molding in warm oat mineral plaster'
    },
    lightingResponse: {
      morning:
        'Receives unobstructed morning sunlight 30 minutes earlier than lower levels, highlighting the soft warm peach undertones of the lime render.',
      midday:
        'Balanced natural illumination; the recessed balcony provides 100% natural passive solar shading to the apartment interior.',
      goldenHour:
        'Warm sunlight cascades across the terracotta railing, syncing in harmonious parallel with the floor below.',
      nightArtificial:
        'Synchronized 2700K warm LED soffit lighting creates a unified vertical rhythm with the First Floor.'
    },
    architecturalElements: {
      bay1Left: 'Single residential master aperture (1.50m x 1.80m) precisely aligned over Floor 1 window.',
      bay2RecessedBalcony: 'Identical recessed loggia balcony (2.10m x 1.40m) with geometric chevron railing and cascading Jasmine planters.',
      bay3CenterMasonry: 'Solid masonry facade pillar matching Floor 1 with centered portrait window aperture.',
      bay4CornerBalcony: 'Cantilevered corner balcony mirroring Floor 1 corner projection, establishing uninterrupted corner stacking.',
      structuralGrid: 'Continuous vertical column lines maintaining structural honesty from base to roof.'
    }
  },
  {
    floorNumber: 3,
    floorTitle: 'Third Floor (Harmonious Repetition)',
    levelTag: 'Upper Residential Tier 2',
    elevationHeight: '+10.00m to +13.20m',
    isTemplate: false,
    roleDescription:
      'Third iteration of the master architectural template. Continues the rigorous four-bay composition without interruption, elevating the building with serene repetition.',
    subtleVariationNotes:
      'Slight Warm Peach Bloom (+3% LRV): A touch of mineral iron hydrate is added to the lime formulation (#F8F5EF), enhancing the warm glowing response to expansive open sky light.',
    colors: {
      primaryWall: {
        name: 'Creamy Ivory Stucco (Sky Tier)',
        hex: '#F8F5EF',
        pantone: 'PANTONE 11-0604 TCX',
        ral: 'RAL 9001',
        role: 'primary',
        lrv: 77,
        finish: 'Fine breathable lime float finish',
        description: 'Crisp and luminous against the open troposphere.'
      },
      secondaryTrim: {
        name: 'Warm Oat Beige Band',
        hex: '#E5DBD0',
        pantone: 'PANTONE 13-1008 TCX',
        ral: 'RAL 1015',
        role: 'secondary',
        lrv: 60,
        finish: 'Smooth scraped lime plaster surround',
        description: 'Unbroken vertical datum line framing the third tier.'
      },
      accentFeature: {
        name: 'Soft Terracotta Blush',
        hex: '#CF8772',
        pantone: 'PANTONE 16-1434 TCX Adobe',
        ral: 'RAL 3012',
        role: 'accent',
        lrv: 34,
        finish: 'Extruded natural terracotta with geometric chevron motif',
        description: 'Creates rhythmic consistency across all four vertical storeys.'
      },
      framingLouver: {
        name: 'Champagne Warm Bronze',
        hex: '#7A6453',
        pantone: 'PANTONE 18-1017 TCX',
        ral: 'RAL 8025',
        role: 'secondary',
        lrv: 22,
        finish: 'Anodized architectural aluminum profiles',
        description: 'Ultra-durable, weather-sealed against higher wind pressures at upper levels.'
      },
      slabBand: {
        name: 'Warm Limestone Stringcourse',
        hex: '#E9E3DA',
        pantone: 'PANTONE 12-0804 TCX',
        ral: 'RAL 9002',
        role: 'secondary',
        lrv: 66,
        finish: 'Continuous horizontal slab eyebrow',
        description: 'Crisp cast shadow under slab edge defining floor divisions.'
      }
    },
    materials: {
      primaryWall: 'Breathable bio-hydraulic lime plaster over high-insulation clay masonry',
      secondaryTrim: 'Precast lightweight mineral sill & lintel units with integrated drip edge',
      accentBalcony: 'Extruded unglazed terracotta pickets with inverted geometric chevron truss center & teak handrail',
      windowFrames: 'Triple-glazed low-emissivity windows in champagne anodized aluminum frames',
      slabBand: 'Continuous 250mm cantilevered slab drip-edge molding in warm oat mineral plaster'
    },
    lightingResponse: {
      morning:
        'Catches pristine early sunlight clear of street trees or adjacent structures, displaying maximum textural clarity on the stucco.',
      midday:
        'Reflects sky radiation efficiently, maintaining cool thermal envelope performance.',
      goldenHour:
        'Bathed in amber and apricot atmospheric light, harmonizing with the terracotta balconies below.',
      nightArtificial:
        'Architectural downlighting illuminates the balcony floor while eliminating upward light pollution into the night sky.'
    },
    architecturalElements: {
      bay1Left: 'Single residential master aperture (1.50m x 1.80m) continuing the vertical column stack.',
      bay2RecessedBalcony: 'Identical recessed loggia balcony (2.10m x 1.40m) with geometric chevron railing and lush hanging rosemary/ivy.',
      bay3CenterMasonry: 'Solid masonry facade pillar matching Floor 1 & 2 with centered portrait window aperture.',
      bay4CornerBalcony: 'Cantilevered corner balcony offering expansive neighborhood vistas with uniform railing design.',
      structuralGrid: 'Vertical concrete structural columns continuing uninterrupted to transfer loads.'
    }
  },
  {
    floorNumber: 4,
    floorTitle: 'Fourth Floor (Crown Residential Tier)',
    levelTag: 'Upper Residential Penthouse Tier',
    elevationHeight: '+13.20m to +16.40m',
    isTemplate: false,
    roleDescription:
      'The topmost residential floor faithfully executing the template floor plan, capped by an integrated biophilic parapet and architectural pergola that resolves the vertical rhythm into the sky.',
    subtleVariationNotes:
      'Luminous Sky Transition: Lightest creamy alabaster (#FAF7F2) with gentle ochre undertones on the underside of the parapet cornice (#D1A36B) to create a glowing architectural crown.',
    colors: {
      primaryWall: {
        name: 'Creamy Alabaster Stucco',
        hex: '#FAF7F2',
        pantone: 'PANTONE 11-0601 TCX Bright White Warm',
        ral: 'RAL 9010 Warm',
        role: 'primary',
        lrv: 79,
        finish: 'Fine breathable lime float finish with pearlescent mica flecks',
        description: 'Luminous top floor that merges gracefully with the open sky.'
      },
      secondaryTrim: {
        name: 'Warm Oat Beige Band',
        hex: '#E6DDD3',
        pantone: 'PANTONE 13-1008 TCX',
        ral: 'RAL 1015',
        role: 'secondary',
        lrv: 61,
        finish: 'Smooth scraped lime plaster surround',
        description: 'Frames the final residential openings with dignified symmetry.'
      },
      accentFeature: {
        name: 'Soft Terracotta Blush',
        hex: '#CF8772',
        pantone: 'PANTONE 16-1434 TCX Adobe',
        ral: 'RAL 3012',
        role: 'accent',
        lrv: 34,
        finish: 'Extruded natural terracotta with geometric chevron motif',
        description: 'Completes the four-tier vertical stack of handcrafted clay balconies.'
      },
      framingLouver: {
        name: 'Champagne Warm Bronze',
        hex: '#7A6453',
        pantone: 'PANTONE 18-1017 TCX',
        ral: 'RAL 8025',
        role: 'secondary',
        lrv: 22,
        finish: 'Anodized architectural aluminum profiles',
        description: 'Resistant to high-altitude solar UV and temperature swings.'
      },
      slabBand: {
        name: 'Gentle Ochre Parapet Cornice',
        hex: '#D1A36B',
        pantone: 'PANTONE 15-1049 TCX Amberlight',
        ral: 'RAL 1002 Sandgelb',
        role: 'accent',
        lrv: 43,
        finish: 'Sculpted bio-composite roofline capping',
        description: 'Warm ochre cornice soffit that catches the sky glow, concluding the building elevation with architectural poise.'
      }
    },
    materials: {
      primaryWall: 'Breathable bio-hydraulic lime plaster over high-insulation clay masonry',
      secondaryTrim: 'Precast lightweight mineral sill & lintel units with integrated drip edge',
      accentBalcony: 'Extruded unglazed terracotta pickets with inverted geometric chevron truss center & teak handrail',
      windowFrames: 'Triple-glazed low-emissivity windows in champagne anodized aluminum frames',
      slabBand: 'Continuous cantilevered parapet cornice with integrated rooftop solar trellis mounts'
    },
    lightingResponse: {
      morning:
        'Greets the dawn before all lower floors, acting as the building’s crown that signals the start of the day with warm alabaster radiance.',
      midday:
        'Maximum natural sunlight exposure; high-performance thermal insulation (R-38) behind the stucco keeps interior penthouse suites temperate.',
      goldenHour:
        'Stunning golden-hour resonance where the gentle ochre parapet cornice and terracotta railings catch the sun’s dying rays.',
      nightArtificial:
        'Discrete low-level 2700K rooftop pergola accent lighting and balcony perimeter illumination define the building’s evening skyline presence without light pollution.'
    },
    architecturalElements: {
      bay1Left: 'Single residential master aperture (1.50m x 1.80m) completing the vertical left window bay.',
      bay2RecessedBalcony: 'Signature recessed loggia balcony (2.10m x 1.40m) mirroring Floor 1, 2, and 3 below.',
      bay3CenterMasonry: 'Solid creamy alabaster masonry anchor with portrait window opening.',
      bay4CornerBalcony: 'Cantilevered corner balcony crowned with a light-filtering timber pergola overhead.',
      structuralGrid: 'Structural columns terminate into the engineered parapet wall and roof terrace guard.'
    }
  },
  {
    floorNumber: 5,
    floorTitle: 'Roofline & Biophilic Crown',
    levelTag: 'Parapet & Rooftop Terrace Pergola',
    elevationHeight: '+16.40m to +19.20m',
    isTemplate: false,
    roleDescription:
      'The crown terminating the elevation. Features an open-air biophilic roof garden with trailing bougainvillea, an engineered warm timber-look shade pergola in gentle ochre, and concealed rooftop solar PV panels.',
    subtleVariationNotes:
      'Skyline integration: Warm ochre pergola louvers (#D1A36B) and creamy alabaster parapet cap (#FAF7F2) create a warm, floating silhouette against blue skies and evening sunsets.',
    colors: {
      primaryWall: {
        name: 'Creamy Alabaster Parapet',
        hex: '#FAF7F2',
        pantone: 'PANTONE 11-0601 TCX',
        ral: 'RAL 9010',
        role: 'primary',
        lrv: 79,
        finish: 'Hydrophobic mineral stucco with zinc drip cap',
        description: 'Protects the roof edge while providing a clean architectural termination line.'
      },
      secondaryTrim: {
        name: 'Gentle Ochre Pergola Beams',
        hex: '#D1A36B',
        pantone: 'PANTONE 15-1049 TCX Amberlight',
        ral: 'RAL 1002',
        role: 'accent',
        lrv: 43,
        finish: 'Thermally modified Nordic ash with micro-pigmented UV oil',
        description: 'Warm honey-ochre rafters providing rhythmic solar shading to the roof deck.'
      },
      accentFeature: {
        name: 'Soft Terracotta Planter Coping',
        hex: '#CF8772',
        pantone: 'PANTONE 16-1434 TCX Adobe',
        ral: 'RAL 3012',
        role: 'accent',
        lrv: 34,
        finish: 'Extruded terracotta capping tiles',
        description: 'Ties the rooftop planters directly back to the balcony balustrades on all floors.'
      },
      framingLouver: {
        name: 'Champagne Bronze Balustrade',
        hex: '#7A6453',
        pantone: 'PANTONE 18-1017 TCX',
        ral: 'RAL 8025',
        role: 'secondary',
        lrv: 22,
        finish: 'Minimalist laminated glass post system with champagne bronze capping',
        description: 'Unobtrusive rooftop safety barrier preserving panoramic views.'
      },
      slabBand: {
        name: 'Continuous Sky Cornice',
        hex: '#FAF7F2',
        pantone: 'PANTONE 11-0601 TCX',
        ral: 'RAL 9010',
        role: 'primary',
        lrv: 79,
        finish: 'Sculpted lightweight mineral crown molding',
        description: 'Defines the top horizontal horizon line of the building.'
      }
    },
    materials: {
      primaryWall: 'Reinforced insulated parapet wall with breathable mineral silicate finish',
      secondaryTrim: 'Thermo-modified timber pergola rafters in gentle ochre finish',
      accentBalcony: 'Extruded terracotta planter containers with integrated drip irrigation',
      windowFrames: 'Champagne bronze rooftop access stair bulkhead enclosure',
      slabBand: 'Continuous anodized aluminum drip flashing preventing facade staining'
    },
    lightingResponse: {
      morning:
        'Casts playful linear slatted shadows from the pergola across the roof deck pavers.',
      midday:
        'Provides comfortable 50% dappled shade for residents relaxing on the roof terrace.',
      goldenHour:
        'Silhouettes trailing rooftop vines and warm ochre timber against the vibrant dusk horizon.',
      nightArtificial:
        'Indirect warm amber (2400K) step lights and low-voltage planter uplights create an intimate stargazing oasis.'
    },
    architecturalElements: {
      bay1Left: 'Parapet wall with continuous horizontal terracotta planter coping.',
      bay2RecessedBalcony: 'Pergola cantilever projecting slightly forward to announce the vertical balcony axis.',
      bay3CenterMasonry: 'Solid parapet wall with embedded low-profile architectural address badge.',
      bay4CornerBalcony: 'Open corner pavilion pergola providing 360-degree neighborhood outlook.',
      structuralGrid: 'Columns extend as steel post anchors supporting the timber shade pergola.'
    }
  }
];

export const SUSTAINABILITY_AND_TREND_NOTES = {
  postMinimalism2026: {
    title: 'The 2026 Shift: Post-Minimalist Warmth & Tactility',
    summary:
      'Architecture in 2026 decisively moves away from the cold, sterile monochromatic white boxes and slick glass towers of the 2010s. Modern inhabitants seek emotional refuge, tactile engagement, and organic comfort. By anchoring this facade in creamy ivory, warm oat beige, soft terracotta, and gentle ochre, the building exudes welcoming domesticity while retaining rigorous modernist geometry.',
    keyPoints: [
      'Rejection of Cool Grays & Stark Whites: Avoids the hospital-like sterility of stark whites and the industrial alienation of gray concrete.',
      'Rhythmic Vertical Harmonization: Replicating the ground and first floor template creates architectural composure, order, and visual predictability that calms the human nervous system.',
      'Handcrafted Mineral Surfaces: Rendered bio-lime float stucco and extruded clay balusters celebrate subtle imperfections, sunlight absorption, and human scale.'
    ]
  },
  wellnessBiophilia: {
    title: 'Wellness-Focused Biophilic Design',
    summary:
      'Human health is deeply influenced by the built environment. Natural clay, breathable mineral stuccos, warm color temperatures, and integrated balcony planters establish an active biophilic link between urban dwellers and the natural earth.',
    keyPoints: [
      'Circadian Lighting Harmony: Warm tones (2700K - 3200K) and natural earth pigments align with biological circadian cycles, avoiding harsh blue-spectrum daylight glare.',
      'Active Balcony Micro-Climates: The recessed and cantilevered balconies act as living lungs with integrated irrigation planters, absorbing acoustic noise, filtering urban particulate matter, and lowering ambient air temperatures by 2-3°C.',
      'Deep Reveal Glare Control: 150mm deep window reveals cast protective micro-shadows, reducing internal glare while optimizing indirect natural daylighting.'
    ]
  },
  sustainableMaterials: {
    title: 'Low-Carbon Circular Materials for 2026',
    summary:
      'Every material selected for this facade adheres to circular lifecycle principles, prioritizing low embodied carbon, passive solar regulation, and natural end-of-life biodegradability or infinite recyclability.',
    keyPoints: [
      'Bio-Lime Hydraulic Plaster: Replaces carbon-intensive Portland cement with lime that re-absorbs atmospheric CO₂ during its 40+ year curing lifecycle.',
      'Non-Combustible Natural Terracotta: Clay elements are 100% inert, non-toxic, fireproof (Euroclass A1), and locally fired with renewable solar energy.',
      'High Solar Reflectance Index (SRI = 84): The creamy ivory wall surfaces deflect summer solar heat load, drastically reducing air conditioning energy consumption and mitigating the Urban Heat Island effect.'
    ]
  }
};
