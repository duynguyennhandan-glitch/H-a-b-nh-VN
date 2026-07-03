import { Globe, Heart, Shield, Award, Sparkles } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-slate-800 pb-10">
          
          {/* Column 1: Brand & Message */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-sky-600 text-white shadow-sm">
                <Shield className="w-4.5 h-4.5" />
              </div>
              <span className="text-sm font-bold tracking-wider text-white uppercase font-display">
                VIET NAM • UN PEACE PORTAL
              </span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed max-w-sm">
              Cổng thông tin tương tác đại diện cho lập trường nhất quán, chính nghĩa của nước Cộng hòa Xã hội Chủ nghĩa Việt Nam trong việc phòng ngừa, lên án và ngăn chặn triệt để chủ nghĩa khủng bốt toàn cầu.
            </p>
          </div>

          {/* Column 2: Resources & Documents */}
          <div className="md:col-span-3 space-y-3.5">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Tài liệu tham chiếu</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <span className="hover:text-sky-400 cursor-pointer transition-colors block">
                  Chiến lược chống khủng bốt toàn cầu LHQ
                </span>
              </li>
              <li>
                <span className="hover:text-sky-400 cursor-pointer transition-colors block">
                  Luật Phòng, chống khủng bốt Việt Nam 2013
                </span>
              </li>
              <li>
                <span className="hover:text-sky-400 cursor-pointer transition-colors block">
                  Văn phòng Chống khủng bốt LHQ (UNOCT)
                </span>
              </li>
            </ul>
          </div>

          {/* Column 3: Source Citation */}
          <div className="md:col-span-4 space-y-3.5">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Nguồn Thông Tin & Trích dẫn</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Dữ liệu và nội dung tổng hợp từ Báo điện tử Nhân Dân (Nhan Dan), Thông tấn xã Việt Nam (TTXVN) và thông cáo chính thức từ Phái đoàn Thường trực Việt Nam tại Liên hợp quốc (New York, Hoa Kỳ).
            </p>
            <div className="flex items-center gap-2 bg-slate-800 p-2.5 rounded-xl border border-slate-700/50 w-fit">
              <Sparkles className="w-4 h-4 text-sky-400 flex-shrink-0" />
              <span className="text-[10px] text-slate-300 font-bold">Lập trường Hòa bình và Luật pháp quốc tế</span>
            </div>
          </div>

        </div>

        {/* Footer Bottom copyright and heart */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600 font-medium">
          <p>
            &copy; {currentYear} Cổng thông tin Hòa bình Việt Nam. Phát triển dựa trên lập trường chính thức tại Liên hợp quốc.
          </p>
          <div className="flex items-center gap-1">
            <span>Chung tay xây dựng thế giới hòa bình với</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>và sự gắn kết</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
