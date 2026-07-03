import { useState, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { HelpCircle, CheckCircle, XCircle, Heart, Send, MapPin, Award, ArrowRight, UserCheck, Sparkles } from "lucide-react";
import { QUIZ_QUESTIONS, SIMULATED_SIGNATURES } from "../data";
import { QuizQuestion, Signature } from "../types";

export default function PeaceQuiz() {
  // Quiz states
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  // Signatures states
  const [signatures, setSignatures] = useState<Signature[]>([]);
  const [nameInput, setNameInput] = useState("");
  const [locationInput, setLocationInput] = useState("");
  const [messageInput, setMessageInput] = useState("");
  const [hasSigned, setHasSigned] = useState(false);
  const [baseSignatureCount, setBaseSignatureCount] = useState(105284);

  // Load signatures from localStorage
  useEffect(() => {
    const localSigs = localStorage.getItem("peace_signatures");
    if (localSigs) {
      setSignatures(JSON.parse(localSigs));
    } else {
      setSignatures(SIMULATED_SIGNATURES);
    }

    const signedStatus = localStorage.getItem("has_signed_peace");
    if (signedStatus === "true") {
      setHasSigned(true);
    }
  }, []);

  const handleOptionSelect = (optionIndex: number) => {
    if (isAnswered) return;
    setSelectedOption(optionIndex);
  };

  const handleAnswerSubmit = () => {
    if (selectedOption === null || isAnswered) return;
    setIsAnswered(true);

    const currentQuestion = QUIZ_QUESTIONS[currentQuestionIndex];
    if (selectedOption === currentQuestion.correctAnswerIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    setSelectedOption(null);
    setIsAnswered(false);

    if (currentQuestionIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const handleRestartQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setQuizFinished(false);
  };

  const handleSignatureSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim() || !locationInput.trim()) return;

    const newSig: Signature = {
      name: nameInput.trim(),
      location: locationInput.trim(),
      message: messageInput.trim() || "Tôi cam kết vì một thế giới hòa bình, không bạo lực cực đoan.",
      timestamp: new Date().toISOString().slice(0, 16).replace("T", " ")
    };

    const updated = [newSig, ...signatures];
    setSignatures(updated);
    localStorage.setItem("peace_signatures", JSON.stringify(updated));
    localStorage.setItem("has_signed_peace", "true");
    setHasSigned(true);
    setNameInput("");
    setLocationInput("");
    setMessageInput("");
  };

  const currentQuestion = QUIZ_QUESTIONS[currentQuestionIndex];

  return (
    <section id="quiz" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs font-bold tracking-widest text-sky-600 uppercase bg-sky-100/60 px-3 py-1.5 rounded-full border border-sky-100">
            TƯƠNG TÁC & THỂ HIỆN CHÍNH KIẾN
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 font-display mt-4 tracking-tight">
            Nâng Cao Hiểu Biết & Ký Tuyên Ngôn Hòa Bình
          </h2>
          <p className="text-slate-600 text-sm mt-3 leading-relaxed">
            Hãy thử sức với bộ câu hỏi kiến thức về Luật phòng chống khủng bố & Chiến lược LHQ, sau đó ghi danh ủng hộ thông điệp hòa bình của Việt Nam.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Column 1: Educational Interactive Quiz */}
          <div className="lg:col-span-6 bg-slate-50/50 rounded-3xl border border-sky-100/60 p-6 sm:p-8 flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center justify-between border-b border-sky-100/50 pb-4 mb-6">
                <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2 font-display">
                  <HelpCircle className="w-5 h-5 text-sky-600" />
                  Góc Trắc Nghiệm Kiến Thức
                </h3>
                <span className="text-xs font-bold text-sky-600">
                  Câu {quizFinished ? QUIZ_QUESTIONS.length : currentQuestionIndex + 1}/{QUIZ_QUESTIONS.length}
                </span>
              </div>

              <AnimatePresence mode="wait">
                {!quizFinished ? (
                  <motion.div
                    key={currentQuestionIndex}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-6"
                  >
                    {/* Progress Bar */}
                    <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                      <div
                        className="bg-sky-600 h-full transition-all duration-300"
                        style={{ width: `${((currentQuestionIndex) / QUIZ_QUESTIONS.length) * 100}%` }}
                      ></div>
                    </div>

                    {/* Question text */}
                    <h4 className="text-sm sm:text-base font-bold text-slate-800 leading-snug">
                      {currentQuestion.question}
                    </h4>

                    {/* Options */}
                    <div className="space-y-2.5">
                      {currentQuestion.options.map((option, idx) => {
                        let optionStyle = "border-slate-200 bg-white text-slate-700 hover:bg-slate-50";
                        
                        if (selectedOption === idx) {
                          optionStyle = "border-sky-500 bg-sky-50 text-sky-700 ring-2 ring-sky-500/20";
                        }

                        if (isAnswered) {
                          if (idx === currentQuestion.correctAnswerIndex) {
                            optionStyle = "border-emerald-500 bg-emerald-50 text-emerald-800 ring-2 ring-emerald-500/10";
                          } else if (selectedOption === idx) {
                            optionStyle = "border-red-500 bg-red-50 text-red-800 ring-2 ring-red-500/10";
                          } else {
                            optionStyle = "border-slate-100 bg-slate-100 text-slate-400 cursor-not-allowed";
                          }
                        }

                        return (
                          <button
                            key={idx}
                            disabled={isAnswered}
                            onClick={() => handleOptionSelect(idx)}
                            className={`w-full text-left p-4 rounded-2xl border text-xs font-semibold transition-all duration-200 flex items-center justify-between cursor-pointer ${optionStyle}`}
                          >
                            <span>{option}</span>
                            {isAnswered && idx === currentQuestion.correctAnswerIndex && (
                              <CheckCircle className="w-4.5 h-4.5 text-emerald-600 flex-shrink-0" />
                            )}
                            {isAnswered && selectedOption === idx && idx !== currentQuestion.correctAnswerIndex && (
                              <XCircle className="w-4.5 h-4.5 text-red-600 flex-shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {/* Answer and Explanation Box */}
                    {isAnswered && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`p-4 rounded-2xl border text-xs leading-relaxed ${
                          selectedOption === currentQuestion.correctAnswerIndex
                            ? "bg-emerald-50/50 border-emerald-100 text-emerald-800"
                            : "bg-red-50/50 border-red-100 text-red-800"
                        }`}
                      >
                        <span className="font-bold uppercase tracking-wider text-[10px] block mb-1">
                          {selectedOption === currentQuestion.correctAnswerIndex ? "✓ Trả lời đúng!" : "✗ Chưa chính xác!"}
                        </span>
                        <p>{currentQuestion.explanation}</p>
                      </motion.div>
                    )}
                  </motion.div>
                ) : (
                  // Quiz Results Page
                  <motion.div
                    key="results"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8 space-y-6"
                  >
                    <div className="w-20 h-20 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center mx-auto shadow-inner">
                      <Award className="w-10 h-10" />
                    </div>

                    <div>
                      <h4 className="text-lg font-bold text-slate-800 font-display">Chúc mừng bạn đã hoàn thành!</h4>
                      <p className="text-slate-500 text-xs mt-1.5 max-w-sm mx-auto">
                        Hiểu rõ các nguyên tắc an ninh đa phương và lập trường của Việt Nam chính là bước đầu tiên để cùng cộng đồng đẩy lùi tư tưởng bạo lực.
                      </p>
                    </div>

                    {/* Score badge */}
                    <div className="inline-block px-6 py-3.5 bg-sky-50 border border-sky-100 rounded-2xl">
                      <span className="block text-[10px] text-slate-500 font-bold uppercase tracking-widest">Điểm Số Của Bạn</span>
                      <span className="text-3xl font-extrabold text-sky-600">{score} / {QUIZ_QUESTIONS.length}</span>
                    </div>

                    <div className="pt-4">
                      <button
                        onClick={handleRestartQuiz}
                        className="px-6 py-2.5 rounded-2xl bg-sky-600 text-white font-bold text-xs hover:bg-sky-700 transition-colors cursor-pointer shadow-md shadow-sky-100"
                      >
                        Làm lại bộ câu hỏi
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Quiz Action Bottom Controls */}
            {!quizFinished && (
              <div className="mt-8 pt-4 border-t border-sky-100 flex items-center justify-end gap-3">
                {!isAnswered ? (
                  <button
                    disabled={selectedOption === null}
                    onClick={handleAnswerSubmit}
                    className="px-6 py-2.5 rounded-2xl bg-sky-600 text-white font-bold text-xs hover:bg-sky-700 transition-colors disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed cursor-pointer shadow-md shadow-sky-100"
                  >
                    Kiểm tra câu trả lời
                  </button>
                ) : (
                  <button
                    onClick={handleNextQuestion}
                    className="px-6 py-2.5 rounded-2xl bg-slate-800 text-white font-bold text-xs hover:bg-slate-900 transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    <span>
                      {currentQuestionIndex === QUIZ_QUESTIONS.length - 1 ? "Xem kết quả" : "Câu tiếp theo"}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Column 2: Peace Consensus Board & Signature */}
          <div className="lg:col-span-6 flex flex-col justify-between bg-sky-50/20 border border-sky-100/60 rounded-3xl p-6 sm:p-8">
            <div>
              {/* Board Header */}
              <div className="flex items-center justify-between border-b border-sky-100/50 pb-4 mb-6">
                <div>
                  <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2 font-display">
                    <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
                    Chữ Ký Đồng Thuận Hòa Bình
                  </h3>
                  <span className="block text-[10px] text-slate-500 mt-0.5">
                    Vì một thế giới phi bạo lực cực đoan và thượng tôn pháp luật
                  </span>
                </div>

                {/* Simulated live signature counter */}
                <div className="text-right">
                  <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest">Tổng đồng thuận</span>
                  <span className="text-base font-extrabold text-sky-700 font-mono animate-pulse">
                    {(baseSignatureCount + signatures.length).toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Declaration Text Box */}
              <div className="p-4 bg-white border border-sky-100 rounded-2xl mb-6">
                <span className="text-[10px] font-extrabold text-sky-600 uppercase tracking-widest block mb-1">
                  Bản Tuyên ngôn Tự nguyện
                </span>
                <p className="text-[11px] text-slate-600 leading-relaxed italic">
                  "Tôi đồng hành cùng thông điệp hòa bình của Việt Nam tại Liên hợp quốc: lên án mọi hình thức khủng bố, ủng hộ đối thoại thiện chí, tôn trọng Hiến chương LHQ, luật pháp quốc tế và cùng nỗ lực giải quyết căn nguyên bất bình đẳng xã hội để dập tắt cực đoan."
                </p>
              </div>

              {/* Form or Success message */}
              <AnimatePresence mode="wait">
                {!hasSigned ? (
                  <motion.form
                    key="sig-form"
                    onSubmit={handleSignatureSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-3.5"
                  >
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Họ & Tên</label>
                        <input
                          type="text"
                          required
                          value={nameInput}
                          onChange={(e) => setNameInput(e.target.value)}
                          placeholder="Ví dụ: Minh Quân"
                          className="w-full border border-sky-100/80 rounded-xl bg-white/80 px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent text-slate-700"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Tỉnh thành/Quốc gia</label>
                        <input
                          type="text"
                          required
                          value={locationInput}
                          onChange={(e) => setLocationInput(e.target.value)}
                          placeholder="Ví dụ: Hà Nội"
                          className="w-full border border-sky-100/80 rounded-xl bg-white/80 px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent text-slate-700"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Thông điệp hòa bình (Tùy chọn)</label>
                      <textarea
                        value={messageInput}
                        onChange={(e) => setMessageInput(e.target.value)}
                        placeholder="Nhập suy nghĩ hoặc lời nhắn của bạn..."
                        rows={2}
                        className="w-full border border-sky-100/80 rounded-xl bg-white/80 px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent text-slate-700 resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2.5 rounded-xl bg-sky-600 text-white font-bold text-xs hover:bg-sky-700 transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-md shadow-sky-100"
                    >
                      <Send className="w-3.5 h-3.5" />
                      Ký tên đóng góp tiếng nói
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="sig-success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-5 rounded-2xl bg-sky-100/40 border border-sky-200/50 text-center space-y-3 relative overflow-hidden"
                  >
                    <div className="absolute right-2 top-2">
                      <Sparkles className="w-8 h-8 text-sky-300 animate-spin" style={{ animationDuration: "12s" }} />
                    </div>
                    <div className="w-10 h-10 rounded-full bg-sky-600 text-white flex items-center justify-center mx-auto shadow-sm">
                      <UserCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-sky-800 uppercase tracking-wider">Cảm ơn chữ ký của bạn!</h4>
                      <p className="text-[11px] text-slate-600 leading-relaxed mt-1">
                        Sự đồng thuận của bạn đã được ghi nhận trên cổng lưu trữ hòa bình. Tiếng nói chung giúp loại bỏ các hình thức thù hận phi truyền thống.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Live Signatures Carousel / Feed Area */}
            <div className="mt-6 border-t border-sky-100/50 pt-5">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-3">
                Chữ ký đồng lòng mới nhất:
              </span>

              <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                {signatures.map((sig, index) => (
                  <div
                    key={index}
                    className="p-3 bg-white/95 rounded-2xl border border-sky-100/40 flex items-start gap-3 shadow-2xs hover:border-sky-200 transition-colors"
                  >
                    <div className="w-7 h-7 rounded-full bg-sky-50 text-sky-600 flex items-center justify-center text-xs font-bold flex-shrink-0">
                      {sig.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold text-slate-800">{sig.name}</span>
                        <span className="text-[9px] text-slate-400 flex items-center gap-0.5">
                          <MapPin className="w-3 h-3 text-sky-400" />
                          {sig.location}
                        </span>
                      </div>
                      <p className="text-slate-600 text-[10px] leading-relaxed italic mt-1">
                        "{sig.message}"
                      </p>
                      <span className="block text-[8px] text-slate-400 mt-1">
                        {sig.timestamp}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
