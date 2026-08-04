import React from "react";
import { MODEL_PERFORMANCE_METRICS } from "../data/modelMetrics";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { BarChart3, Cpu, Zap, Activity, Layers, CheckCircle2 } from "lucide-react";

export const ModelPerformanceSection: React.FC = () => {
  const m = MODEL_PERFORMANCE_METRICS;

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
          <Cpu className="w-3.5 h-3.5" /> NVIDIA TensorRT & CUDA Benchmarks
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          Deep Learning Model Performance
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
          Rigorous validation metrics on 87,000+ plant leaf pathology images using quantized ResNet-50 v2 neural architecture.
        </p>
      </div>

      {/* Top Benchmark Badges */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm text-center">
          <span className="text-xs font-mono text-slate-500 uppercase">Validation Accuracy</span>
          <div className="text-3xl font-mono font-extrabold text-emerald-500 mt-1">{m.overallAccuracy}%</div>
          <span className="text-[10px] text-slate-400">38 disease classes</span>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm text-center">
          <span className="text-xs font-mono text-slate-500 uppercase">F1-Score</span>
          <div className="text-3xl font-mono font-extrabold text-teal-400 mt-1">{m.f1Score}%</div>
          <span className="text-[10px] text-slate-400">Macro-averaged metric</span>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm text-center">
          <span className="text-xs font-mono text-slate-500 uppercase">TensorRT Latency</span>
          <div className="text-3xl font-mono font-extrabold text-green-400 mt-1">{m.inferenceTimeMs} ms</div>
          <span className="text-[10px] text-slate-400">FP16 CUDA inference</span>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm text-center">
          <span className="text-xs font-mono text-slate-500 uppercase">Model Size</span>
          <div className="text-3xl font-mono font-extrabold text-emerald-400 mt-1">{m.modelSizeMB} MB</div>
          <span className="text-[10px] text-slate-400">INT8 quantized weights</span>
        </div>
      </div>

      {/* Training Loss & Validation Accuracy Curves */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <h3 className="font-bold text-slate-900 dark:text-white text-base">
          Training Epoch Loss & Validation Accuracy Curves (30 Epochs)
        </h3>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={m.trainingLossData}>
              <XAxis dataKey="epoch" stroke="#64748b" fontSize={12} label={{ value: 'Epochs', position: 'insideBottom', offset: -5 }} />
              <YAxis stroke="#64748b" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0f172a",
                  borderColor: "#334155",
                  borderRadius: "8px",
                  color: "#fff",
                }}
              />
              <Legend />
              <Line type="monotone" dataKey="valAcc" name="Validation Accuracy (%)" stroke="#10b981" strokeWidth={3} />
              <Line type="monotone" dataKey="trainAcc" name="Training Accuracy (%)" stroke="#3b82f6" strokeWidth={2} strokeDasharray="3 3" />
              <Line type="monotone" dataKey="valLoss" name="Validation Loss" stroke="#ef4444" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Confusion Matrix Heatmap */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <h3 className="font-bold text-slate-900 dark:text-white text-base">
          Multi-Class Confusion Matrix (8 Principal Classes)
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-center text-xs font-mono border-collapse">
            <thead>
              <tr>
                <th className="p-2 text-left text-slate-400 font-sans">Predicted →</th>
                {m.confusionMatrix.labels.map((lbl, idx) => (
                  <th key={idx} className="p-2 text-slate-400 text-[10px] truncate max-w-[80px]">
                    {lbl.split(" ")[0]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {m.confusionMatrix.matrix.map((row, rIdx) => (
                <tr key={rIdx}>
                  <td className="p-2 text-left font-bold text-slate-800 dark:text-slate-200 font-sans text-[11px] truncate max-w-[120px]">
                    {m.confusionMatrix.labels[rIdx]}
                  </td>
                  {row.map((val, cIdx) => {
                    const isDiagonal = rIdx === cIdx;
                    return (
                      <td
                        key={cIdx}
                        className={`p-2.5 font-bold rounded-lg border border-slate-200 dark:border-slate-800 ${
                          isDiagonal
                            ? "bg-emerald-500 text-slate-950"
                            : val > 0
                            ? "bg-amber-500/20 text-amber-500"
                            : "bg-slate-50 dark:bg-slate-950 text-slate-400"
                        }`}
                      >
                        {val}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Crop Class Breakdown Grid */}
      <div className="space-y-4">
        <h3 className="font-bold text-slate-900 dark:text-white text-base">
          Crop-Wise Validation Accuracy Breakdown
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {m.cropAccuracy.map((c) => (
            <div key={c.crop} className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              <span className="text-xs text-slate-500 font-mono">{c.crop}</span>
              <div className="text-xl font-bold font-mono text-emerald-500 mt-0.5">{c.accuracy}%</div>
              <span className="text-[10px] text-slate-400">{c.samples} test samples</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
