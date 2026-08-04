import { ModelMetricData } from "../types";

export const MODEL_PERFORMANCE_METRICS: ModelMetricData = {
  overallAccuracy: 98.42,
  precision: 98.15,
  recall: 98.30,
  f1Score: 98.22,
  aucRoc: 0.996,
  inferenceTimeMs: 12.4, // NVIDIA TensorRT GPU FP16 latency
  modelSizeMB: 24.8, // ResNet50 FP16 quantized model size
  classesCount: 38,
  trainingLossData: [
    { epoch: 1, trainLoss: 0.82, valLoss: 0.65, trainAcc: 74.2, valAcc: 78.5 },
    { epoch: 5, trainLoss: 0.41, valLoss: 0.38, trainAcc: 88.1, valAcc: 89.2 },
    { epoch: 10, trainLoss: 0.22, valLoss: 0.21, trainAcc: 94.3, valAcc: 94.8 },
    { epoch: 15, trainLoss: 0.12, valLoss: 0.14, trainAcc: 96.8, valAcc: 96.5 },
    { epoch: 20, trainLoss: 0.08, valLoss: 0.11, trainAcc: 98.1, valAcc: 97.6 },
    { epoch: 25, trainLoss: 0.05, valLoss: 0.09, trainAcc: 98.9, valAcc: 98.2 },
    { epoch: 30, trainLoss: 0.03, valLoss: 0.08, trainAcc: 99.4, valAcc: 98.42 },
  ],
  confusionMatrix: {
    labels: ["Tomato Early Blight", "Tomato Late Blight", "Tomato Healthy", "Potato Late Blight", "Corn Rust", "Apple Scab", "Grape Black Rot", "Rice Brown Spot"],
    matrix: [
      [245, 4, 1, 0, 0, 0, 0, 0],
      [3, 238, 2, 2, 0, 0, 0, 0],
      [0, 1, 260, 0, 0, 0, 0, 0],
      [1, 3, 0, 242, 1, 0, 0, 0],
      [0, 0, 0, 0, 251, 1, 0, 1],
      [0, 0, 0, 0, 0, 248, 2, 0],
      [0, 0, 0, 0, 0, 1, 252, 0],
      [0, 0, 0, 0, 1, 0, 0, 246],
    ],
  },
  cropAccuracy: [
    { crop: "Tomato", accuracy: 98.6, samples: 1250 },
    { crop: "Potato", accuracy: 97.9, samples: 980 },
    { crop: "Corn", accuracy: 99.1, samples: 1100 },
    { crop: "Apple", accuracy: 98.2, samples: 850 },
    { crop: "Grape", accuracy: 98.7, samples: 920 },
    { crop: "Pepper", accuracy: 97.8, samples: 740 },
    { crop: "Rice", accuracy: 98.4, samples: 1050 },
    { crop: "Wheat", accuracy: 98.1, samples: 1120 },
  ],
};
