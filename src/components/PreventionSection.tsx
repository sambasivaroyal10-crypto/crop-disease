import React, { useState } from "react";
import { SUPPORTED_CROPS } from "../data/cropData";
import {
  ShieldCheck,
  Sprout,
  Droplets,
  Calendar,
  AlertCircle,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  HelpCircle,
} from "lucide-react";

export const PreventionSection: React.FC = () => {
  const [selectedCrop, setSelectedCrop] = useState("Tomato");
  const [stage, setStage] = useState<"Preventive" | "Early" | "Moderate" | "Severe">("Early");
  const [preference, setPreference] = useState<"Organic" | "IPM" | "Chemical">("IPM");

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
          <ShieldCheck className="w-3.5 h-3.5" /> Smart Agronomic Treatment Advisor
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          Prevention & Treatment Customizer
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
          Configure crop stage and spray preferences to generate a step-by-step Integrated Pest Management (IPM) treatment plan.
        </p>
      </div>

      {/* Interactive Wizard Form */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Step 1: Select Crop */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
              1. Select Crop
            </label>
            <select
              value={selectedCrop}
              onChange={(e) => setSelectedCrop(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 dark:text-white font-medium"
            >
              {SUPPORTED_CROPS.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Step 2: Infection Stage */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
              2. Disease Severity Stage
            </label>
            <div className="grid grid-cols-2 gap-1.5">
              {(["Preventive", "Early", "Moderate", "Severe"] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setStage(s)}
                  className={`py-2 px-3 rounded-xl text-xs font-semibold transition-all ${
                    stage === s
                      ? "bg-emerald-500 text-slate-950 shadow-md font-bold"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Step 3: Farming Preference */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
              3. Treatment Approach
            </label>
            <div className="flex flex-col gap-1.5">
              {(
                [
                  { id: "Organic", label: "🌿 100% Organic / Bio" },
                  { id: "IPM", label: "⚖️ Integrated IPM (Recommended)" },
                  { id: "Chemical", label: "🧪 Chemical Emergency" },
                ] as const
              ).map((p) => (
                <button
                  key={p.id}
                  onClick={() => setPreference(p.id)}
                  className={`py-2 px-3 rounded-xl text-xs font-semibold text-left transition-all ${
                    preference === p.id
                      ? "bg-emerald-600 text-white shadow-md font-bold"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Customized Generated Action Plan */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md space-y-6">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
          <div>
            <span className="text-xs font-mono uppercase text-emerald-500">
              Custom Advisory for {selectedCrop}
            </span>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">
              Recommended {stage} Stage Action Schedule ({preference} Approach)
            </h3>
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-mono border border-emerald-500/30">
            Certified Agronomic IPM Protocol
          </span>
        </div>

        {/* Day-by-Day Timeline */}
        <div className="space-y-4">
          {/* Day 1 */}
          <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <div className="w-10 h-10 rounded-xl bg-emerald-500 text-slate-950 font-extrabold flex items-center justify-center shrink-0">
              D1
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-slate-900 dark:text-white text-sm">
                Day 1: Immediate Sanitation & Primary Spray
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {preference === "Organic"
                  ? "Prune lower infected leaves up to 25cm. Apply 5% Neem Seed Kernel Extract (NSKE) or Copper Soap Emulsion thoroughly to both upper and lower foliage surfaces."
                  : preference === "Chemical"
                  ? "Apply systemic Chlorothalonil 75% WP @ 2.0g/L water during early morning hours to arrest fungal mycelium proliferation."
                  : "Prune infected tissue immediately. Apply Copper Hydroxide combined with bio-agent Trichoderma harzianum to establish bio-shield."}
              </p>
            </div>
          </div>

          {/* Day 3 */}
          <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <div className="w-10 h-10 rounded-xl bg-teal-500 text-slate-950 font-extrabold flex items-center justify-center shrink-0">
              D3
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-slate-900 dark:text-white text-sm">
                Day 3: Soil Nutrition & Moisture Management
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Apply Calcium Nitrate (15.5-0-0) root drench to reinforce plant cell walls. Switch to drip irrigation to keep leaf canopy entirely dry.
              </p>
            </div>
          </div>

          {/* Day 7 */}
          <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <div className="w-10 h-10 rounded-xl bg-green-500 text-slate-950 font-extrabold flex items-center justify-center shrink-0">
              D7
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-slate-900 dark:text-white text-sm">
                Day 7: Follow-up Evaluation & Immunity Booster
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Re-inspect leaf margins. If lesion spreading has stopped, apply Potassium Silicate foliar spray to strengthen cuticle armor against secondary pests.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
