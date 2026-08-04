import React from "react";
import { NavTab } from "../types";
import { SUPPORTED_CROPS } from "../data/cropData";
import {
  Sprout,
  Scan,
  ShieldCheck,
  BarChart3,
  ArrowRight,
  Sparkles,
  Zap,
  CheckCircle2,
  Cpu,
  Layers,
  FileCheck,
} from "lucide-react";

interface HomeProps {
  setActiveTab: (tab: NavTab) => void;
  onQuickUpload: () => void;
}

export const HomeSection: React.FC<HomeProps> = ({ setActiveTab, onQuickUpload }) => {
  return (
    <div className="space-y-16 pb-12">
      {/* Hero Section with Agriculture Theme */}
      <section className="relative overflow-hidden rounded-3xl bg-slate-950 border border-emerald-800/40 text-white shadow-2xl">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-900/40 via-slate-950 to-slate-950 pointer-events-none" />
        <div
          className="absolute inset-0 opacity-15 bg-cover bg-center mix-blend-overlay pointer-events-none"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=1600')",
          }}
        />

        <div className="relative max-w-5xl mx-auto px-6 py-16 sm:py-24 text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono tracking-wide">
            <Cpu className="w-3.5 h-3.5 text-emerald-400" />
            <span>NVIDIA Deep Learning Agricultural Computer Vision</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-tight">
            AI-Powered Crop Disease <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-green-300">Detection & Treatment</span>
          </h1>

          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Instantly diagnose leaf diseases across 8 major crop species with over 98.4% deep learning accuracy. Receive instant symptoms analysis, organic & chemical recommendations, and downloadable PDF reports.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              onClick={() => {
                onQuickUpload();
                setActiveTab("detect");
              }}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-base shadow-xl shadow-emerald-900/40 transition-all hover:scale-102 flex items-center justify-center gap-2.5"
            >
              <Scan className="w-5 h-5 text-slate-950" />
              <span>Upload Leaf Image Now</span>
            </button>

            <button
              onClick={() => setActiveTab("dashboard")}
              className="w-full sm:w-auto px-7 py-4 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-200 border border-slate-700 font-semibold text-base transition-all flex items-center justify-center gap-2"
            >
              <BarChart3 className="w-5 h-5 text-emerald-400" />
              <span>View AI Dashboard</span>
            </button>
          </div>

          {/* Stat Badges */}
          <div className="pt-10 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <div className="p-4 rounded-2xl bg-slate-900/70 border border-emerald-800/30 backdrop-blur-sm">
              <div className="text-2xl sm:text-3xl font-mono font-extrabold text-emerald-400">98.4%</div>
              <div className="text-xs text-slate-400 font-medium mt-1">ResNet-50 Accuracy</div>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/70 border border-emerald-800/30 backdrop-blur-sm">
              <div className="text-2xl sm:text-3xl font-mono font-extrabold text-teal-300">12.4ms</div>
              <div className="text-xs text-slate-400 font-medium mt-1">NVIDIA TensorRT Latency</div>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/70 border border-emerald-800/30 backdrop-blur-sm">
              <div className="text-2xl sm:text-3xl font-mono font-extrabold text-green-300">8 Crops</div>
              <div className="text-xs text-slate-400 font-medium mt-1">38 Disease Classes</div>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/70 border border-emerald-800/30 backdrop-blur-sm">
              <div className="text-2xl sm:text-3xl font-mono font-extrabold text-emerald-300">100%</div>
              <div className="text-xs text-slate-400 font-medium mt-1">Organic & Chemical Advice</div>
            </div>
          </div>
        </div>
      </section>

      {/* Supported Crops Bar */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Sprout className="w-6 h-6 text-emerald-500" />
              Supported Crop Species
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Trained on plant pathology datasets covering major agricultural grains, fruits, and vegetables.
            </p>
          </div>
          <button
            onClick={() => setActiveTab("diseases")}
            className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
          >
            <span>Browse All 38 Disease Profiles</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {SUPPORTED_CROPS.map((crop) => (
            <div
              key={crop.id}
              onClick={() => setActiveTab("detect")}
              className="group p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 dark:hover:border-emerald-500/50 shadow-sm hover:shadow-lg transition-all cursor-pointer"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform">
                  <Sprout className="w-5 h-5" />
                </span>
                <span className="text-[10px] font-mono text-slate-400 uppercase bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full">
                  {crop.commonDiseasesCount} Diseases
                </span>
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base group-hover:text-emerald-500 transition-colors">
                {crop.name}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 italic font-mono mt-0.5">{crop.scientificName}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Core Capability Cards */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            End-to-End AI Plant Pathology Pipeline
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm mt-2">
            Combining deep convolutional neural networks with multimodal AI vision analysis for rapid farm diagnostics.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow space-y-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold text-lg">
              <Scan className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-slate-900 dark:text-white">Computer Vision Analysis</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Upload leaf photos or capture via live camera. ResNet-50 extracts feature maps with Grad-CAM heatmap visualization highlighting diseased tissue spots.
            </p>
            <ul className="text-xs text-slate-500 dark:text-slate-400 space-y-2 pt-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> Drag & Drop image upload
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> Grad-CAM lesion heatmap
              </li>
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow space-y-4">
            <div className="w-12 h-12 rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center font-bold text-lg">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-slate-900 dark:text-white">Actionable Treatment Plan</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Get targeted chemical pesticide dosages, eco-friendly organic solutions, and fertilizer recommendations to cure the disease and boost crop immunity.
            </p>
            <ul className="text-xs text-slate-500 dark:text-slate-400 space-y-2 pt-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> Chemical & Organic sprays
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> Severity level grading
              </li>
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow space-y-4">
            <div className="w-12 h-12 rounded-xl bg-green-500/10 text-green-600 dark:text-green-400 flex items-center justify-center font-bold text-lg">
              <FileCheck className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-slate-900 dark:text-white">Exportable PDF Reports</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Download complete PDF diagnostic reports for agronomic field records, supply chain compliance, and farmer advisory consultations.
            </p>
            <ul className="text-xs text-slate-500 dark:text-slate-400 space-y-2 pt-2">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> 1-Click PDF Report Download
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> Saved diagnosis history
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};
