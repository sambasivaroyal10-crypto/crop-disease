import React from "react";
import { NavTab } from "../types";
import {
  Cpu,
  Sprout,
  CheckCircle2,
  FileCode2,
  Layers,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Github,
  BookOpen,
} from "lucide-react";

interface AboutProps {
  setActiveTab: (tab: NavTab) => void;
}

export const AboutSection: React.FC<AboutProps> = ({ setActiveTab }) => {
  return (
    <div className="space-y-12 max-w-5xl mx-auto">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
          <Cpu className="w-3.5 h-3.5" /> NVIDIA AI Internship Portfolio Project
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white">
          AI Crop Disease Detection System
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
          An industrial-grade deep learning solution empowering global agriculture with real-time leaf pathology classification, TensorRT acceleration, Grad-CAM explainable AI, and actionable treatment recommendations.
        </p>
      </div>

      {/* Objectives Card */}
      <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg space-y-6">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2.5">
          <Sprout className="w-6 h-6 text-emerald-500" /> Project Objectives & Vision
        </h2>
        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          Crop diseases destroy up to 40% of global agricultural yield annually, causing hundreds of billions in financial losses and threatening food security. Smallholder farmers often lack access to specialized plant pathologists. This project bridges that gap by deploying high-accuracy computer vision deep learning directly to web browsers and mobile devices.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
            <h3 className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Rapid Early Detection
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Classifies early fungal and bacterial lesions in under 15 milliseconds, enabling immediate localized containment before whole-field crop loss occurs.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
            <h3 className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Explainable AI (XAI)
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Grad-CAM activation heatmaps highlight exact leaf pixel coordinates responsible for the CNN classification, building trust with agronomists.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
            <h3 className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Actionable Agronomy
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Provides dual chemical pesticide formulations alongside eco-friendly organic solutions and fertilizer recommendations.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
            <h3 className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Exportable PDF Reports
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Generates formal PDF diagnostic reports with timestamped record keeping for agricultural insurance and extension services.
            </p>
          </div>
        </div>
      </div>

      {/* Technology Stack Architecture */}
      <div className="p-8 rounded-3xl bg-slate-950 border border-emerald-800/40 text-white shadow-xl space-y-6">
        <h2 className="text-2xl font-bold flex items-center gap-2.5">
          <Cpu className="w-6 h-6 text-emerald-400" /> Full-Stack & AI Technology Stack
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
            <span className="text-emerald-400 font-bold uppercase">Deep Learning & AI</span>
            <ul className="space-y-1 text-slate-300">
              <li>• ResNet-50 PyTorch Backbone</li>
              <li>• NVIDIA TensorRT FP16</li>
              <li>• Grad-CAM Heatmap Engine</li>
              <li>• Gemini Vision Multimodal</li>
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
            <span className="text-teal-400 font-bold uppercase">Frontend & UI</span>
            <ul className="space-y-1 text-slate-300">
              <li>• React 19 + TypeScript</li>
              <li>• Tailwind CSS v4</li>
              <li>• Recharts Data Visualizer</li>
              <li>• Lucide React Vector Icons</li>
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
            <span className="text-green-400 font-bold uppercase">Backend & Reporting</span>
            <ul className="space-y-1 text-slate-300">
              <li>• Express Node Server</li>
              <li>• jsPDF Client Engine</li>
              <li>• WebRTC Camera Stream API</li>
              <li>• Docker Cloud Run Deploy</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
