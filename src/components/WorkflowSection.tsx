import React, { useState } from "react";
import {
  Upload,
  Layers,
  Cpu,
  Scan,
  CheckCircle2,
  FileCheck,
  ArrowRight,
  Workflow,
  Sparkles,
} from "lucide-react";

export const WorkflowSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      id: "upload",
      title: "1. Image Acquisition",
      icon: <Upload className="w-5 h-5 text-emerald-400" />,
      description: "Farmer captures or uploads a leaf photograph via browser drag-and-drop or mobile camera feed.",
      tech: "HTML5 File API & WebRTC Camera Stream",
      details: [
        "Supports high-res JPG, PNG, and JPEG files",
        "Automatic MIME type validation and Base64 stream encoding",
        "Mobile-responsive capture viewport",
      ],
    },
    {
      id: "preprocess",
      title: "2. Image Preprocessing",
      icon: <Layers className="w-5 h-5 text-teal-400" />,
      description: "OpenCV pipeline standardizes aspect ratio to 224x224 pixels and applies CLAHE contrast enhancement.",
      tech: "OpenCV Python / Canvas Image Rescaling",
      details: [
        "Resolution resizing to 224x224 RGB standard input tensor",
        "Image normalization (mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225])",
        "Noise reduction and shadow elimination filters",
      ],
    },
    {
      id: "cnn",
      title: "3. Deep Learning CNN Model",
      icon: <Cpu className="w-5 h-5 text-green-400" />,
      description: "ResNet-50 convolutional neural network extracts deep spatial features and lesion patterns.",
      tech: "PyTorch / NVIDIA TensorRT FP16 Acceleration",
      details: [
        "50 deep convolutional layers with residual shortcut connections",
        "NVIDIA TensorRT GPU optimization achieving 12.4ms latency",
        "Trained on 87,000+ plant leaf pathology images",
      ],
    },
    {
      id: "classify",
      title: "4. Disease Classification",
      icon: <Scan className="w-5 h-5 text-emerald-400" />,
      description: "Softmax output dense layer computes probability distribution across 38 crop disease classes.",
      tech: "Softmax Activation & Confidence Thresholding",
      details: [
        "Confidence score calculation (0% to 100%)",
        "Healthy vs. Diseased status determination",
        "Severity level grading (Low, Medium, High)",
      ],
    },
    {
      id: "gradcam",
      title: "5. Grad-CAM Activation Map",
      icon: <Sparkles className="w-5 h-5 text-amber-400" />,
      description: "Gradient-weighted Class Activation Mapping generates a visual heatmap over diseased leaf tissue.",
      tech: "Grad-CAM Explainable AI (XAI)",
      details: [
        "Visualizes exact leaf region driving the CNN decision",
        "Enables farmer trust through explainable computer vision",
        "Interactive opacity slider controls",
      ],
    },
    {
      id: "treatment",
      title: "6. Treatment Recommendation",
      icon: <CheckCircle2 className="w-5 h-5 text-teal-400" />,
      description: "AI system generates chemical pesticide dosages, organic bio-treatments, and preventive advice.",
      tech: "Gemini Multimodal LLM + Agronomic Database",
      details: [
        "Chemical pesticide brand names and mixing ratios",
        "Organic neem oil and biological fungus solutions",
        "Fertilizer and soil nutrition advice",
      ],
    },
    {
      id: "report",
      title: "7. PDF Report Generation",
      icon: <FileCheck className="w-5 h-5 text-emerald-400" />,
      description: "Client-side jsPDF engine generates downloadable diagnostic PDF reports for field record keeping.",
      tech: "jsPDF Client Generation Engine",
      details: [
        "1-Click instant PDF file download",
        "Contains full symptoms, treatments, and timestamps",
        "Suitable for agricultural extension officer consultations",
      ],
    },
  ];

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
          <Workflow className="w-3.5 h-3.5" /> End-to-End System Pipeline
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          AI Architecture & Workflow
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
          From leaf image acquisition to deep convolutional feature extraction, Grad-CAM explainability, and PDF report export.
        </p>
      </div>

      {/* Horizontal Pipeline Steps Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
        {steps.map((step, idx) => {
          const isActive = activeStep === idx;
          return (
            <button
              key={step.id}
              onClick={() => setActiveStep(idx)}
              className={`p-3 rounded-2xl border text-left transition-all ${
                isActive
                  ? "bg-emerald-600 text-white border-emerald-400/50 shadow-lg shadow-emerald-950/30 font-bold"
                  : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-emerald-500/40"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="p-1.5 rounded-lg bg-slate-950/40">{step.icon}</span>
                <span className="font-mono text-[10px] text-slate-400">Step {idx + 1}</span>
              </div>
              <p className="text-xs font-semibold line-clamp-1">{step.title.split(". ")[1]}</p>
            </button>
          );
        })}
      </div>

      {/* Selected Step Expanded Detail View */}
      <div className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center font-bold">
            {steps[activeStep].icon}
          </div>
          <div>
            <span className="text-xs font-mono uppercase text-emerald-500">Pipeline Phase {activeStep + 1}</span>
            <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">{steps[activeStep].title}</h3>
          </div>
        </div>

        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          {steps[activeStep].description}
        </p>

        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
          <div className="text-xs font-mono text-emerald-400 flex items-center gap-2">
            <Cpu className="w-4 h-4" /> Underlying Technology: <span className="text-white font-bold">{steps[activeStep].tech}</span>
          </div>
          <div className="space-y-1.5 pt-2 border-t border-slate-200 dark:border-slate-800">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase">Key Technical Capabilities:</span>
            <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-400">
              {steps[activeStep].details.map((d, i) => (
                <li key={i} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
