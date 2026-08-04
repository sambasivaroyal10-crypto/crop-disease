export type NavTab =
  | "home"
  | "about"
  | "detect"
  | "dashboard"
  | "diseases"
  | "prevention"
  | "workflow"
  | "performance";

export interface GradCamPoint {
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  intensity: number; // 0-1
}

export interface DetectionResult {
  id: string;
  crop: string;
  diseaseName: string;
  isHealthy: boolean;
  confidence: number;
  severity: "Low" | "Medium" | "High" | "None";
  symptoms: string[];
  causes: string[];
  chemicalTreatments: string[];
  organicTreatments: string[];
  fertilizers: string[];
  preventiveMeasures: string[];
  timestamp: string;
  imageUrl?: string;
  gradCamPoints?: GradCamPoint[];
  aiSource?: string;
}

export interface DiseaseInfo {
  id: string;
  crop: string;
  name: string;
  scientificName: string;
  pathogenType: "Fungus" | "Bacteria" | "Virus" | "Environmental" | "Insect";
  severity: "Low" | "Medium" | "High";
  symptoms: string[];
  favorableConditions: string;
  chemicalPesticides: string[];
  organicTreatments: string[];
  fertilizerSuggestions: string[];
  preventiveTechniques: string[];
  imageUrl: string;
  yieldLossPotential: string;
}

export interface CropCategory {
  id: string;
  name: string;
  scientificName: string;
  iconName: string;
  description: string;
  commonDiseasesCount: number;
  sampleImages: {
    id: string;
    title: string;
    diseaseName: string;
    isHealthy: boolean;
    url: string;
  }[];
}

export interface ModelMetricData {
  overallAccuracy: number;
  precision: number;
  recall: number;
  f1Score: number;
  aucRoc: number;
  inferenceTimeMs: number;
  modelSizeMB: number;
  classesCount: number;
  trainingLossData: { epoch: number; trainLoss: number; valLoss: number; trainAcc: number; valAcc: number }[];
  confusionMatrix: {
    labels: string[];
    matrix: number[][];
  };
  cropAccuracy: { crop: string; accuracy: number; samples: number }[];
}
