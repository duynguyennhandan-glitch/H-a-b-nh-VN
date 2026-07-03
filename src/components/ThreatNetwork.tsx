import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Cpu, Globe, Users, AlertOctagon, HelpCircle, ShieldAlert, Sparkles, TrendingUp, AlertCircle } from "lucide-react";
import { EMERGING_THREATS } from "../data";
import { ThreatFactor } from "../types";

interface ThreatNetworkProps {
  searchQuery: string;
}

export default function ThreatNetwork({ searchQuery }: ThreatNetworkProps) {
  const [activeThreatId, setActiveThreatId] = useState<string>("threat-cyber");

  const renderIcon = (iconName: string, className: string) => {
    switch (iconName) {
      case "Cpu":
        return <Cpu className={className} />;
      case "Globe":
        return <Globe className={className} />;
      case "Users":
        return <Users className={className} />;
      case "AlertOctagon":
        return <AlertOctagon className={className} />;
      default:
        return <HelpCircle className={className} />;
    }
  };

  const activeThreat = EMERGING_THREATS.find((t) => t.id === activeThreatId) || EMERGING_THREATS[0];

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
    <section id="threats" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs font-bold tracking-widest text-sky-600 uppercase bg-sky-100/60 px-3 py-1.5 rounded-full border border-sky-100">
            CẢNH BÁO AN NINH & NGUY CƠ MỚI
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 font-display mt-4 tracking-tight">
            Thách Thức Phi Truyền Thống Trong Kỷ Nguyên Mới
          </h2>
          <p className="text-slate-600 text-sm mt-3 leading-relaxed">
            Bộ Công an Việt Nam và Phái đoàn Thường trực tại LHQ chỉ ra các mối đe dọa từ bên ngoài và lợi dụng mạng xã hội để kích động cực đoan hóa, đòi hỏi phản ứng đa quốc gia quyết liệt.
          </p>
        </div>

        {/* Two Column Layout: Interactive Flow Network & Threat Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Column 1: Interactive SVG Vector Map / Threat Node graph */}
          <div className="lg:col-span-6 bg-slate-50/50 rounded-3xl border border-sky-100/50 p-6 flex flex-col justify-between relative overflow-hidden min-h-[400px]">
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-sky-600" />
                  Sơ đồ Phân tích Luồng Đe dọa & Phòng thủ
                </h3>
                <span className="text-[10px] bg-sky-100 text-sky-700 px-2 py-0.5 rounded-full font-bold">
                  Tương tác trực quan
                </span>
              </div>
              <p className="text-slate-500 text-[11px] leading-relaxed mb-6">
                Nhấp vào các biểu tượng nhấp nháy trên đồ họa để theo dõi cách thức các vector đe dọa (đặc biệt là không gian mạng) thâm nhập và cơ chế chống khủng bốt đa lớp của Việt Nam.
              </p>
            </div>

            {/* Interactive Flow Diagram in SVG */}
            <div className="flex-1 flex items-center justify-center relative py-6">
              <svg viewBox="0 0 400 240" className="w-full max-w-sm drop-shadow-sm">
                {/* Connections Lines */}
                <path d="M70,120 L160,70" stroke="#bae6fd" strokeWidth="2" strokeDasharray="3 3" className="animate-[dash_10s_linear_infinite]" />
                <path d="M70,120 L160,170" stroke="#bae6fd" strokeWidth="2" strokeDasharray="3 3" />
                <path d="M330,120 L240,70" stroke="#0284c7" strokeWidth="2" />
                <path d="M330,120 L240,170" stroke="#0284c7" strokeWidth="2" />
                <path d="M160,70 L240,70" stroke="#10b981" strokeWidth="1.5" strokeDasharray="2 2" />
                <path d="M160,170 L240,170" stroke="#10b981" strokeWidth="1.5" strokeDasharray="2 2" />

                {/* Left: The Outward Threat Base */}
                <g className="cursor-pointer" onClick={() => setActiveThreatId("threat-infiltration")}>
                  <circle cx="70" cy="120" r="30" fill="#fef2f2" stroke="#fca5a5" strokeWidth="1.5" />
                  <circle cx="70" cy="120" r="30" fill="none" stroke="#ef4444" strokeWidth="1" className="animate-ping opacity-30" />
                  <Globe className="w-6 h-6 text-red-500" x="57" y="107" />
                  <text x="70" y="162" textAnchor="middle" className="text-[9px] fill-slate-500 font-bold">Môi trường Ngoài</text>
                </g>

                {/* Cyber Portal Node */}
                <g className="cursor-pointer" onClick={() => setActiveThreatId("threat-cyber")}>
                  <circle cx="160" cy="70" r="24" fill={activeThreatId === "threat-cyber" ? "#0284c7" : "#f0f9ff"} stroke="#38bdf8" strokeWidth="2" />
                  {activeThreatId === "threat-cyber" && (
                    <circle cx="160" cy="70" r="24" fill="none" stroke="#0ea5e9" strokeWidth="1" className="animate-ping opacity-50" />
                  )}
                  <Cpu className={`w-5.5 h-5.5 ${activeThreatId === "threat-cyber" ? "text-white" : "text-sky-600"}`} x="149.25" y="59.25" />
                  <text x="160" y="105" textAnchor="middle" className="text-[8px] fill-slate-500 font-medium">Không gian mạng</text>
                </g>

                {/* Infiltration Border Node */}
                <g className="cursor-pointer" onClick={() => setActiveThreatId("threat-infiltration")}>
                  <circle cx="160" cy="170" r="24" fill={activeThreatId === "threat-infiltration" ? "#0284c7" : "#f0f9ff"} stroke="#38bdf8" strokeWidth="2" />
                  {activeThreatId === "threat-infiltration" && (
                    <circle cx="160" cy="170" r="24" fill="none" stroke="#0ea5e9" strokeWidth="1" className="animate-ping opacity-50" />
                  )}
                  <Globe className={`w-5.5 h-5.5 ${activeThreatId === "threat-infiltration" ? "text-white" : "text-sky-600"}`} x="149.25" y="159.25" />
                  <text x="160" y="205" textAnchor="middle" className="text-[8px] fill-slate-500 font-medium">Biên giới / Quá cảnh</text>
                </g>

                {/* Defensive Shield Node: Vietnam Law */}
                <g className="cursor-pointer" onClick={() => setActiveThreatId("threat-exploitation")}>
                  <circle cx="240" cy="70" r="24" fill={activeThreatId === "threat-exploitation" ? "#0284c7" : "#e0f2fe"} stroke="#0ea5e9" strokeWidth="2" />
                  <Users className={`w-5.5 h-5.5 ${activeThreatId === "threat-exploitation" ? "text-white" : "text-sky-700"}`} x="229.25" y="59.25" />
                  <text x="240" y="105" textAnchor="middle" className="text-[8px] fill-slate-500 font-medium">Xã hội / Tôn giáo</text>
                </g>

                {/* Anti-Double-Standards Collaboration Node */}
                <g className="cursor-pointer" onClick={() => setActiveThreatId("threat-double-standards")}>
                  <circle cx="240" cy="170" r="24" fill={activeThreatId === "threat-double-standards" ? "#0284c7" : "#e0f2fe"} stroke="#0ea5e9" strokeWidth="2" />
                  <AlertOctagon className={`w-5.5 h-5.5 ${activeThreatId === "threat-double-standards" ? "text-white" : "text-sky-700"}`} x="229.25" y="159.25" />
                  <text x="240" y="205" textAnchor="middle" className="text-[8px] fill-slate-500 font-medium">Tuyên chiến tiêu chuẩn kép</text>
                </g>

                {/* Right: The Peaceful Protection (Vietnam Shield) */}
                <g>
                  <circle cx="330" cy="120" r="30" fill="#f0fdf4" stroke="#86efac" strokeWidth="1.5" />
                  <circle cx="330" cy="120" r="30" fill="none" stroke="#22c55e" strokeWidth="1" className="animate-pulse opacity-40" />
                  <path d="M330,105 L342,111 L338,125 L330,131 L322,125 L318,111 Z" fill="#16a34a" />
                  <text x="330" y="162" textAnchor="middle" className="text-[9px] fill-slate-500 font-bold">Nội bộ An bình</text>
                </g>
              </svg>
            </div>

            {/* Quick Indicator bottom */}
            <div className="mt-4 pt-3 border-t border-sky-100 flex items-center gap-2 text-[10px] text-slate-500 font-semibold justify-center">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-red-400" /> Nguy cơ
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-sky-400" /> Vector Trung chuyển
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-400" /> Lá chắn Việt Nam
            </div>
          </div>

          {/* Column 2: Threat Detail Card with Interactive Stats & Stances */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            {/* Navigation tabs inside list */}
            <div className="grid grid-cols-2 gap-2.5 mb-4">
              {EMERGING_THREATS.map((threat) => (
                <button
                  key={threat.id}
                  onClick={() => setActiveThreatId(threat.id)}
                  className={`p-3.5 rounded-2xl border text-left transition-all duration-300 flex items-center gap-3 cursor-pointer ${
                    activeThreatId === threat.id
                      ? "bg-sky-600 text-white border-sky-600 shadow-md shadow-sky-100/50"
                      : "bg-slate-50 hover:bg-slate-100/80 border-slate-100 text-slate-700"
                  }`}
                >
                  <div className={`p-2 rounded-xl flex-shrink-0 ${
                    activeThreatId === threat.id ? "bg-white/20 text-white" : "bg-sky-50 text-sky-600"
                  }`}>
                    {renderIcon(threat.icon, "w-4.5 h-4.5")}
                  </div>
                  <span className="text-[11px] font-bold line-clamp-1 leading-snug">
                    {threat.title}
                  </span>
                </button>
              ))}
            </div>

            {/* Main Interactive Details Box */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeThreatId}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="bg-white rounded-3xl border border-sky-100 p-6 flex-1 flex flex-col justify-between shadow-lg shadow-sky-50/50"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-sky-50 pb-4 mb-5">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 bg-sky-50 text-sky-600 rounded-xl">
                        {renderIcon(activeThreat.icon, "w-5 h-5")}
                      </div>
                      <h4 className="text-sm font-bold text-slate-800 font-display">
                        {highlightMatch(activeThreat.title, searchQuery)}
                      </h4>
                    </div>

                    {/* Threat / Risk level meter */}
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                        Mức Độ Nguy Cơ:
                      </span>
                      <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${
                        activeThreat.riskLevel === "Cao"
                          ? "bg-red-50 text-red-600 border border-red-100"
                          : "bg-amber-50 text-amber-600 border border-amber-100"
                      }`}>
                        {activeThreat.riskLevel}
                      </span>
                    </div>
                  </div>

                  {/* Description Box */}
                  <div className="space-y-4">
                    <div>
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1">
                        Tình hình & Phương thức đe dọa
                      </span>
                      <p className="text-slate-600 text-xs leading-relaxed">
                        {highlightMatch(activeThreat.description, searchQuery)}
                      </p>
                    </div>

                    {/* Vietnam's Official Stance Block */}
                    <div className="p-4 rounded-2xl bg-sky-50/50 border border-sky-100/50 relative overflow-hidden">
                      <div className="absolute right-2 -top-1 opacity-10">
                        <TrendingUp className="w-16 h-16 text-sky-600" />
                      </div>
                      <span className="text-[10px] font-bold text-sky-700 uppercase tracking-widest block mb-1.5 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5" />
                        Lập trường giải quyết của Việt Nam
                      </span>
                      <p className="text-slate-700 text-xs leading-relaxed font-medium">
                        {highlightMatch(activeThreat.vietnamStance, searchQuery)}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Critical Caution Note */}
                <div className="mt-6 pt-4 border-t border-sky-50 flex items-start gap-2.5 text-[10px] text-amber-700 font-semibold bg-amber-50/50 p-3 rounded-2xl border border-amber-100/30">
                  <AlertCircle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                  <p className="leading-relaxed">
                    Đại sứ Nguyễn Hải Lưu nhấn mạnh: Chỉ có đối thoại tôn trọng lẫn nhau, trao đổi thông tin kỹ thuật và nâng cao năng lực cho các nước đang phát triển mới triệt tiêu được các nguy cơ trên.
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
