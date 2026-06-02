import React, { useState, useEffect } from 'react';
import { TRANSLATE_CHALLENGES, SENTENCES } from './data';
import { RefreshCw, CheckCircle, AlertCircle, Sparkles, Heart, HelpCircle, Trophy, HelpCircle as HelpIcon, ArrowRight, CornerDownRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function ArmenianSpanishGames() {
  const [activeGame, setActiveGame] = useState<'match' | 'builder'>('match');

  return (
    <div id="armenian-spanish-root" className="space-y-8">
      {/* Game Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-3 bg-orange-50 p-2 rounded-2xl max-w-2xl mx-auto border border-orange-100">
        <button
          onClick={() => setActiveGame('match')}
          className={`flex-1 py-3 px-4 font-display font-bold text-sm rounded-xl transition-all duration-200 flex items-center justify-center gap-2 ${
            activeGame === 'match'
              ? 'bg-orange-500 text-white shadow-md'
              : 'text-orange-950 hover:text-orange-900 bg-white hover:bg-orange-100/50'
          }`}
        >
          🗂️ 1. Համապատասխանի՛ր Զույգը
        </button>
        <button
          onClick={() => setActiveGame('builder')}
          className={`flex-1 py-3 px-4 font-display font-bold text-sm rounded-xl transition-all duration-200 flex items-center justify-center gap-2 ${
            activeGame === 'builder'
              ? 'bg-orange-500 text-white shadow-md'
              : 'text-orange-950 hover:text-orange-900 bg-white hover:bg-orange-100/50'
          }`}
        >
          🧩 2. Բառերից Նախադասություն
        </button>
      </div>

      <div className="min-h-[450px]">
        {activeGame === 'match' && <AMtoESMatchGame />}
        {activeGame === 'builder' && <AMtoESSentenceBuilder />}
      </div>
    </div>
  );
}

/* =========================================
   GAME 1: AM-TO-ES MATCHING TRANSLATION CARDS
   ========================================= */
interface MatchingCard {
  id: string; // unique key (e.g. 'am-3' or 'es-3')
  parentId: number; // sentence match identifier
  text: string;
  lang: 'am' | 'es';
}

function AMtoESMatchGame() {
  const [cards, setCards] = useState<MatchingCard[]>([]);
  const [selectedAmId, setSelectedAmId] = useState<string | null>(null);
  const [selectedEsId, setSelectedEsId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<Set<number>>(new Set());
  const [wrongGroup, setWrongGroup] = useState<string[]>([]); // list of failed IDs
  const [tries, setTries] = useState(0);
  const [isDone, setIsDone] = useState(false);

  // Take 5 items for the game
  const playSentences = SENTENCES.slice(0, 5);

  const initGame = () => {
    const amCards: MatchingCard[] = playSentences.map(item => ({
      id: `am-${item.id}`,
      parentId: item.id,
      text: item.armenian,
      lang: 'am'
    }));

    const esCards: MatchingCard[] = playSentences.map(item => ({
      id: `es-${item.id}`,
      parentId: item.id,
      text: item.spanish,
      lang: 'es'
    }));

    // Shuffle cards separately then merge, or together. Together is ultra fun!
    const combined = [...amCards, ...esCards].sort(() => Math.random() - 0.5);
    setCards(combined);
    setSelectedAmId(null);
    setSelectedEsId(null);
    setMatchedIds(new Set());
    setWrongGroup([]);
    setTries(0);
    setIsDone(false);
  };

  useEffect(() => {
    initGame();
  }, []);

  const handleCardClick = (card: MatchingCard) => {
    if (matchedIds.has(card.parentId) || wrongGroup.length > 0) return;

    if (card.lang === 'am') {
      if (selectedAmId === card.id) {
        setSelectedAmId(null); // Deselect
      } else {
        setSelectedAmId(card.id);
        if (selectedEsId) {
          checkMatch(card.id, selectedEsId);
        }
      }
    } else {
      if (selectedEsId === card.id) {
        setSelectedEsId(null); // Deselect
      } else {
        setSelectedEsId(card.id);
        if (selectedAmId) {
          checkMatch(selectedAmId, card.id);
        }
      }
    }
  };

  const checkMatch = (amId: string, esId: string) => {
    setTries(t => t + 1);
    const cardAm = cards.find(c => c.id === amId);
    const cardEs = cards.find(c => c.id === esId);

    if (cardAm && cardEs && cardAm.parentId === cardEs.parentId) {
      // SUCCESS match!
      setMatchedIds(prev => {
        const next = new Set(prev);
        next.add(cardAm.parentId);
        if (next.size === playSentences.length) {
          setIsDone(true);
        }
        return next;
      });
      setSelectedAmId(null);
      setSelectedEsId(null);
    } else {
      // FAIL matching
      setWrongGroup([amId, esId]);
      setTimeout(() => {
        setWrongGroup([]);
        setSelectedAmId(null);
        setSelectedEsId(null);
      }, 1000);
    }
  };

  return (
    <div id="am-es-match-root" className="bg-white rounded-3xl p-6 md:p-8 shadow-xs border border-sky-100 max-w-3xl mx-auto">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-sky-100 pb-4 mb-6">
        <div>
          <span className="text-xs font-semibold bg-orange-500 text-white px-2.5 py-1 rounded-md uppercase tracking-wider font-mono">
            Խաղ 1: 🗂️ Հայերենից Իսպաներեն զուգադրում
          </span>
          <h3 className="font-display font-extrabold text-xl text-slate-805 mt-1">
            Զուգակցե՛ք թարգմանությունները
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Գտե՛ք հայերեն և իսպաներեն նախադասությունների ճիշտ զույգերը:
          </p>
        </div>
        <button
          onClick={initGame}
          className="p-2 bg-orange-50 hover:bg-orange-100 text-orange-600 rounded-lg transition-colors flex items-center gap-1 text-xs font-mono font-bold"
        >
          <RefreshCw className="w-4 h-4" /> Խաղալ նորից
        </button>
      </div>

      {!isDone ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Card list */}
          {cards.map(card => {
            const isMatched = matchedIds.has(card.parentId);
            const isCurrentSelected = selectedAmId === card.id || selectedEsId === card.id;
            const isWrongMatch = wrongGroup.includes(card.id);

            let cardClass = "border-slate-200 bg-white hover:border-orange-200 hover:bg-orange-50/20 cursor-pointer shadow-xs text-slate-800";
            if (isCurrentSelected) {
              cardClass = "border-orange-400 bg-orange-50 text-orange-950   ring-2 ring-orange-400/20";
            }
            if (isMatched) {
              cardClass = "border-emerald-250 bg-emerald-50 text-emerald-800 opacity-60 cursor-default font-medium line-through";
            }
            if (isWrongMatch) {
              cardClass = "border-rose-350 bg-rose-50 text-rose-900 animate-pulse";
            }

            return (
              <div
                key={card.id}
                onClick={() => handleCardClick(card)}
                className={`p-4 rounded-xl border text-sm transition-all duration-200 ${cardClass}`}
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <span className={`text-[10px] uppercase font-bold py-0.5 px-2 rounded ${
                    card.lang === 'am' ? 'bg-orange-100 text-orange-850' : 'bg-amber-100 text-amber-850'
                  }`}>
                    {card.lang === 'am' ? 'Հայերեն' : 'Իսպաներեն'}
                  </span>
                  {isMatched && (
                    <span className="text-[10px] text-emerald-600 font-bold font-display">✓ Համընկնում</span>
                  )}
                </div>
                <p className={`font-display text-xs md:text-sm leading-relaxed ${card.lang === 'es' ? 'font-mono' : ''}`}>
                  {card.text}
                </p>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-10">
          <div className="p-4 bg-amber-50 text-amber-500 rounded-full inline-block mb-3">
            <Trophy className="w-12 h-12 text-amber-500" />
          </div>
          <h4 className="font-display font-black text-2xl text-slate-800">
            Ամփոփվել է:
          </h4>
          <p className="text-sm text-slate-600 mt-2 max-w-md mx-auto mb-6">
            Հսկայական հաջողություն: Դուք ճիշտ զուգադրեցիք բոլոր {playSentences.length} նախադասությունները {tries} փորձից!
          </p>
          <button
            onClick={initGame}
            className="px-6 py-3 bg-slate-900 text-white rounded-xl font-display font-semibold hover:bg-slate-800 transition-colors"
          >
            Խաղալ կրկին
          </button>
        </div>
      )}
    </div>
  );
}

/* =========================================
   GAME 2: TRANSLATE WORD CHIPS BUILDER
   ========================================= */
function AMtoESSentenceBuilder() {
  const [index, setIndex] = useState(0);
  const [trayChips, setTrayChips] = useState<string[]>([]);
  const [selectedChips, setSelectedChips] = useState<string[]>([]);
  const [triesCount, setTriesCount] = useState(0);
  const [hasChecked, setHasChecked] = useState(false);
  const [isMatchStatus, setIsMatchStatus] = useState(false);
  const [levelFinished, setLevelFinished] = useState(false);

  const currentChallenge = TRANSLATE_CHALLENGES[index];

  const initChallenge = () => {
    if (!currentChallenge) return;
    // Shuffle words
    const shuffled = [...currentChallenge.words].sort(() => Math.random() - 0.5);
    setTrayChips(shuffled);
    setSelectedChips([]);
    setHasChecked(false);
    setIsMatchStatus(false);
    setTriesCount(0);
  };

  useEffect(() => {
    initChallenge();
  }, [index]);

  const handleSourceChipClick = (word: string) => {
    if (hasChecked) return;
    // Remove one instance of this word from source tray
    const idx = trayChips.indexOf(word);
    if (idx !== -1) {
      const remaining = [...trayChips];
      remaining.splice(idx, 1);
      setTrayChips(remaining);
      setSelectedChips(prev => [...prev, word]);
    }
  };

  const handleSelectedChipClick = (word: string) => {
    if (hasChecked) return;
    // Remove from selected list
    const idx = selectedChips.indexOf(word);
    if (idx !== -1) {
      const remaining = [...selectedChips];
      remaining.splice(idx, 1);
      setSelectedChips(remaining);
      setTrayChips(prev => [...prev, word]);
    }
  };

  const checkSentence = () => {
    setTriesCount(c => c + 1);
    const builtSentence = selectedChips.join(' ').trim().toLowerCase();
    const correctSentence = currentChallenge.correctSpanish.trim().toLowerCase();
    
    // Clean string comparing (handling spaces/comma/points optionally as helper)
    const cleanStr = (s: string) => s.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g,"").replace(/\s+/g," ");
    const isOk = cleanStr(builtSentence) === cleanStr(correctSentence);

    setIsMatchStatus(isOk);
    setHasChecked(true);
  };

  const handleNextChallenge = () => {
    if (index + 1 < TRANSLATE_CHALLENGES.length) {
      setIndex(idx => idx + 1);
    } else {
      setLevelFinished(true);
    }
  };

  const restartBuilder = () => {
    setIndex(0);
    setLevelFinished(false);
  };

  return (
    <div id="sentence-builder-root" className="bg-white rounded-3xl p-6 md:p-8 shadow-xs border border-sky-100 max-w-2xl mx-auto">
      <div className="flex justify-between items-center pb-4 border-b border-sky-100 mb-6">
        <div>
          <span className="text-xs font-semibold bg-orange-100 text-orange-700 px-2.5 py-1 rounded-md uppercase tracking-wider font-mono">
            Խաղ 2: 🧩 Բառերի Շարք
          </span>
          <h3 className="font-display font-extrabold text-xl text-slate-805 mt-1">
            Նախադասության կառուցում
          </h3>
        </div>
        <span className="text-xs font-mono font-bold bg-orange-50 text-orange-755 py-1 px-3 rounded-lg border border-orange-200">
          Մակարդակ {index + 1} / {TRANSLATE_CHALLENGES.length}
        </span>
      </div>

      {!levelFinished && currentChallenge ? (
        <div className="space-y-6">
          {/* Target Translate Translation prompt */}
          <div className="bg-orange-50/50 border border-orange-100 rounded-2xl p-5 text-center">
            <span className="text-[10px] text-orange-600 font-mono tracking-wider block mb-1 uppercase font-bold">
              Թարգմանե՛ք այս նախադասությունը`
            </span>
            <p className="font-display font-bold text-slate-803 text-lg leading-relaxed">
              "{currentChallenge.armenian}"
            </p>
          </div>

          {/* Construction Board Area */}
          <div className="min-h-[90px] border-2 border-dashed border-slate-200 bg-slate-50/30 p-4 rounded-xl flex flex-wrap gap-2 items-center">
            {selectedChips.length === 0 ? (
              <span className="text-slate-400 text-xs italic select-none block mx-auto">
                Տեղադրե՛ք բառերը ճիշտ հերթականությամբ՝ կտտացնելով ներքևի բլոկներին։
              </span>
            ) : (
              selectedChips.map((word, i) => (
                <button
                  key={i}
                  disabled={hasChecked}
                  onClick={() => handleSelectedChipClick(word)}
                  className={`py-1.5 px-3 bg-white border border-slate-200 rounded-lg font-mono font-bold text-xs md:text-sm shadow-xs flex items-center gap-1.5 transition-all text-slate-800 ${
                    hasChecked ? 'cursor-not-allowed opacity-80' : 'hover:bg-rose-50 hover:border-rose-200'
                  }`}
                >
                  {word}
                </button>
              ))
            )}
          </div>

          {/* Word Tray (Words available) */}
          <div className="space-y-2">
            <span className="text-[10px] text-slate-400 uppercase font-mono tracking-wider">
              Բառարանային Բլոկներ`
            </span>
            <div className="flex flex-wrap gap-2 bg-slate-50 p-4 rounded-xl border border-slate-150">
              {trayChips.length === 0 && selectedChips.length === currentChallenge.words.length && !hasChecked ? (
                <span className="text-emerald-600 text-xs font-bold block mx-auto font-display">
                  ✓ Բոլոր բառերը տեղադրված են: Կտտացրե՛ք «Ստուգել» կոճակին:
                </span>
              ) : trayChips.length === 0 && selectedChips.length === currentChallenge.words.length ? (
                <span className="text-slate-400 text-xs block mx-auto font-display">
                  Բառերը տեղադրված են։
                </span>
              ) : (
                trayChips.map((word, i) => (
                  <button
                    key={i}
                    onClick={() => handleSourceChipClick(word)}
                    disabled={hasChecked}
                    className="py-2 px-3 bg-white hover:bg-slate-100 text-slate-800 border border-slate-250 rounded-lg font-mono font-bold text-xs md:text-sm shadow-xs transition-colors"
                  >
                    {word}
                  </button>
                ))
              )}
            </div>
          </div>

          {/* Action and feedback row */}
          {hasChecked && (
            <div
              className={`p-4 rounded-xl border flex gap-3 text-sm ${
                isMatchStatus 
                  ? 'bg-emerald-50 border-emerald-250 text-emerald-800' 
                  : 'bg-rose-50 border-rose-250 text-rose-800'
              }`}
            >
              {isMatchStatus ? (
                <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-5 h-5 text-rose-600 flex-shrink-0 mt-0.5" />
              )}
              <div className="flex-1">
                <h5 className="font-bold">
                  {isMatchStatus ? 'Հիանալի՛ է:' : 'Տեղի է ունեցել սխալ!'}
                </h5>
                <p className="text-xs mt-0.5 font-mono">
                  Ճիշտ ձևը: <strong className="text-orange-600">{currentChallenge.correctSpanish}</strong>
                </p>
                <div className="mt-2 flex items-start gap-1.5 p-2 bg-white/70 rounded-lg border border-slate-100 text-[11px] text-slate-500">
                  <CornerDownRight className="w-3.5 h-3.5 mt-0.5 text-orange-500 flex-shrink-0" />
                  <span>
                    Բայական վերլուծություն` <strong>{SENTENCES.find(s => s.armenian === currentChallenge.armenian)?.verbs.map(v => `${v.term} (${v.translation})`).join(', ')}</strong>
                  </span>
                </div>
              </div>
            </div>
          )}

          <div className="flex gap-3">
            {!hasChecked ? (
              <button
                onClick={checkSentence}
                disabled={selectedChips.length === 0}
                className="flex-1 py-3.5 bg-orange-500 border border-orange-450 hover:bg-orange-600 disabled:opacity-40 text-white font-display font-bold rounded-xl transition-all shadow-xs"
              >
                Ստուգել թարգմանությունը
              </button>
            ) : (
              <button
                onClick={handleNextChallenge}
                className="flex-1 py-3.5 bg-orange-500 text-white font-display font-bold rounded-xl hover:bg-orange-600 transition-colors flex items-center justify-center gap-1.5"
              >
                {index + 1 < TRANSLATE_CHALLENGES.length ? 'Հաջորդ նախադասությունը' : 'Ավարտել'}
                <ArrowRight className="w-4 h-4" />
              </button>
            )}

            {hasChecked && !isMatchStatus && (
              <button
                onClick={initChallenge}
                className="py-3.5 px-5 bg-slate-100 text-slate-700 rounded-xl hover:bg-slate-200 transition-colors font-semibold flex items-center justify-center gap-1.5 text-sm"
              >
                <RefreshCw className="w-4 h-4" /> Փորձել նորից
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="text-center py-10">
          <div className="p-4 bg-emerald-50 text-emerald-500 rounded-full inline-block mb-3">
            <Trophy className="w-12 h-12 text-amber-500" />
          </div>
          <h4 className="font-display font-black text-2xl text-slate-800">
            Ամբողջացվեց:
          </h4>
          <p className="text-sm text-slate-600 mt-2 max-w-md mx-auto mb-6">
            Դուք հաջողությամբ թարգմանեցիք և կառուցեցիք բոլոր {TRANSLATE_CHALLENGES.length} իսպաներեն Pretérito Perfecto նախադասությունները։
          </p>
          <button
            onClick={restartBuilder}
            className="px-6 py-3 bg-slate-900 text-white rounded-xl font-display font-semibold hover:bg-slate-800 transition-colors"
          >
            Վերսկսել խաղը
          </button>
        </div>
      )}
    </div>
  );
}
