import React, { useState } from "react";
import { DISEASE_DATABASE, SUPPORTED_CROPS } from "../data/cropData";
import { DiseaseInfo } from "../types";
import {
  BookOpen,
  Search,
  Filter,
  AlertTriangle,
  Droplets,
  Sprout,
  ShieldCheck,
  Bug,
  Sun,
} from "lucide-react";

export const DiseaseInfoSection: React.FC = () => {
  const [selectedCrop, setSelectedCrop] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [pathogenFilter, setPathogenFilter] = useState<string>("All");

  const filteredDiseases = DISEASE_DATABASE.filter((disease) => {
    const matchesCrop = selectedCrop === "All" || disease.crop === selectedCrop;
    const matchesPathogen = pathogenFilter === "All" || disease.pathogenType === pathogenFilter;
    const matchesSearch =
      disease.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      disease.scientificName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      disease.symptoms.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCrop && matchesPathogen && matchesSearch;
  });

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
          <BookOpen className="w-3.5 h-3.5" /> Agronomic Knowledge Base
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          Plant Disease Encyclopedia
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Comprehensive pathology profiles covering causes, symptoms, chemical pesticides, biological treatments, and preventive agronomic techniques.
        </p>
      </div>

      {/* Filter Controls Bar */}
      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search disease name, symptom, or pathogen..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        {/* Filter Dropdowns */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Crop Filter */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 font-medium">Crop:</span>
            <select
              value={selectedCrop}
              onChange={(e) => setSelectedCrop(e.target.value)}
              className="bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white font-medium"
            >
              <option value="All">All Crops</option>
              {SUPPORTED_CROPS.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Pathogen Filter */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 font-medium">Pathogen:</span>
            <select
              value={pathogenFilter}
              onChange={(e) => setPathogenFilter(e.target.value)}
              className="bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white font-medium"
            >
              <option value="All">All Pathogens</option>
              <option value="Fungus">Fungus</option>
              <option value="Bacteria">Bacteria</option>
              <option value="Virus">Virus</option>
            </select>
          </div>
        </div>
      </div>

      {/* Disease Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredDiseases.map((disease) => (
          <div
            key={disease.id}
            className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all overflow-hidden space-y-4"
          >
            {/* Header Image & Title Banner */}
            <div className="relative h-48 w-full bg-slate-950 overflow-hidden">
              <img
                src={disease.imageUrl}
                alt={disease.name}
                className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent p-5 flex flex-col justify-end">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-500 text-slate-950">
                    {disease.crop}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-slate-800 text-slate-200 border border-slate-700">
                    {disease.pathogenType}
                  </span>
                </div>
                <h3 className="text-xl font-extrabold text-white mt-1">{disease.name}</h3>
                <p className="text-xs text-emerald-300 font-mono italic">{disease.scientificName}</p>
              </div>
            </div>

            {/* Disease Details Content */}
            <div className="p-6 space-y-5">
              {/* Favorable Conditions */}
              <div className="p-3 rounded-xl bg-amber-500/5 border border-amber-500/20 text-xs space-y-1">
                <span className="font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1.5 uppercase tracking-wider text-[11px]">
                  <Sun className="w-3.5 h-3.5" /> Favorable Climate Conditions
                </span>
                <p className="text-slate-700 dark:text-slate-300">{disease.favorableConditions}</p>
              </div>

              {/* Symptoms */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-rose-500" /> Characteristic Symptoms
                </h4>
                <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
                  {disease.symptoms.map((sym, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-1.5 shrink-0" />
                      <span>{sym}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Treatments Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {/* Chemical */}
                <div className="p-3.5 rounded-xl bg-blue-500/5 border border-blue-500/20 space-y-1.5">
                  <span className="text-[11px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider flex items-center gap-1">
                    <Droplets className="w-3.5 h-3.5" /> Chemical Pesticides
                  </span>
                  <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-1">
                    {disease.chemicalPesticides.map((pest, idx) => (
                      <li key={idx}>• {pest}</li>
                    ))}
                  </ul>
                </div>

                {/* Organic */}
                <div className="p-3.5 rounded-xl bg-emerald-500/5 border border-emerald-500/20 space-y-1.5">
                  <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider flex items-center gap-1">
                    <Sprout className="w-3.5 h-3.5" /> Organic Treatments
                  </span>
                  <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-1">
                    {disease.organicTreatments.map((org, idx) => (
                      <li key={idx}>• {org}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Preventive Techniques */}
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1.5">
                <span className="text-[11px] font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> Prevention & Cultural Control
                </span>
                <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-1">
                  {disease.preventiveTechniques.map((tech, idx) => (
                    <li key={idx}>• {tech}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
