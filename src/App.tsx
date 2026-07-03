import { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import PillarsVisualizer from "./components/PillarsVisualizer";
import ThreatNetwork from "./components/ThreatNetwork";
import Timeline from "./components/Timeline";
import PeaceQuiz from "./components/PeaceQuiz";
import Footer from "./components/Footer";
import { ArrowUp, Award, Globe, ShieldCheck } from "lucide-react";

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSection, setActiveSection] = useState("hero");
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor scroll to update active section in header (Scroll-Spy) & Show back-to-top button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);

      const sections = ["hero", "pillars", "threats", "timeline", "quiz"];
      const scrollPosition = window.scrollY + 200; // offset for triggers

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="min-h-screen bg-sky-50/30 font-sans text-slate-800 antialiased selection:bg-sky-500 selection:text-white border-t-8 border-sky-600">
      {/* Header Navigation */}
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      {/* Main Content Layout */}
      <main className="relative z-10">
        
        {/* Section 1: Hero & Strategic Summary */}
        <Hero searchQuery={searchQuery} />

        {/* Section 2: UN Global Counter-Terrorism Strategy (4 Pillars) */}
        <PillarsVisualizer searchQuery={searchQuery} />

        {/* Section 3: Emerging Threats & Cybersecurity Stances */}
        <ThreatNetwork searchQuery={searchQuery} />

        {/* Section 4: Timeline of Cooperation & Actions */}
        <Timeline searchQuery={searchQuery} />

        {/* Section 5: Educational Assessment & Peace Declaration Signing */}
        <PeaceQuiz />

      </main>

      {/* Footer Details */}
      <Footer />

      {/* Floating Action Elements */}
      {/* Back to top button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-6 right-6 p-3 rounded-full bg-sky-600 text-white shadow-lg hover:bg-sky-700 transition-all duration-300 z-40 border border-sky-500/10 cursor-pointer ${
          showScrollTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none"
        }`}
        aria-label="Back to top"
      >
        <ArrowUp className="w-5 h-5" />
      </button>

      {/* Subtle Floating Banner for Geopolitical Alignment */}
      <div className="fixed bottom-6 left-6 z-40 hidden sm:flex items-center gap-2 bg-white/90 backdrop-blur-sm px-3.5 py-1.5 rounded-full border border-sky-100 shadow-md">
        <span className="flex h-2 w-2 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>
        <span className="text-[10px] font-bold text-sky-800 font-display">
          LẬP TRƯỜNG CHÍNH NGHĨA • LHQ 2026
        </span>
      </div>
    </div>
  );
}
