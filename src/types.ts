export type TimeOfDay = 'dawn' | 'midday' | 'golden' | 'night';

export interface ColorDefinition {
  name: string;
  hex: string;
  pantone: string;
  ral: string;
  role: 'primary' | 'secondary' | 'accent' | 'base';
  lrv: number; // Light Reflectance Value (0-100)
  finish: string;
  description: string;
}

export interface MaterialSpec {
  name: string;
  category: 'rendered_stucco' | 'terracotta' | 'wood_composite' | 'textured_concrete' | 'metal_trim';
  composition: string;
  texture: string;
  sustainability: string;
  embodiedCarbon: string;
  thermalPerformance: string;
  maintenanceLife: string;
}

export interface FloorDesignSpec {
  floorNumber: number;
  floorTitle: string;
  levelTag: string;
  elevationHeight: string; // e.g., "0.00m to +3.60m"
  isTemplate: boolean;
  roleDescription: string;
  subtleVariationNotes: string;
  colors: {
    primaryWall: ColorDefinition;
    secondaryTrim: ColorDefinition;
    accentFeature: ColorDefinition;
    framingLouver: ColorDefinition;
    slabBand: ColorDefinition;
  };
  materials: {
    primaryWall: string;
    secondaryTrim: string;
    accentBalcony: string;
    windowFrames: string;
    slabBand: string;
  };
  lightingResponse: {
    morning: string;
    midday: string;
    goldenHour: string;
    nightArtificial: string;
  };
  architecturalElements: {
    bay1Left: string;
    bay2RecessedBalcony: string;
    bay3CenterMasonry: string;
    bay4CornerBalcony: string;
    structuralGrid: string;
  };
}

export interface PaletteTheme {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  primaryWall: ColorDefinition;
  secondaryTrim: ColorDefinition;
  accentTerracotta: ColorDefinition;
  gentleOchre: ColorDefinition;
  creamyIvory: ColorDefinition;
  warmOakBronze: ColorDefinition;
  groundBase: ColorDefinition;
}
