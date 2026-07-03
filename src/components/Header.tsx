import { useState, useEffect } from "react";
import { Shield, Search, Globe, Flame, HeartHandshake } from "lucide-react";

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export default function Header({
  searchQuery,
  setSearchQuery,
  activeSection,
  setActiveSection,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "hero", label: "Tổng quan" },
    { id: "pillars", label: "4 Trụ cột LHQ" },
    { id: "threats", label: "Thách thức mới" },
    { id: "timeline", label: "Tiến trình Lịch sử" },
    { id: "quiz", label: "Đánh giá & Ký tên" },
  ];

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of fixed header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-sky-100 py-3"
          : "bg-white/80 backdrop-blur-sm border-b border-sky-50 py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Logo / Brand */}
          <div 
            onClick={() => handleNavClick("hero")}
            className="flex items-center gap-3.5 cursor-pointer group"
          >
            <div className="relative flex items-center justify-center w-11 h-11 rounded-full bg-sky-600 text-white shadow-md shadow-sky-100 group-hover:bg-sky-700 transition-all duration-300">
              <Shield className="w-5.5 h-5.5 absolute animate-pulse opacity-40" />
              <HeartHandshake className="w-5.5 h-5.5 relative z-10" />
            </div>
            <div>
              <span className="block text-xs sm:text-sm font-bold tracking-widest text-sky-900 uppercase font-display">
                VIỆT NAM • LIÊN HỢP QUỐC
              </span>
              <span className="block text-[10px] font-semibold text-sky-600 uppercase tracking-wider -mt-0.5">
                Phiên họp kiểm điểm lần thứ 9
              </span>
            </div>
          </div>

          {/* Nav Items - Desktop */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`pb-1 border-b-2 transition-all duration-300 cursor-pointer text-xs uppercase tracking-wider ${
                    isActive
                      ? "text-sky-600 border-sky-600 font-bold"
                      : "text-slate-500 border-transparent hover:text-sky-600 hover:border-sky-300"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Search Bar */}
          <div className="relative max-w-xs w-full sm:w-64">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-sky-400" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm thông tin lập trường..."
              className="block w-full pl-9 pr-4 py-2 border border-sky-100 rounded-xl bg-white/60 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent text-xs text-slate-700 placeholder-slate-400 transition-all duration-300 shadow-sm"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 text-[10px]"
              >
                Xóa
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
