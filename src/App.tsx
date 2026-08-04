import React, { useState, useEffect } from "react";
import { NavTab, DetectionResult } from "./types";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { HomeSection } from "./components/HomeSection";
import { AboutSection } from "./components/AboutSection";
import { DetectionSection } from "./components/DetectionSection";
import { DashboardSection } from "./components/DashboardSection";
import { DiseaseInfoSection } from "./components/DiseaseInfoSection";
import { PreventionSection } from "./components/PreventionSection";
import { WorkflowSection } from "./components/WorkflowSection";
import { ModelPerformanceSection } from "./components/ModelPerformanceSection";

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>("home");
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [predictionHistory, setPredictionHistory] = useState<DetectionResult[]>([]);

  // Toggle dark mode class on <html> element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  // Initial fetch of prediction history from server
  useEffect(() => {
    fetch("/api/history")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.history)) {
          setPredictionHistory(data.history);
        }
      })
      .catch((err) => console.log("Using initial history state:", err));
  }, []);

  const handlePredictionComplete = (result: DetectionResult) => {
    setPredictionHistory((prev) => [result, ...prev]);
  };

  const handleQuickUpload = () => {
    setActiveTab("detect");
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-200">
      {/* Navigation Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onQuickUpload={handleQuickUpload}
      />

      {/* Main Content View Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === "home" && (
          <HomeSection setActiveTab={setActiveTab} onQuickUpload={handleQuickUpload} />
        )}
        {activeTab === "about" && <AboutSection setActiveTab={setActiveTab} />}
        {activeTab === "detect" && (
          <DetectionSection onPredictionComplete={handlePredictionComplete} />
        )}
        {activeTab === "dashboard" && <DashboardSection history={predictionHistory} />}
        {activeTab === "diseases" && <DiseaseInfoSection />}
        {activeTab === "prevention" && <PreventionSection />}
        {activeTab === "workflow" && <WorkflowSection />}
        {activeTab === "performance" && <ModelPerformanceSection />}
      </main>

      {/* Footer */}
      <Footer setActiveTab={setActiveTab} />
    </div>
  );
}
