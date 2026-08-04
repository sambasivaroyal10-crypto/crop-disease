import React from "react";
import { NavTab } from "../types";
import { Sprout, Github, ExternalLink, Cpu, Heart } from "lucide-react";

interface FooterProps {
  setActiveTab: (tab: NavTab) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  return (
    <footer className="bg-slate-950 border-t border-emerald-900/40 text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center">
                <Sprout className="w-5 h-5 text-emerald-400" />
              </div>
              <span className="font-bold text-white text-base">AI Crop Disease Detection</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Industrial-grade deep learning computer vision system for agricultural leaf diagnosis, severity scoring, and sustainable treatment plans.
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 bg-emerald-950/60 p-2 rounded-lg border border-emerald-800/30">
              <Cpu className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>NVIDIA TensorRT GPU Accelerated</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white text-xs uppercase tracking-wider mb-3">Application Pages</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setActiveTab("home")} className="hover:text-emerald-400 transition-colors">
                  Home Overview
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab("detect")} className="hover:text-emerald-400 transition-colors">
                  AI Disease Detection
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab("dashboard")} className="hover:text-emerald-400 transition-colors">
                  Analytics Dashboard
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab("diseases")} className="hover:text-emerald-400 transition-colors">
                  Disease Knowledge Base
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab("prevention")} className="hover:text-emerald-400 transition-colors">
                  Treatment & Prevention
                </button>
              </li>
            </ul>
          </div>

          {/* Technology Stack */}
          <div>
            <h4 className="font-semibold text-white text-xs uppercase tracking-wider mb-3">Tech Stack & AI</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setActiveTab("workflow")} className="hover:text-emerald-400 transition-colors">
                  OpenCV Image Pipeline
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab("performance")} className="hover:text-emerald-400 transition-colors">
                  ResNet-50 CNN Benchmarks
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab("workflow")} className="hover:text-emerald-400 transition-colors">
                  Gemini Vision Multimodal API
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab("about")} className="hover:text-emerald-400 transition-colors">
                  NVIDIA Portfolio Architecture
                </button>
              </li>
            </ul>
          </div>

          {/* Portfolio & Contact */}
          <div>
            <h4 className="font-semibold text-white text-xs uppercase tracking-wider mb-3">NVIDIA Portfolio</h4>
            <p className="text-xs text-slate-400 mb-3">
              Created for the NVIDIA Agricultural AI Internship Portfolio Showcase.
            </p>
            <div className="flex flex-col gap-2">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-xs bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700/60 px-3 py-2 rounded-lg transition-colors"
              >
                <Github className="w-4 h-4 text-emerald-400" />
                <span>View GitHub Repository</span>
                <ExternalLink className="w-3 h-3 ml-auto text-slate-500" />
              </a>
              <button
                onClick={() => setActiveTab("about")}
                className="inline-flex items-center gap-2 text-xs bg-emerald-950/60 hover:bg-emerald-900/60 text-emerald-300 border border-emerald-800/40 px-3 py-2 rounded-lg transition-colors"
              >
                <span>Read Project Whitepaper</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} AI Crop Disease Detection System. Built with React & TypeScript.</p>
          <p className="flex items-center gap-1">
            Engineered with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for NVIDIA Agricultural AI Solutions
          </p>
        </div>
      </div>
    </footer>
  );
};
