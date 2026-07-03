import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calendar, Filter, Star, ShieldCheck, Flag, Landmark, Globe } from "lucide-react";
import { TIMELINE_DATA } from "../data";
import { TimelineEvent } from "../types";

interface TimelineProps {
  searchQuery: string;
}

export default function Timeline({ searchQuery }: TimelineProps) {
  const [activeFilter, setActiveFilter] = useState<"all" | "vietnam" | "un">("all");
  const [selectedEventIndex, setSelectedEventIndex] = useState<number | null>(null);

  const filteredEvents = TIMELINE_DATA.filter((event) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "vietnam") return event.category === "vietnam";
    if (activeFilter === "un") return event.category === "un" || event.category === "global";
    return true;
  });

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
    <section id="timeline" className="py-20 bg-sky-50/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <span className="text-xs font-bold tracking-widest text-sky-600 uppercase bg-sky-100/60 px-3 py-1.5 rounded-full border border-sky-100">
            DÒNG LỊCH SỬ HỢP TÁC
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 font-display mt-4 tracking-tight">
            Tiến Trình Phát Triển Chiến Lược
          </h2>
          <p className="text-slate-600 text-sm mt-3 leading-relaxed">
            Từ việc thông qua Chiến lược gốc năm 2006 đến phiên kiểm điểm lần thứ 9 năm 2026, Việt Nam đã không ngừng nội luật hóa, phối hợp chặt chẽ với UNOCT để bảo đảm an ninh quốc tế.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center items-center gap-2 mb-12 flex-wrap">
          <button
            onClick={() => setActiveFilter("all")}
            className={`px-4 py-2 rounded-2xl text-xs font-bold border transition-all duration-300 flex items-center gap-1.5 cursor-pointer ${
              activeFilter === "all"
                ? "bg-sky-600 text-white border-sky-600 shadow-md shadow-sky-100"
                : "bg-white border-sky-100 text-slate-600 hover:bg-sky-50"
            }`}
          >
            <Filter className="w-3.5 h-3.5" />
            Tất cả mốc thời gian
          </button>
          
          <button
            onClick={() => setActiveFilter("vietnam")}
            className={`px-4 py-2 rounded-2xl text-xs font-bold border transition-all duration-300 flex items-center gap-1.5 cursor-pointer ${
              activeFilter === "vietnam"
                ? "bg-sky-600 text-white border-sky-600 shadow-md shadow-sky-100"
                : "bg-white border-sky-100 text-slate-600 hover:bg-sky-50"
            }`}
          >
            <Flag className="w-3.5 h-3.5" />
            Hành động của Việt Nam
          </button>

          <button
            onClick={() => setActiveFilter("un")}
            className={`px-4 py-2 rounded-2xl text-xs font-bold border transition-all duration-300 flex items-center gap-1.5 cursor-pointer ${
              activeFilter === "un"
                ? "bg-sky-600 text-white border-sky-600 shadow-md shadow-sky-100"
                : "bg-white border-sky-100 text-slate-600 hover:bg-sky-50"
            }`}
          >
            <Landmark className="w-3.5 h-3.5" />
            Liên hợp quốc & Toàn cầu
          </button>
        </div>

        {/* Timeline Core Visualization */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical center axis line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-0.5 bg-sky-200 hidden md:block" />

          {/* Staggered Event cards */}
          <div className="space-y-12 relative z-10">
            <AnimatePresence mode="popLayout">
              {filteredEvents.map((event, index) => {
                const isEven = index % 2 === 0;
                const isSelected = selectedEventIndex === index;
                
                return (
                  <motion.div
                    key={event.year}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className={`flex flex-col md:flex-row items-center justify-between ${
                      isEven ? "md:flex-row-reverse" : ""
                    }`}
                  >
                    {/* Empty block for staggered grid on desktop */}
                    <div className="w-full md:w-[45%] hidden md:block" />

                    {/* Timeline central pulse point */}
                    <div className="relative z-20 flex items-center justify-center my-4 md:my-0">
                      <div className={`w-10 h-10 rounded-full border-4 flex items-center justify-center shadow-md ${
                        event.category === "vietnam"
                          ? "bg-amber-500 border-white text-white"
                          : "bg-sky-600 border-white text-white"
                      }`}>
                        <span className="text-xs font-bold">{event.year}</span>
                      </div>
                      <div className="absolute w-12 h-12 rounded-full bg-sky-400/20 animate-ping -z-10 pointer-events-none"></div>
                    </div>

                    {/* Timeline Event Card Content */}
                    <div className="w-full md:w-[45%]">
                      <div
                        onClick={() => setSelectedEventIndex(isSelected ? null : index)}
                        className={`p-6 rounded-3xl border transition-all duration-300 text-left bg-white cursor-pointer shadow-sm relative overflow-hidden group hover:shadow-md ${
                          isSelected
                            ? "border-sky-500 shadow-lg shadow-sky-100/50 scale-[1.01]"
                            : "border-sky-100/60 hover:border-sky-300"
                        }`}
                      >
                        {/* Tag/Category indicator */}
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className={`text-[9px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-widest ${
                            event.category === "vietnam"
                              ? "bg-amber-50 text-amber-700 border border-amber-100"
                              : "bg-sky-50 text-sky-700 border border-sky-100"
                          }`}>
                            {event.category === "vietnam" ? "Việt Nam" : "Liên Hợp Quốc"}
                          </span>
                          <span className="text-[10px] text-slate-400 font-bold">
                            Năm {event.year}
                          </span>
                        </div>

                        {/* Title */}
                        <h3 className="text-sm font-bold text-slate-800 font-display leading-tight group-hover:text-sky-600 transition-colors">
                          {highlightMatch(event.title, searchQuery)}
                        </h3>

                        {/* Body description */}
                        <p className="text-slate-600 text-xs mt-2.5 leading-relaxed">
                          {highlightMatch(event.description, searchQuery)}
                        </p>

                        {/* Staggered Role details (expanded on selected or hover) */}
                        <div className={`mt-4 pt-3.5 border-t border-sky-50 transition-all duration-300 ${
                          isSelected ? "block" : "hidden md:block opacity-0 group-hover:opacity-100"
                        }`}>
                          <span className="text-[10px] font-bold text-sky-700 uppercase tracking-widest block mb-1">
                            {event.category === "vietnam" ? "Vai trò & Cam kết:" : "Kết quả hành động:"}
                          </span>
                          <p className="text-slate-700 text-xs font-semibold leading-relaxed bg-sky-50/50 p-2.5 rounded-xl border border-sky-100/30">
                            {highlightMatch(event.role, searchQuery)}
                          </p>
                        </div>

                        {/* Expand hint for mobile */}
                        <div className="mt-3 text-right md:hidden">
                          <span className="text-[9px] text-sky-600 font-bold">
                            {isSelected ? "Thu gọn ▲" : "Xem chi tiết ▼"}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </section>
  );
}
