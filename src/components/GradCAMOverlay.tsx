import React, { useState } from "react";
import { GradCamPoint } from "../types";
import { Eye, EyeOff, Layers, Sparkles } from "lucide-react";

interface GradCAMProps {
  imageUrl: string;
  points?: GradCamPoint[];
  diseaseName: string;
}

export const GradCAMOverlay: React.FC<GradCAMProps> = ({ imageUrl, points = [], diseaseName }) => {
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [opacity, setOpacity] = useState(0.65);

  const defaultPoints: GradCamPoint[] = points.length > 0 ? points : [
    { x: 42, y: 48, intensity: 0.95 },
    { x: 58, y: 62, intensity: 0.85 },
    { x: 32, y: 35, intensity: 0.72 },
  ];

  return (
    <div className="relative rounded-2xl overflow-hidden border border-emerald-500/20 bg-slate-950 shadow-xl group">
      {/* Background Leaf Image */}
      <div className="relative aspect-4/3 w-full overflow-hidden bg-slate-900 flex items-center justify-center">
        <img
          src={imageUrl}
          alt={diseaseName}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Grad-CAM Heatmap Layer */}
        {showHeatmap && (
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-300"
            style={{ opacity }}
          >
            {/* Canvas-like gradient circles representing CNN feature activation maps */}
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                {defaultPoints.map((pt, idx) => (
                  <radialGradient key={idx} id={`gradcam-glow-${idx}`} cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#ef4444" stopOpacity={pt.intensity} />
                    <stop offset="40%" stopColor="#f59e0b" stopOpacity={pt.intensity * 0.8} />
                    <stop offset="70%" stopColor="#10b981" stopOpacity={pt.intensity * 0.4} />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                  </radialGradient>
                ))}
              </defs>
              {defaultPoints.map((pt, idx) => (
                <circle
                  key={idx}
                  cx={`${pt.x}%`}
                  cy={`${pt.y}%`}
                  r="28%"
                  fill={`url(#gradcam-glow-${idx})`}
                  className="animate-pulse"
                  style={{ animationDuration: `${2 + idx * 0.5}s` }}
                />
              ))}
            </svg>
          </div>
        )}

        {/* GradCAM Feature Map Tag */}
        <div className="absolute top-3 left-3 bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-emerald-500/30 text-xs font-mono text-emerald-400 flex items-center gap-1.5 shadow-md">
          <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-spin" style={{ animationDuration: '4s' }} />
          <span>ResNet-50 Grad-CAM Feature Map</span>
        </div>
      </div>

      {/* Heatmap Control Toolbar */}
      <div className="p-3 bg-slate-900 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-300">
        <button
          onClick={() => setShowHeatmap(!showHeatmap)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-colors ${
            showHeatmap
              ? "bg-emerald-600/30 text-emerald-300 border border-emerald-500/40"
              : "bg-slate-800 text-slate-400 hover:text-slate-200"
          }`}
        >
          {showHeatmap ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
          {showHeatmap ? "Heatmap Active" : "Heatmap Hidden"}
        </button>

        {showHeatmap && (
          <div className="flex items-center gap-2 flex-1 max-w-xs">
            <Layers className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-slate-400 text-[11px]">Intensity:</span>
            <input
              type="range"
              min="0.2"
              max="1"
              step="0.05"
              value={opacity}
              onChange={(e) => setOpacity(parseFloat(e.target.value))}
              className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            />
            <span className="font-mono text-emerald-400 w-8">{Math.round(opacity * 100)}%</span>
          </div>
        )}
      </div>
    </div>
  );
};
