import React, { useState } from 'react';
import { QUIZ_QUESTIONS } from './data';
import { HelpCircle, ChevronRight, RotateCcw, Trophy, Check, X, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function QuizSection() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isQuizFinished, setIsQuizFinished] = useState(false);
  const [history, setHistory] = useState<Array<{ qIndex: number; selected: string; isCorrect: boolean }>>([]);

  const currentQuestion = QUIZ_QUESTIONS[currentIdx];

  const handleOptionClick = (option: string) => {
    if (isAnswered) return;
    const isCorrect = option === currentQuestion.correctAnswer;
    setSelectedOption(option);
    setIsAnswered(true);
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
    setHistory(prev => [...prev, { qIndex: currentIdx, selected: option, isCorrect }]);
  };

  const handleNext = () => {
    if (currentIdx < QUIZ_QUESTIONS.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setIsQuizFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setIsQuizFinished(false);
    setHistory([]);
  };

  // Armenian evaluation helper
  const getEvaluation = (scoreValue: number) => {
    if (scoreValue === 5) return { text: "Գերազանց! Դուք ուշադիր կարդացել եք տեքստը:", medal: "🏆", color: "text-amber-500" };
    if (scoreValue >= 3) return { text: "Շատ լավ! Գրեթե կատարյալ է:", medal: "🥈", color: "text-orange-500" };
    return { text: "Փորձե՛ք կրկին կարդալ պատմությունը:", medal: "📚", color: "text-orange-450" };
  };

  const evalInfo = getEvaluation(score);

  return (
    <div id="quiz-section-root" className="max-w-2xl mx-auto">
      <AnimatePresence mode="wait">
        {!isQuizFinished ? (
          <motion.div
            key="quiz-card"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-white rounded-3xl p-6 md:p-8 shadow-xs border border-sky-100"
          >
            {/* Header / Info */}
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-sky-100 mb-6">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-orange-500" />
                <span className="font-display font-medium text-slate-700">Պատմության Վիկտորինա</span>
              </div>
              <span className="text-xs font-semibold bg-orange-50 text-orange-600 px-3 py-1 rounded-full border border-orange-100">
                Հարց {currentIdx + 1} / {QUIZ_QUESTIONS.length}
              </span>
            </div>

            {/* Progress bar */}
            <div className="w-full bg-slate-100 h-2 rounded-full mb-6 overflow-hidden">
              <div
                className="bg-orange-500 h-full transition-all duration-300"
                style={{ width: `${((currentIdx) / QUIZ_QUESTIONS.length) * 100}%` }}
              />
            </div>

            {/* Question Text */}
            <div className="mb-6">
              <span className="text-[10px] font-bold text-orange-500 uppercase tracking-widest block mb-1">
                Կարդացե՛ք և իրականացրե՛ք ճիշտ ընտրություն`
              </span>
              <h3 className="font-display font-bold text-xl text-slate-800 leading-snug">
                {currentQuestion.question}
              </h3>
            </div>

            {/* Options */}
            <div className="space-y-3">
              {currentQuestion.options.map((option, idx) => {
                const isSelected = selectedOption === option;
                const isCorrect = option === currentQuestion.correctAnswer;
                
                let btnStyle = "border-slate-205 hover:border-orange-200 hover:bg-orange-50/40 text-slate-700 bg-white";
                let iconEl = null;

                if (isAnswered) {
                  if (isCorrect) {
                     btnStyle = "border-emerald-300 bg-emerald-50 text-emerald-900 font-medium ring-2 ring-emerald-505/20";
                    iconEl = <Check className="w-5 h-5 text-emerald-600 flex-shrink-0" />;
                  } else if (isSelected) {
                    btnStyle = "border-rose-300 bg-rose-50 text-rose-900 ring-2 ring-rose-550/20";
                    iconEl = <X className="w-5 h-5 text-rose-600 flex-shrink-0" />;
                  } else {
                    btnStyle = "border-slate-100 bg-slate-50/50 text-slate-400 opacity-60";
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={isAnswered}
                    onClick={() => handleOptionClick(option)}
                    className={`w-full p-4 rounded-xl border text-left flex items-center justify-between gap-4 transition-all duration-200 ${btnStyle}`}
                  >
                    <span className="font-display font-medium">{option}</span>
                    {iconEl}
                  </button>
                );
              })}
            </div>

            {/* Feedback / Explanation Column */}
            <AnimatePresence>
              {isAnswered && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-6 bg-orange-50/50 border border-orange-100 p-4 rounded-xl flex gap-3 text-sm"
                >
                  <AlertCircle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-orange-950">Բացատրություն-Թարգմանություն`</span>
                    <p className="text-orange-900 italic mt-0.5 font-mono text-xs">
                      {currentQuestion.explanation}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Next buttons */}
            {isAnswered && (
              <button
                onClick={handleNext}
                className="w-full mt-6 bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white font-display font-semibold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-xs transition-colors"
              >
                {currentIdx < QUIZ_QUESTIONS.length - 1 ? 'Հաջորդ հարցը' : 'Տեսնել արդյունքը'}
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="results-card"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-white rounded-3xl p-6 md:p-8 shadow-xs border border-sky-100 text-center"
          >
            <div className="inline-block p-4 bg-orange-50 text-orange-600 rounded-full mb-4">
              <Trophy className="w-12 h-12 text-amber-500 animate-bounce" />
            </div>

            <h2 className="font-display font-black text-3xl text-slate-800">
              Արդյունքներ
            </h2>
            <div className="text-5xl font-extrabold text-orange-500 mt-2 mb-4">
              {score} / {QUIZ_QUESTIONS.length}
            </div>

            <div className="bg-orange-50 border border-orange-100 rounded-2xl p-4 max-w-sm mx-auto mb-6">
              <span className="text-3xl block mb-1">{evalInfo.medal}</span>
              <p className="font-display font-semibold text-slate-800">{evalInfo.text}</p>
            </div>

            {/* Detailed answers breakdown */}
            <div className="text-left space-y-3 mb-8">
              <h4 className="font-display font-bold text-sm text-slate-500 tracking-wider uppercase">
                Պատասխանների ամփոփում`
              </h4>
              {QUIZ_QUESTIONS.map((q, idx) => {
                const h = history[idx];
                const wasCorrect = h?.isCorrect;
                return (
                  <div key={idx} className="p-3 rounded-xl border border-sky-100 bg-sky-50/50 text-xs">
                    <p className="font-semibold text-slate-700 mb-1">{q.question}</p>
                    <div className="flex flex-col gap-1 text-slate-500">
                      <div>
                        Ձեր պատասխանը:{' '}
                        <span className={`font-medium ${wasCorrect ? 'text-emerald-600' : 'text-rose-600'}`}>
                          {h?.selected}
                        </span>
                      </div>
                      {!wasCorrect && (
                        <div>
                          Ճիշտ պատասխանը:{' '}
                          <span className="text-emerald-600 font-medium">
                            {q.correctAnswer}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              onClick={handleRestart}
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-display font-semibold py-4 rounded-xl flex items-center justify-center gap-2 shadow-xs transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Հանձնել նորից
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
