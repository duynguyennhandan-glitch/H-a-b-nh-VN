import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Quote, Landmark, Calendar, ShieldCheck, ArrowRight, Star, Award } from "lucide-react";

interface HeroProps {
  searchQuery: string;
}

export default function Hero({ searchQuery }: HeroProps) {
  const [activeTab, setActiveTab] = useState<"summary" | "original">("summary");
  const [quoteIndex, setQuoteIndex] = useState(0);

  const quotes = [
    {
      text: "Việt Nam lên án chủ nghĩa khủng bố dưới bất kỳ hình thức, biểu hiện hay động cơ nào, đồng thời phản đối việc áp dụng tiêu chuẩn kép trong phòng chống khủng bố.",
      author: "Công sứ Nguyễn Hải Lưu",
      title: "Phó Trưởng Phái đoàn Thường trực Việt Nam tại LHQ"
    },
    {
      text: "Cần có cách tiếp cận toàn diện, vừa tăng cường các biện pháp an ninh, vừa triệt tiêu các nguyên nhân gốc rễ của chủ nghĩa khủng bố.",
      author: "Lập trường nhất quán của Việt Nam",
      title: "Phát biểu tại Đại hội đồng LHQ ngày 02/07/2026"
    },
    {
      text: "Mọi biện pháp phòng chống khủng bố cần phù hợp với Hiến chương Liên hợp quốc và luật pháp quốc tế.",
      author: "Phái đoàn Thường trực Việt Nam",
      title: "Nguyên tắc nền tảng của hợp tác đa phương"
    }
  ];

  const highlightText = (text: string, search: string) => {
    if (!search) return text;
    const parts = text.split(new RegExp(`(${search})`, "gi"));
    return (
      <span>
        {parts.map((part, i) =>
          part.toLowerCase() === search.toLowerCase() ? (
            <mark key={i} className="bg-sky-200 text-sky-900 rounded-sm px-0.5 font-medium">
              {part}
            </mark>
          ) : (
            part
          )
        )}
      </span>
    );
  };

  const nextQuote = () => {
    setQuoteIndex((prev) => (prev + 1) % quotes.length);
  };

  const prevQuote = () => {
    setQuoteIndex((prev) => (prev - 1 + quotes.length) % quotes.length);
  };

  return (
    <section id="hero" className="pt-28 pb-16 relative overflow-hidden bg-gradient-to-b from-sky-50 via-white to-sky-50/50">
      {/* Dynamic Background Wave / Particles */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <svg className="w-full h-full" viewBox="0 0 1440 800" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,288L48,272C96,256,192,224,288,218.7C384,213,480,235,576,256C672,277,768,299,864,288C960,277,1056,235,1152,192C1248,149,1344,107,1392,85.3L1440,64L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z" fill="url(#sky-grad)"></path>
          <defs>
            <linearGradient id="sky-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0284c7" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Headline & Speech Detail Tabs */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sky-100/80 border border-sky-200 text-sky-700 text-xs font-semibold">
              <Landmark className="w-3.5 h-3.5" />
              <span>Đại hội đồng Liên hợp quốc • New York</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 font-display leading-tight">
              Việt Nam Kêu Gọi Tăng Cường <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 via-sky-500 to-sky-700">
                Hợp Tác Quốc Tế
              </span> <br />
              Chống Chủ Nghĩa Khủng Bố
            </h1>

            <p className="text-slate-600 text-sm sm:text-base max-w-2xl leading-relaxed">
              {highlightText(
                "Tại phiên họp kiểm điểm lần thứ 9 Chiến lược chống khủng bố toàn cầu của LHQ, đại diện Việt Nam khẳng định lập trường lên án mọi hành vi khủng bố và kêu gọi cách tiếp cận đa phương toàn diện.",
                searchQuery
              )}
            </p>

            {/* Quick Metadata Info Bar */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-500 bg-slate-50 p-3 rounded-2xl border border-sky-100/50">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-sky-500" />
                <span>Ngày 02/07/2026</span>
              </div>
              <div className="h-3 w-px bg-slate-200 hidden sm:block"></div>
              <div className="flex items-center gap-1.5">
                <Award className="w-4 h-4 text-sky-500" />
                <span>Kiểm điểm lần thứ 9</span>
              </div>
              <div className="h-3 w-px bg-slate-200 hidden sm:block"></div>
              <div className="flex items-center gap-1.5">
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>Lập trường Hòa bình Chính nghĩa</span>
              </div>
            </div>

            {/* Interactive Tab Switcher for Content */}
            <div className="bg-white rounded-3xl border border-sky-100/80 shadow-md overflow-hidden">
              <div className="flex border-b border-sky-100 bg-sky-50/50 p-1">
                <button
                  onClick={() => setActiveTab("summary")}
                  className={`flex-1 text-center py-2.5 text-xs font-bold rounded-2xl transition-all duration-300 cursor-pointer ${
                    activeTab === "summary"
                      ? "bg-white text-sky-700 shadow-sm"
                      : "text-slate-500 hover:text-sky-600"
                  }`}
                >
                  Tóm Tắt Khóa Cốt Lõi
                </button>
                <button
                  onClick={() => setActiveTab("original")}
                  className={`flex-1 text-center py-2.5 text-xs font-bold rounded-2xl transition-all duration-300 cursor-pointer ${
                    activeTab === "original"
                      ? "bg-white text-sky-700 shadow-sm"
                      : "text-slate-500 hover:text-sky-600"
                  }`}
                >
                  Thông Cáo Báo Chí Gốc
                </button>
              </div>

              <div className="p-6 min-h-[220px]">
                <AnimatePresence mode="wait">
                  {activeTab === "summary" ? (
                    <motion.div
                      key="summary"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="grid grid-cols-1 md:grid-cols-2 gap-4"
                    >
                      <div className="p-4 rounded-2xl bg-sky-50/50 border border-sky-100/50 flex gap-3">
                        <div className="mt-1 flex-shrink-0 w-6 h-6 rounded-lg bg-sky-600 text-white flex items-center justify-center text-xs font-bold shadow-sm">
                          1
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wide">Lên án nhất quán</h4>
                          <p className="text-slate-600 text-[11px] mt-1 leading-relaxed">
                            Lên án khủng bố dưới mọi hình thức, biểu hiện hay động cơ; phản đối việc áp dụng tiêu chuẩn kép.
                          </p>
                        </div>
                      </div>

                      <div className="p-4 rounded-2xl bg-sky-50/50 border border-sky-100/50 flex gap-3">
                        <div className="mt-1 flex-shrink-0 w-6 h-6 rounded-lg bg-sky-600 text-white flex items-center justify-center text-xs font-bold shadow-sm">
                          2
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wide">Giải quyết nguồn gốc</h4>
                          <p className="text-slate-600 text-[11px] mt-1 leading-relaxed">
                            Triệt tiêu bất bình đẳng kinh tế-xã hội, xung đột, phân biệt đối xử và bị gạt ra bên lề.
                          </p>
                        </div>
                      </div>

                      <div className="p-4 rounded-2xl bg-sky-50/50 border border-sky-100/50 flex gap-3">
                        <div className="mt-1 flex-shrink-0 w-6 h-6 rounded-lg bg-sky-600 text-white flex items-center justify-center text-xs font-bold shadow-sm">
                          3
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wide">Thượng tôn Pháp luật</h4>
                          <p className="text-slate-600 text-[11px] mt-1 leading-relaxed">
                            Mọi nỗ lực chống khủng bốt phải tương thích với Hiến chương LHQ và Luật pháp quốc tế.
                          </p>
                        </div>
                      </div>

                      <div className="p-4 rounded-2xl bg-sky-50/50 border border-sky-100/50 flex gap-3">
                        <div className="mt-1 flex-shrink-0 w-6 h-6 rounded-lg bg-sky-600 text-white flex items-center justify-center text-xs font-bold shadow-sm">
                          4
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wide">Hợp tác điều tra</h4>
                          <p className="text-slate-600 text-[11px] mt-1 leading-relaxed">
                            Yêu cầu quốc tế hỗ trợ điều tra, dẫn độ và xử lý nghiêm các đối tượng tài trợ tấn công từ hải ngoại.
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="original"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="text-xs text-slate-600 leading-relaxed max-h-[220px] overflow-y-auto space-y-3 pr-2"
                    >
                      <p>
                        <strong>Ngày 2/7/2026, tại trụ sở Liên hợp quốc ở New York (Mỹ)</strong>, Đại hội đồng Liên hợp quốc tổ chức phiên họp toàn thể kiểm điểm lần thứ 9 việc thực hiện Chiến lược chống khủng bố toàn cầu. Công sứ Nguyễn Hải Lưu, Phó Trưởng Phái đoàn Thường trực Việt Nam tại Liên hợp quốc đã tham dự và phát biểu tại phiên họp.
                      </p>
                      <p>
                        Tại phiên họp, Công sứ ghi nhận các nỗ lực của Liên hợp quốc và các nước trong phòng chống khủng bố. Đồng thời, bày tỏ quan ngại tình trạng các tổ chức khủng bố và cực đoan tăng cường lợi dụng không gian mạng, công nghệ mới nổi, cũng như các vấn đề xã hội, dân tộc, tôn giáo để cực đoan hóa, tuyển mộ, tổ chức lực lượng và kích động bạo lực xuyên biên giới.
                      </p>
                      <p>
                        Khẳng định lập trường nhất quán của Việt Nam là lên án chủ nghĩa khủng bố dưới bất kỳ hình thức nào, đại diện Việt Nam kêu gọi các quốc gia thành viên tăng cường hợp tác điều tra, truy tố và xử lý nghiêm các đối tượng tổ chức, thực hiện hoặc tài trợ cho hành vi khủng bố, bao gồm các cá nhân, tổ chức liên quan đến các vụ việc khủng bố tại Việt Nam thời gian qua.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Right: Beautiful interactive globe/peace showcase + quotation slider */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            {/* Peace Globe Visualizer SVG */}
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center rounded-full bg-gradient-to-tr from-sky-100 to-sky-50 border border-sky-100 shadow-inner group">
              {/* Outer pulsing ring */}
              <div className="absolute inset-0 rounded-full border border-sky-400/20 animate-ping opacity-45 pointer-events-none"></div>
              <div className="absolute inset-4 rounded-full border border-sky-300/30 animate-pulse opacity-60 pointer-events-none"></div>

              {/* Floating Peace Dove Element in SVG */}
              <svg viewBox="0 0 200 200" className="w-48 h-48 sm:w-56 sm:h-56 text-sky-600 drop-shadow-md relative z-10 transition-transform duration-500 group-hover:scale-105">
                {/* Globe Grid lines */}
                <circle cx="100" cy="100" r="75" fill="none" stroke="#e0f2fe" strokeWidth="2" />
                <path d="M25,100 H175 M100,25 V175" stroke="#bae6fd" strokeWidth="1" strokeDasharray="3 3" />
                <ellipse cx="100" cy="100" rx="45" ry="75" fill="none" stroke="#bae6fd" strokeWidth="1" />
                <ellipse cx="100" cy="100" rx="75" ry="35" fill="none" stroke="#bae6fd" strokeWidth="1" />

                {/* Flying peace dove (stylized vector) */}
                <path
                  d="M115,75 C108,74 100,81 94,84 C88,87 81,89 74,86 C77,91 82,96 88,97 C85,103 81,109 77,115 C83,113 89,111 94,106 C97,112 101,118 106,124 C107,117 107,110 106,103 C113,101 120,98 126,94 C120,92 114,91 108,91 C112,86 117,81 123,76 C120,76 118,76 115,75 Z"
                  fill="#0284c7"
                  className="animate-bounce"
                  style={{ animationDuration: "3s" }}
                />

                {/* Olive branch */}
                <path d="M121,78 L126,73 M123,76 L124,79 M125,74 L128,75" stroke="#10b981" strokeWidth="2" strokeLinecap="round" />
                
                {/* Connection points pulsing */}
                <circle cx="45" cy="80" r="3" fill="#0284c7" className="animate-ping" />
                <circle cx="155" cy="110" r="3.5" fill="#38bdf8" />
                <circle cx="125" cy="140" r="2.5" fill="#0ea5e9" />
                <circle cx="85" cy="45" r="3" fill="#0284c7" />
              </svg>

              {/* Float indicators */}
              <div className="absolute top-2 left-6 bg-white/90 backdrop-blur-sm border border-sky-100 rounded-xl px-2.5 py-1 text-[10px] font-bold text-sky-700 shadow-sm flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                <span>Kiên Định Lập Trường</span>
              </div>
              <div className="absolute bottom-6 right-2 bg-white/90 backdrop-blur-sm border border-sky-100 rounded-xl px-2.5 py-1 text-[10px] font-bold text-sky-700 shadow-sm flex items-center gap-1">
                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                <span>Hợp Tác Toàn Cầu</span>
              </div>
            </div>

            {/* Quote Slider */}
            <div className="mt-8 w-full max-w-sm bg-sky-50/60 rounded-3xl p-5 border border-sky-100/60 relative">
              <Quote className="w-8 h-8 text-sky-200 absolute -top-3 -left-2" />
              
              <div className="h-28 flex flex-col justify-between">
                <p className="text-xs text-slate-700 italic leading-relaxed text-center font-medium">
                  "{quotes[quoteIndex].text}"
                </p>
                <div className="text-center mt-3">
                  <span className="block text-[11px] font-bold text-sky-800">{quotes[quoteIndex].author}</span>
                  <span className="block text-[9px] text-slate-500">{quotes[quoteIndex].title}</span>
                </div>
              </div>

              {/* Slider Controls */}
              <div className="flex justify-center gap-2 mt-4">
                <button
                  onClick={prevQuote}
                  className="w-6 h-6 rounded-full bg-white border border-sky-100 text-sky-700 flex items-center justify-center hover:bg-sky-50 transition-colors text-xs cursor-pointer shadow-sm"
                >
                  &larr;
                </button>
                <div className="flex items-center gap-1">
                  {quotes.map((_, idx) => (
                    <span
                      key={idx}
                      className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                        idx === quoteIndex ? "bg-sky-600 w-3" : "bg-sky-200"
                      }`}
                    ></span>
                  ))}
                </div>
                <button
                  onClick={nextQuote}
                  className="w-6 h-6 rounded-full bg-white border border-sky-100 text-sky-700 flex items-center justify-center hover:bg-sky-50 transition-colors text-xs cursor-pointer shadow-sm"
                >
                  &rarr;
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
