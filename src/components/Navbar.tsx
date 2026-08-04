import React, { useState } from "react";
import { NavTab } from "../types";
import {
  Sprout,
  Home,
  Info,
  Scan,
  LayoutDashboard,
  BookOpen,
  ShieldCheck,
  Workflow,
  BarChart3,
  Sun,
  Moon,
  Menu,
  X,
  Upload,
  Cpu,
} from "lucide-react";

interface NavbarProps {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  onQuickUpload: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  darkMode,
  setDarkMode,
  onQuickUpload,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: NavTab; label: string; icon: React.ReactNode }[] = [
    { id: "home", label: "Home", icon: <Home className="w-4 h-4" /> },
    { id: "about", label: "About", icon: <Info className="w-4 h-4" /> },
    { id: "detect", label: "Detect Disease", icon: <Scan className="w-4 h-4" /> },
    { id: "dashboard", label: "AI Dashboard", icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: "diseases", label: "Diseases Info", icon: <BookOpen className="w-4 h-4" /> },
    { id: "prevention", label: "Prevention", icon: <ShieldCheck className="w-4 h-4" /> },
    { id: "workflow", label: "Workflow", icon: <Workflow className="w-4 h-4" /> },
    { id: "performance", label: "Model Metrics", icon: <BarChart3 className="w-4 h-4" /> },
  ];

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-emerald-950/90 dark:bg-slate-950/90 border-b border-emerald-800/30 text-white transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Portfolio Tag */}
          <div
            onClick={() => setActiveTab("home")}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 via-teal-500 to-emerald-400 p-0.5 shadow-lg shadow-emerald-900/30 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Sprout className="w-6 h-6 text-emerald-400" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg tracking-tight text-white group-hover:text-emerald-300 transition-colors">
                  AI Crop Detection
                </span>
                <span className="hidden sm:inline-flex items-center gap-1 text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  <Cpu className="w-3 h-3 text-emerald-400" /> NVIDIA AI
                </span>
              </div>
              <p className="text-[11px] text-emerald-200/70 font-medium">Deep Learning Agritech System</p>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    isActive
                      ? "bg-emerald-600 text-white shadow-md shadow-emerald-900/40 border border-emerald-400/40"
                      : "text-emerald-100/80 hover:text-white hover:bg-emerald-900/40"
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Actions & Theme Toggle */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg bg-emerald-900/50 hover:bg-emerald-800/60 text-emerald-200 hover:text-white border border-emerald-700/40 transition-colors"
              title="Toggle Dark / Light Mode"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4 text-emerald-300" />}
            </button>

            <button
              onClick={() => {
                onQuickUpload();
                setActiveTab("detect");
              }}
              className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-xs transition-all shadow-md shadow-emerald-950/30 hover:scale-102 active:scale-98"
            >
              <Upload className="w-4 h-4 text-slate-950" />
              <span>Upload Leaf</span>
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg bg-emerald-900/50 text-emerald-200 border border-emerald-700/40"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-emerald-800/40 bg-emerald-950 px-4 pt-3 pb-6 space-y-2">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? "bg-emerald-600 text-white font-semibold"
                    : "text-emerald-100/80 hover:bg-emerald-900/50"
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
          <div className="pt-2">
            <button
              onClick={() => {
                onQuickUpload();
                setActiveTab("detect");
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-sm"
            >
              <Upload className="w-4 h-4" />
              <span>Upload Leaf Image</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
