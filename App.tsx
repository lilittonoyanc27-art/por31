import React, { useState } from 'react';
import { Sparkles, Trophy, Flame, Play, Star, BookOpen, Gamepad2, Award } from 'lucide-react';
import StorySection from './StorySection';
import QuizSection from './QuizSection';
import ExceptionGames from './ExceptionGames';
import ArmenianSpanishGames from './ArmenianSpanishGames';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'story' | 'quiz' | 'exceptions' | 'armenian_spanish'>('story');
  const [xp, setXp] = useState(1240); // Gamified starting default score matching design
  const [streak, setStreak] = useState(3);

  const renderContent = () => {
    switch (activeTab) {
      case 'story':
        return <StorySection />;
      case 'quiz':
        return <QuizSection />;
      case 'exceptions':
        return <ExceptionGames />;
      case 'armenian_spanish':
        return <ArmenianSpanishGames />;
      default:
        return <StorySection />;
    }
  };

  return (
    <div className="min-h-screen bg-sky-50 flex flex-col justify-between selection:bg-orange-500 selection:text-white">
      
      {/* Vibrant Header matching design template */}
      <header className="h-16 bg-gradient-to-r from-orange-500 to-amber-400 flex items-center justify-between px-4 md:px-8 shadow-lg z-20 sticky top-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-orange-600 font-extrabold text-xl shadow-sm">
            LQ
          </div>
          <div>
            <h1 className="text-white font-extrabold text-lg md:text-xl tracking-tight leading-none">
              LingoQuest: ES <span className="text-orange-100">↔</span> HY
            </h1>
            <p className="text-[10px] text-orange-100 font-mono mt-0.5 hidden sm:block">
              Pretérito Perfecto Learning Portal
            </p>
          </div>
        </div>

        {/* Navigation pill tabs exactly like the header navigation */}
        <nav className="flex gap-1 bg-white/10 p-1 rounded-full border border-white/10">
          <button
            onClick={() => setActiveTab('story')}
            className={`px-3 py-1.5 md:px-4 md:py-2 rounded-full font-bold text-xs md:text-sm transition-all duration-200 ${
              activeTab === 'story'
                ? 'bg-white text-orange-600 shadow-sm'
                : 'text-white hover:bg-white/20'
            }`}
          >
            📖 Ընթերցարան
          </button>
          
          <button
            onClick={() => setActiveTab('quiz')}
            className={`px-3 py-1.5 md:px-4 md:py-2 rounded-full font-bold text-xs md:text-sm transition-all duration-200 ${
              activeTab === 'quiz'
                ? 'bg-white text-orange-600 shadow-sm'
                : 'text-white hover:bg-white/20'
            }`}
          >
            ✍️ Վիկտորինա
          </button>

          <button
            onClick={() => setActiveTab('exceptions')}
            className={`px-3 py-1.5 md:px-4 md:py-2 rounded-full font-bold text-xs md:text-sm transition-all duration-200 ${
              activeTab === 'exceptions'
                ? 'bg-white text-orange-600 shadow-sm'
                : 'text-white hover:bg-white/20'
            }`}
          >
            🎮 Խաղեր
          </button>
        </nav>
      </header>

      {/* Main split-view container */}
      <div className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Dynamic Sidebar matching template layout */}
        <aside className="lg:col-span-3 bg-white border border-sky-100 p-5 rounded-2xl flex flex-col gap-5 shadow-xs">
          
          {/* Progress Card */}
          <div className="p-4 bg-amber-50 rounded-xl border border-amber-100">
            <span className="text-[10px] font-bold text-amber-600 uppercase tracking-wider block mb-1">
              Ընթացիկ Դասընթաց
            </span>
            <h3 className="font-bold text-slate-800 text-sm">
              Pretérito Perfecto (A1)
            </h3>
            
            {/* Mastered progress bar */}
            <div className="mt-3 h-2 bg-slate-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-orange-500 transition-all duration-1000" 
                style={{ width: '45%' }}
              />
            </div>
            
            <p className="text-[10px] mt-1 text-slate-500 italic">
              Բայերի 45%-ը յուրացված է
            </p>
          </div>

          {/* Quick reference guide card */}
          <div className="flex flex-col gap-2 p-3 bg-slate-50/50 rounded-xl border border-slate-100">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              Քերականության Բանալի`
            </p>
            <div className="flex flex-col gap-1 text-xs">
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-600">haber + <strong className="text-orange-600">ado</strong></span>
                <span className="font-mono px-1.5 bg-slate-200/60 rounded text-[9px] font-bold">-AR</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-600">haber + <strong className="text-indigo-600">ido</strong></span>
                <span className="font-mono px-1.5 bg-slate-200/60 rounded text-[9px] font-bold">-ER / -IR</span>
              </div>
            </div>
          </div>

          {/* Gamified streak tracker inside sidebar */}
          <div className="flex flex-col gap-1.5 p-3.5 bg-sky-50 rounded-xl border border-sky-100">
            <div className="flex items-center justify-between text-xs font-bold text-slate-700">
              <span>Օրյա երիտասարդ շարք`</span>
              <div className="flex items-center gap-1 text-orange-600 animate-pulse">
                <Flame className="w-3.5 h-3.5 fill-current" />
                <span>{streak} Օր</span>
              </div>
            </div>
            <div className="w-full bg-slate-200 h-1 rounded-full overflow-hidden">
              <div className="w-3/5 bg-gradient-to-r from-orange-500 to-amber-500 h-full" />
            </div>
          </div>

          {/* Active Learner badge matching template layout footer */}
          <div className="mt-2 flex items-center gap-3 p-3 bg-sky-100/65 rounded-xl border border-sky-200">
            <div className="w-10 h-10 rounded-full bg-orange-500 text-white flex items-center justify-center font-bold shadow-xs">
              🇦🇲
            </div>
            <div className="text-xs">
              <p className="font-extrabold text-slate-800">Ակտիվ Ուսանող</p>
              <p className="text-[10px] text-slate-500 font-mono">Փորձ (XP): {xp} pts</p>
            </div>
          </div>
        </aside>

        {/* Larger Main Container Workspace */}
        <main className="lg:col-span-9 space-y-6">
          
          {/* Secondary Header switcher for sub-games if exceptions or general is active */}
          {activeTab === 'exceptions' && (
            <div className="bg-gradient-to-br from-indigo-500 via-indigo-600 to-purple-700 rounded-2xl p-5 text-white shadow-md">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-xs font-mono tracking-widest bg-white/20 px-2 py-0.5 rounded uppercase font-bold text-indigo-100">
                  3 ԽԱՂԵՐԻ ՀԱՎԱՔԱԾՈՒ
                </span>
              </div>
              <h3 className="font-display font-extrabold text-xl">Pretérito Perfecto-ի բացառություններ</h3>
              <p className="text-xs text-indigo-100 mt-1 max-w-xl">
                Մարզե՛ք ձեր միտքը 3 տարբեր խաղերի միջոցով: Յուրացրե՛ք անկանոն ձևերը (visto, escrito, hecho, dicho և այլն)՝ հայերեն զուգադրմամբ։
              </p>
            </div>
          )}

          {activeTab === 'story' && (
            <div className="bg-gradient-to-br from-amber-500 via-orange-500 to-pink-600 rounded-2xl p-5 text-white shadow-md">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-xs font-mono tracking-widest bg-white/20 px-2 py-0.5 rounded uppercase font-bold text-amber-100">
                  Պատմություն և Բառարան
                </span>
              </div>
              <h3 className="font-display font-extrabold text-xl">«Pedro y su sábado»</h3>
              <p className="text-xs text-amber-100 mt-1 max-w-xl">
                Կարդացե՛ք ինտերակտիվ տեքստը, անմիջապես տեսե՛ք նախադասությունների հայերեն թարգմանությունը և բայերի բացատրությունները՝ կտտացնելով դրանց վրա։
              </p>
            </div>
          )}

          {activeTab === 'quiz' && (
            <div className="bg-gradient-to-br from-sky-500 via-blue-600 to-indigo-700 rounded-2xl p-5 text-white shadow-md">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-xs font-mono tracking-widest bg-white/20 px-2 py-0.5 rounded uppercase font-bold text-sky-100">
                  Գիտելիքի Ստուգում
                </span>
              </div>
              <h3 className="font-display font-extrabold text-xl">Պատմության Վիկտորինա</h3>
              <p className="text-xs text-sky-100 mt-1 max-w-xl">
                Ստուգե՛ք, թե որքանով եք հասկացել Պեդրոյի շաբաթ օրվա արկածները, և կիրառե՛ք Pretérito Perfecto-ն։
              </p>
            </div>
          )}

          {/* Quick sub-game switcher for Armenian-Spanish if exceptions is loaded, let's also support a beautiful tab within the view */}
          {activeTab === 'exceptions' && (
            <div className="flex items-center justify-between bg-white px-4 py-3 rounded-xl shadow-xs border border-sky-100">
              <span className="text-xs text-slate-500 font-bold">🎯 Հայերեն ↔ Իսպաներեն Խաղեր`</span>
              <button
                onClick={() => {
                  setActiveTab('armenian_spanish');
                  setXp(x => x + 10);
                }}
                className="text-xs font-bold text-orange-600 hover:text-orange-700 flex items-center gap-1 bg-orange-50 px-3 py-1.5 rounded-lg border border-orange-200 transition-colors"
              >
                Անցնել Թարգմանության Խաղերին (2 Խաղ) →
              </button>
            </div>
          )}

          {activeTab === 'armenian_spanish' && (
            <div className="flex items-center justify-between bg-white px-4 py-3 rounded-xl shadow-xs border border-sky-100">
              <span className="text-xs text-slate-500 font-bold">⚡ Անցնել բացառություններին`</span>
              <button
                onClick={() => {
                  setActiveTab('exceptions');
                  setXp(x => x + 10);
                }}
                className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 bg-indigo-50 px-3 py-1.5 rounded-lg border border-indigo-200 transition-colors"
              >
                ← Անցնել Բացառություններին (3 Խաղ)
              </button>
            </div>
          )}

          {/* Main Rendering Canvas with high-contrast frame */}
          <div className="bg-white/80 backdrop-blur-md rounded-3xl p-1 md:p-2 shadow-xl border-4 border-white">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.2 }}
                className="p-1 md:p-3"
              >
                {renderContent()}
              </motion.div>
            </AnimatePresence>
          </div>

        </main>
      </div>

      {/* Humble Footer */}
      <footer className="bg-white border-t border-slate-150 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© 2026 Իսպաներենի Ինտերակտիվ Ուսուցում - LingoQuest: Բոլոր իրավունքները պաշտպանված են։</p>
          <div className="flex gap-4">
            <span className="font-bold text-orange-500">Vibrant Learning Palette</span>
            <span>•</span>
            <span>Pretérito Perfecto (A1)</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
