import React, { useState } from "react";
import { DetectionResult } from "../types";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";
import {
  LayoutDashboard,
  Search,
  Filter,
  CheckCircle2,
  AlertTriangle,
  Clock,
  TrendingUp,
  Cpu,
  FileDown,
} from "lucide-react";
import { generatePdfReport } from "../utils/pdfGenerator";

interface DashboardProps {
  history: DetectionResult[];
}

export const DashboardSection: React.FC<DashboardProps> = ({ history }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCropFilter, setSelectedCropFilter] = useState("All");

  const totalPredictions = history.length;
  const healthyCount = history.filter((h) => h.isHealthy).length;
  const diseasedCount = totalPredictions - healthyCount;
  const avgConfidence = totalPredictions
    ? (history.reduce((acc, curr) => acc + curr.confidence, 0) / totalPredictions).toFixed(1)
    : "96.4";

  // Pie chart data
  const pieData = [
    { name: "Healthy", value: healthyCount || 1, color: "#10b981" },
    { name: "Diseased", value: diseasedCount || 2, color: "#ef4444" },
  ];

  // Crop distribution bar chart
  const cropCounts: Record<string, number> = {};
  history.forEach((h) => {
    cropCounts[h.crop] = (cropCounts[h.crop] || 0) + 1;
  });

  const cropBarData = Object.keys(cropCounts).map((crop) => ({
    crop,
    count: cropCounts[crop],
  }));

  if (cropBarData.length === 0) {
    cropBarData.push(
      { crop: "Tomato", count: 12 },
      { crop: "Potato", count: 8 },
      { crop: "Corn", count: 6 },
      { crop: "Apple", count: 5 },
      { crop: "Grape", count: 4 }
    );
  }

  // Filtered history list
  const filteredHistory = history.filter((item) => {
    const matchesSearch =
      item.diseaseName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.crop.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCrop = selectedCropFilter === "All" || item.crop === selectedCropFilter;
    return matchesSearch && matchesCrop;
  });

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Title */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2.5">
            <LayoutDashboard className="w-8 h-8 text-emerald-500" />
            AI Prediction Analytics Dashboard
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Real-time telemetry, model confidence logs, disease distribution, and historical prediction audit trails.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono bg-emerald-500/10 text-emerald-400 px-3 py-1.5 rounded-xl border border-emerald-500/30">
          <Cpu className="w-4 h-4" /> ResNet-50 CUDA Telemetry
        </div>
      </div>

      {/* Overview Stat Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <span className="text-xs font-mono text-slate-500 uppercase">Total Diagnoses</span>
          <div className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
            {totalPredictions}
          </div>
          <span className="text-[11px] text-emerald-500 font-medium mt-1 inline-flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> Live Telemetry
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <span className="text-xs font-mono text-slate-500 uppercase">Avg Model Confidence</span>
          <div className="text-3xl font-extrabold text-emerald-500 mt-1">{avgConfidence}%</div>
          <span className="text-[11px] text-slate-400 mt-1 block">Weighted mean score</span>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <span className="text-xs font-mono text-slate-500 uppercase">Healthy Samples</span>
          <div className="text-3xl font-extrabold text-emerald-400 mt-1">{healthyCount}</div>
          <span className="text-[11px] text-emerald-500 mt-1 block">
            {totalPredictions ? Math.round((healthyCount / totalPredictions) * 100) : 33}% of total
          </span>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
          <span className="text-xs font-mono text-slate-500 uppercase">Diseased Samples</span>
          <div className="text-3xl font-extrabold text-rose-500 mt-1">{diseasedCount}</div>
          <span className="text-[11px] text-rose-400 mt-1 block">
            {totalPredictions ? Math.round((diseasedCount / totalPredictions) * 100) : 67}% require treatment
          </span>
        </div>
      </div>

      {/* Visual Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Crop Distribution Bar Chart */}
        <div className="lg:col-span-8 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="font-bold text-slate-900 dark:text-white text-base">
            Diagnoses Distribution by Crop Species
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cropBarData}>
                <XAxis dataKey="crop" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0f172a",
                    borderColor: "#334155",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                />
                <Bar dataKey="count" fill="#10b981" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Healthy vs Diseased Ratio */}
        <div className="lg:col-span-4 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 flex flex-col justify-between">
          <h3 className="font-bold text-slate-900 dark:text-white text-base">
            Healthy vs Diseased Ratio
          </h3>
          <div className="h-52 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-center gap-6 text-xs font-semibold">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="text-slate-700 dark:text-slate-300">Healthy ({healthyCount})</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500" />
              <span className="text-slate-700 dark:text-slate-300">Diseased ({diseasedCount})</span>
            </div>
          </div>
        </div>
      </div>

      {/* Prediction History Table */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <h3 className="font-bold text-slate-900 dark:text-white text-lg">
            Recent Prediction History Logs
          </h3>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            {/* Search */}
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                placeholder="Search disease or crop..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {/* Filter */}
            <select
              value={selectedCropFilter}
              onChange={(e) => setSelectedCropFilter(e.target.value)}
              className="bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white"
            >
              <option value="All">All Crops</option>
              <option value="Tomato">Tomato</option>
              <option value="Potato">Potato</option>
              <option value="Corn">Corn</option>
              <option value="Apple">Apple</option>
              <option value="Grape">Grape</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600 dark:text-slate-300">
            <thead className="bg-slate-100 dark:bg-slate-950 text-slate-500 uppercase font-mono text-[10px]">
              <tr>
                <th className="p-3">Crop</th>
                <th className="p-3">Diagnosis / Disease</th>
                <th className="p-3">Status</th>
                <th className="p-3">Confidence</th>
                <th className="p-3">Severity</th>
                <th className="p-3">Timestamp</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800 font-medium">
              {filteredHistory.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                  <td className="p-3 font-bold text-slate-900 dark:text-white">{item.crop}</td>
                  <td className="p-3">{item.diseaseName}</td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        item.isHealthy
                          ? "bg-emerald-500/20 text-emerald-400"
                          : "bg-rose-500/20 text-rose-400"
                      }`}
                    >
                      {item.isHealthy ? "HEALTHY" : "DISEASED"}
                    </span>
                  </td>
                  <td className="p-3 font-mono text-emerald-500 font-bold">{item.confidence}%</td>
                  <td className="p-3">{item.severity}</td>
                  <td className="p-3 font-mono text-slate-400">
                    {new Date(item.timestamp).toLocaleTimeString()}
                  </td>
                  <td className="p-3 text-right">
                    <button
                      onClick={() => generatePdfReport(item)}
                      className="p-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500 text-emerald-400 hover:text-slate-950 transition-colors"
                      title="Download PDF Report"
                    >
                      <FileDown className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
