import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ShieldAlert, Target, Award, Scale, HelpCircle, ArrowRight, Info } from "lucide-react";
import { UN_PILLARS } from "../data";
import { Pillar } from "../types";

interface PillarsVisualizerProps {
  searchQuery: string;
}

export default function PillarsVisualizer({ searchQuery }: PillarsVisualizerProps) {
  const [selectedPillarId, setSelectedPillarId] = useState<number>(1);

  // Helper function to map string to Lucide icon
  const renderIcon = (iconName: string, className: string) => {
    switch (iconName) {
      case "ShieldAlert":
        return <ShieldAlert className={className} />;
      case "Target":
        return <Target className={className} />;
      case "Award":
        return <Award className={className} />;
      case "Scale":
        return <Scale className={className} />;
      default:
        return <HelpCircle className={className} />;
    }
  };

  const selectedPillar = UN_PILLARS.find((p) => p.id === selectedPillarId) || UN_PILLARS[0];

  const highlightMatch = (text: string, search: string) => {
    if (!search) return text;
    const parts = text.split(new RegExp(`(${search})`, "gi"));
    return (
      <span>
        {parts.map((part, i) =>
          part.toLowerCase() === search.toLowerCase() ? (
            <mark key={i} className="bg-sky-200 text-sky-950 rounded-sm px-0.5 font-bold">
              {part}
            </mark>
          ) : (
            part
          )
        )}
      </span>
    );
  };

  return (
    <section id="pillars" className="py-20 bg-sky-50/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest text-sky-600 uppercase bg-sky-100/60 px-3 py-1.5 rounded-full border border-sky-100">
            KHUÔN KHỔ QUỐC TẾ CHUNG
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 font-display mt-4 tracking-tight">
            4 Trụ Cột Chiến Lược Toàn Cầu
          </h2>
          <p className="text-slate-600 text-sm mt-3 leading-relaxed">
            Được thông qua năm 2006, Chiến lược chống khủng bố toàn cầu của LHQ là bộ khung vững chắc quy tụ sự tham gia đồng thuận của tất cả các quốc gia thành viên.
          </p>
        </div>

        {/* Interactive Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Panel: The Interactive Selector (4 Columns/Cards) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            <div className="space-y-4">
              {UN_PILLARS.map((pillar) => {
                const isSelected = pillar.id === selectedPillarId;
                return (
                  <button
                    key={pillar.id}
                    onClick={() => setSelectedPillarId(pillar.id)}
                    className={`w-full text-left p-5 rounded-3xl border transition-all duration-300 relative overflow-hidden flex items-start gap-4 cursor-pointer group ${
                      isSelected
                        ? "bg-white border-sky-500 shadow-lg shadow-sky-100/50 scale-[1.01]"
                        : "bg-white/60 hover:bg-white border-sky-100/40 hover:border-sky-200 shadow-sm"
                    }`}
                  >
                    {/* Color Accent Indicator Left */}
                    {isSelected && (
                      <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-sky-600 rounded-r-md"></div>
                    )}

                    {/* Icon frame */}
                    <div
                      className={`p-3 rounded-2xl transition-all duration-300 ${
                        isSelected
                          ? "bg-sky-600 text-white shadow-md shadow-sky-100"
                          : "bg-sky-50 text-sky-600 group-hover:bg-sky-100"
                      }`}
                    >
                      {renderIcon(pillar.icon, "w-6 h-6")}
                    </div>

                    {/* Content text */}
                    <div className="flex-1">
                      <span className="block text-[10px] font-bold text-sky-600 tracking-wider uppercase">
                        {pillar.title}
                      </span>
                      <h3 className="text-xs sm:text-sm font-bold text-slate-800 mt-1 font-display">
                        {highlightMatch(pillar.subtitle, searchQuery)}
                      </h3>
                      <p className="text-slate-500 text-[11px] mt-1.5 line-clamp-2 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Quick Tip Widget */}
            <div className="bg-sky-100/50 border border-sky-200/50 rounded-2xl p-4 flex gap-3 text-[11px] text-sky-800 font-medium">
              <Info className="w-4 h-4 text-sky-600 flex-shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                Việt Nam ủng hộ toàn diện cả 4 trụ cột, nhấn mạnh bảo vệ nhân quyền (Trụ cột IV) và nâng cao năng lực cho các nước đang phát triển (Trụ cột III).
              </p>
            </div>
          </div>

          {/* Right Panel: High-Impact Detailed Viewer */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedPillarId}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-3xl border border-sky-100 shadow-xl p-6 sm:p-8 h-full flex flex-col justify-between"
              >
                <div>
                  {/* Detailed Card Top */}
                  <div className="flex items-center gap-3 border-b border-sky-50 pb-5">
                    <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center">
                      {renderIcon(selectedPillar.icon, "w-6 h-6")}
                    </div>
                    <div>
                      <span className="inline-block bg-sky-100 text-sky-700 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                        {selectedPillar.title}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1 font-display">
                        {selectedPillar.subtitle}
                      </h3>
                    </div>
                  </div>

                  {/* Description text */}
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-6">
                    {highlightMatch(selectedPillar.description, searchQuery)}
                  </p>

                  {/* Core checklist items (action lists) */}
                  <div className="mt-6 space-y-3.5">
                    <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wide">Các biện pháp cụ thể:</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {selectedPillar.details.map((detail, index) => (
                        <div
                          key={index}
                          className="p-3.5 rounded-2xl bg-sky-50/50 border border-sky-100/40 hover:border-sky-200 transition-colors flex items-start gap-2.5 text-xs text-slate-600"
                        >
                          <div className="w-2 h-2 rounded-full bg-sky-500 mt-1.5 flex-shrink-0" />
                          <span className="leading-relaxed">{highlightMatch(detail, searchQuery)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footnotes of cooperation */}
                <div className="mt-8 pt-5 border-t border-sky-50 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-[11px] text-slate-500 font-medium">
                    Phù hợp với Hiến chương LHQ & Luật pháp quốc tế.
                  </span>
                  <div className="flex items-center gap-1.5 text-sky-600 text-xs font-bold hover:text-sky-700 cursor-pointer">
                    <span>Việt Nam cam kết đóng góp</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
