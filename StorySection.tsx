import React, { useState } from 'react';
import { SENTENCES, VERB_GLOSSARY } from './data';
import { BookOpen, Sparkles, AlertCircle, Play, Info, ArrowUpRight, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function StorySection() {
  const [clickedSentenceId, setClickedSentenceId] = useState<number | null>(null);
  const [selectedVerb, setSelectedVerb] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'text' | 'verbs'>('text');

  const filteredGlossary = VERB_GLOSSARY.filter(verb =>
    verb.form.toLowerCase().includes(searchQuery.toLowerCase()) ||
    verb.infinitive.toLowerCase().includes(searchQuery.toLowerCase()) ||
    verb.translation.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div id="story-section-root" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Sidebar Info & Tabs */}
      <div id="story-sidebar" className="lg:col-span-4 space-y-6">
        <div className="bg-white p-6 rounded-2xl shadow-xs border border-slate-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg text-slate-800">Ինչպե՞ս սովորել</h3>
              <p className="text-xs text-slate-500">Ինտերակտիվ ընթերցանություն</p>
            </div>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">
            Կարդացե՛ք Պեդրոյի մասին պատմությունը իսպաներենով։ 
            <strong className="text-amber-600"> Կտտացրե՛ք ցանկացած նախադասության վրա</strong>՝ տեսնելու դրա հայերեն թարգմանությունը անմիջապես այդ նախադասության տակ։
          </p>
          <div className="mt-4 p-3.5 bg-sky-50/50 rounded-xl border border-sky-100 flex gap-3 text-xs text-sky-800">
            <Info className="w-5 h-5 flex-shrink-0 text-sky-600" />
            <p>
              Կապույտով նշված բառերը <strong>Pretérito Perfecto</strong> ժամանակաձևի բայերն են: Կտտացրե՛ք դրանց վրա՝ բայի սկզբնաձևն ու բացատրությունը տեսնելու համար։
            </p>
          </div>
        </div>

        {/* Navigation for Section */}
        <div className="bg-slate-100 p-1.5 rounded-xl flex gap-1">
          <button
            onClick={() => setActiveTab('text')}
            className={`flex-1 py-3 px-4 font-display font-medium text-sm rounded-lg transition-all duration-200 ${
              activeTab === 'text'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            📖 Պատմություն
          </button>
          <button
            onClick={() => setActiveTab('verbs')}
            className={`flex-1 py-3 px-4 font-display font-medium text-sm rounded-lg transition-all duration-200 ${
              activeTab === 'verbs'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            💡 Բառարան / Բայեր
          </button>
        </div>

        {/* Displaying Tense Quick Facts */}
        <div className="bg-gradient-to-br from-orange-500 to-amber-600 text-white p-6 rounded-2xl shadow-md">
          <div className="flex gap-2 items-center mb-3 text-orange-200">
            <Sparkles className="w-4 h-4 text-yellow-300" />
            <span className="text-xs uppercase font-mono tracking-wider text-orange-100">Կանոն</span>
          </div>
          <h4 className="font-display font-bold text-base mb-2">Pretérito Perfecto</h4>
          <p className="text-xs text-orange-50 leading-relaxed mb-4">
            Այս ժամանակաձևն օգտագործվում է ներկային առնչվող կամ վերջերս կատարված գործողությունների համար:
          </p>
          <div className="space-y-1.5 text-xs font-mono bg-black/20 p-3 rounded-lg border border-white/10">
            <div className="text-yellow-300 font-bold">Haber (ներկա) + Participio</div>
            <div className="text-amber-100">• Yo he hablado</div>
            <div className="text-amber-100">• Tú has comido</div>
            <div className="text-amber-100">• Él/Ella/Ud <span className="text-yellow-300 font-bold">ha</span> comprado</div>
            <div className="text-amber-100">• Nosotros hemos vivido</div>
            <div className="text-amber-100">• Vosotros habéis visto</div>
            <div className="text-amber-150">• Ellos/Ellas <span className="text-yellow-300 font-bold">han</span> salido</div>
          </div>
        </div>
      </div>

      {/* Main Reading Canvas */}
      <div id="story-main" className="lg:col-span-8">
        <AnimatePresence mode="wait">
          {activeTab === 'text' ? (
            <motion.div
              key="text-panel"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-white rounded-3xl p-6 md:p-8 shadow-xs border border-slate-100"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-100">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-105 mb-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Առաջադրանք: Մակարդակ A1
                  </div>
                  <h2 className="font-display font-extrabold text-2xl md:text-3xl text-slate-800">Pedro y su sábado</h2>
                  <p className="text-sm text-slate-500 mt-1">Պեդրոն և իր շաբաթ օրը</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono bg-slate-100 text-slate-600 py-1.5 px-3 rounded-lg border border-slate-200">
                    Pretérito Perfecto
                  </span>
                </div>
              </div>

              {/* Interactive Story Canvas */}
              <div className="space-y-4">
                {SENTENCES.map((sentence) => {
                  const isSelected = clickedSentenceId === sentence.id;
                  
                  // Highlight verbs helper function
                  const renderHighlightedSpanish = (text: string, verbs: typeof sentence.verbs) => {
                    let elements: React.ReactNode[] = [];
                    let remainingText = text;
                    let lastIndex = 0;

                    // Sort verbs by length descending to avoid substring collision
                    const sortedVerbs = [...verbs].sort((a, b) => b.term.length - a.term.length);

                    // A simpler way: we splits the text by verb.term
                    // But since there can be multiple verbs, let's sequentially tokenize or replace them.
                    // For safety, let's replace them carefully or look up.
                    // Let's find occurrences of verbs and wrap them
                    
                    // We can loop through each verb and find its index. For Pedro's text, we have unique matches.
                    // Let's map through words of the sentence and highlight the verb matches
                    const parts: { text: string; isVerb: boolean; verbObj?: any }[] = [];
                    
                    let tempText = text;
                    // Let's identify indices of verb terms
                    let verbPositions: { start: number; end: number; verb: any }[] = [];
                    
                    verbs.forEach(v => {
                      let idx = tempText.indexOf(v.term);
                      if (idx !== -1) {
                        verbPositions.push({
                          start: idx,
                          end: idx + v.term.length,
                          verb: v
                        });
                      }
                    });

                    // Sort positions by start ascending
                    verbPositions.sort((a, b) => a.start - b.start);

                    let currentIndex = 0;
                    verbPositions.forEach(pos => {
                      if (pos.start > currentIndex) {
                        parts.push({
                          text: tempText.substring(currentIndex, pos.start),
                          isVerb: false
                        });
                      }
                      parts.push({
                        text: tempText.substring(pos.start, pos.end),
                        isVerb: true,
                        verbObj: pos.verb
                      });
                      currentIndex = pos.end;
                    });

                    if (currentIndex < tempText.length) {
                      parts.push({
                        text: tempText.substring(currentIndex),
                        isVerb: false
                      });
                    }

                    return (
                      <span className="leading-relaxed">
                        {parts.map((p, i) => {
                          if (p.isVerb) {
                            const isSelectedVerb = selectedVerb === p.verbObj.term;
                            return (
                              <span
                                key={i}
                                onClick={(e) => {
                                  e.stopPropagation(); // prevent closing sentence
                                  setSelectedVerb(isSelectedVerb ? null : p.verbObj.term);
                                }}
                                className={`cursor-pointer inline-block px-2 py-0.5 rounded-lg font-bold font-display transition-all duration-200 border ${
                                  isSelectedVerb
                                    ? 'bg-amber-500 text-white border-amber-500 scale-105 shadow-sm font-extrabold'
                                    : 'bg-orange-50 text-orange-700 hover:bg-orange-100 border-orange-200/60'
                                }`}
                                title="Սեղմեք՝ բայի ձևը տեսնելու համար"
                              >
                                {p.text}
                              </span>
                            );
                          }
                          return <span key={i}>{p.text}</span>;
                        })}
                      </span>
                    );
                  };

                  return (
                    <div
                      key={sentence.id}
                      onClick={() => {
                        setClickedSentenceId(isSelected ? null : sentence.id);
                        setSelectedVerb(null); // Clear selected verb state on changed sentence
                      }}
                      className={`group cursor-pointer p-5 rounded-2xl transition-all duration-350 border text-left ${
                        isSelected
                          ? 'bg-amber-50/75 border-amber-200 shadow-md transform scale-[1.01]'
                          : 'bg-slate-50 hover:bg-slate-100/70 border-slate-150'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 text-slate-800 text-lg font-medium leading-relaxed">
                          {renderHighlightedSpanish(sentence.spanish, sentence.verbs)}
                        </div>
                        <div className="h-6 w-6 mt-1 flex items-center justify-center text-slate-400 group-hover:text-amber-500 transition-colors">
                          <span className="text-xs select-none">
                            {isSelected ? '▼' : '▶'}
                          </span>
                        </div>
                      </div>

                      {/* Display verb explanation if clicked inside this sentence */}
                      <AnimatePresence>
                        {isSelected && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="pt-3 mt-3 border-t border-amber-200/50 flex flex-col gap-2">
                              {/* Armenian translation */}
                              <div className="bg-white/95 py-3 px-4 rounded-xl border border-amber-100 shadow-xs">
                                <span className="text-[10px] uppercase font-mono font-bold text-amber-600 tracking-wider block mb-1">
                                  Թարգմանություն հայերեն`
                                </span>
                                <p className="text-slate-900 font-display font-extrabold text-base">
                                  {sentence.armenian}
                                </p>
                              </div>

                              {/* Interactive Verbs details */}
                              <div className="flex flex-wrap gap-2 mt-1">
                                {sentence.verbs.map((v, i) => (
                                  <div
                                    key={i}
                                    className="text-xs bg-orange-50 rounded-xl py-1.5 px-3 flex items-center gap-1.5 border border-orange-100 text-orange-900"
                                  >
                                    <span className="font-mono font-bold text-orange-600">{v.term}</span>
                                    <span className="text-orange-400">→</span>
                                    <span>սկզբնաձև: <strong className="font-mono text-amber-700">{v.infinitive}</strong> ({v.translation})</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

              {/* Floating detail box for selected verbs */}
              <AnimatePresence>
                {selectedVerb && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    className="mt-6 p-4 bg-amber-50 rounded-xl border border-amber-200 shadow-sm flex items-start gap-3"
                  >
                    <Info className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                    <div className="text-sm">
                      {(() => {
                        // Find the verb details in the glossary
                        const g = VERB_GLOSSARY.find(item => item.form === selectedVerb);
                        if (!g) return <p>Բայի մանրամասները հասանելի չեն:</p>;
                        return (
                          <div>
                            <span className="font-mono text-xs bg-amber-200/50 text-amber-800 px-2 py-0.5 rounded font-bold uppercase tracking-wider mb-1 inline-block">
                              Բայի վերլուծություն
                            </span>
                            <p className="font-display font-bold text-slate-800 text-base">
                              <span className="text-indigo-600">{g.form}</span> = {g.translation}
                            </p>
                            <p className="text-slate-600 text-xs mt-1">
                              • Սկզբնաձև (Infinitive): <strong className="font-mono text-slate-800">{g.infinitive}</strong>
                            </p>
                            <p className="text-slate-600 text-xs">
                              • Օրինակ: <span className="font-mono text-slate-800 italic">"{g.example}"</span>
                            </p>
                            <p className="text-emerald-700 text-xs mt-0.5 font-display">
                              ({g.exampleArmenian})
                            </p>
                          </div>
                        );
                      })()}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Footnote */}
              <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between text-xs text-slate-400 gap-4">
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  Ինտերակտիվ նախադասություններ: 11
                </span>
                <span>Կտտացրեք նախադասությունների վրա</span>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="verbs-panel"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-white rounded-3xl p-6 md:p-8 shadow-xs border border-slate-100"
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-100">
                <div>
                  <h2 className="font-display font-extrabold text-2xl text-slate-800">Բառարան և Բայեր</h2>
                  <p className="text-sm text-slate-500 mt-1">Պատմության մեջ հանդիպող Pretérito Perfecto ձևերը</p>
                </div>
                <div className="w-full sm:w-auto">
                  <input
                    type="text"
                    placeholder="Որոնել բայ կամ թարգմանություն..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full sm:w-64 px-4 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-colors"
                  />
                </div>
              </div>

              {/* Glossary Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredGlossary.map((verb, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-2xl border transition-all duration-200 hover:shadow-xs ${
                      verb.type === 'irregular'
                        ? 'bg-amber-50/50 border-amber-200'
                        : 'bg-slate-50/80 border-slate-100'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-mono font-bold text-lg text-slate-800">
                        {verb.form}
                      </span>
                      {verb.type === 'irregular' ? (
                        <span className="px-2 py-0.5 bg-amber-200 text-amber-800 font-bold text-[10px] uppercase font-mono tracking-wider rounded-md">
                          Անկանոն
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 bg-orange-100 text-orange-700 font-bold text-[10px] uppercase font-mono tracking-wider rounded-md">
                          Կանոնավոր
                        </span>
                      )}
                    </div>

                    <div className="space-y-1 text-sm text-slate-600">
                      <p>
                        <span className="text-xs text-slate-400">սկզբնաձև:</span>{' '}
                        <strong className="text-slate-700 font-mono text-xs">{verb.infinitive}</strong>
                      </p>
                      <p>
                        <span className="text-xs text-slate-400">նշանակում է:</span>{' '}
                        <strong className="text-orange-600 font-display">{verb.translation}</strong>
                      </p>
                      <div className="pt-2 mt-2 border-t border-slate-200/50">
                        <p className="text-slate-400 text-xs">Օրինակ տեքստից դուրս`</p>
                        <p className="font-mono text-xs text-slate-700 italic mt-0.5">
                          "{verb.example}"
                        </p>
                        <p className="text-xs text-emerald-700 font-display">
                          ({verb.exampleArmenian})
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {filteredGlossary.length === 0 && (
                <div className="text-center py-12 bg-slate-50 rounded-2xl border border-dashed border-slate-200 col-span-2">
                  <AlertCircle className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                  <p className="text-sm text-slate-500">Ոչինչ չի գտնվել ձեր որոնմամբ:</p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
