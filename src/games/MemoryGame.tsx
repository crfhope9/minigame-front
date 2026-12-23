
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  RotateCcw,
  Star,
  Sparkles,
  Heart,
  Check,
} from "lucide-react";
import { Emoji } from "../components/Emoji";

interface MemoryGameProps {
  onComplete: () => void;
}

const SYMBOLS = ["💗", "🌸", "🦋", "🌙", "🎀", "✨"];

function shuffleCards() {
  return [...SYMBOLS, ...SYMBOLS]
    .map((symbol, index) => ({
      id: index,
      symbol,
    }))
    .sort(() => Math.random() - 0.5);
}

export function MemoryGame({ onComplete }: MemoryGameProps) {
  const [cards, setCards] = useState(shuffleCards);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);
  const [finished, setFinished] = useState(false);

  function selectCard(index: number) {
    if (
      locked ||
      flipped.includes(index) ||
      matched.includes(index) ||
      finished
    ) return;

    if (flipped.length === 0) {
      setFlipped([index]);
      return;
    }

    const first = flipped[0];
    setFlipped([first, index]);
    setMoves((value) => value + 1);

    if (cards[first].symbol === cards[index].symbol) {
      const updated = [...matched, first, index];
      setMatched(updated);
      setFlipped([]);

      if (updated.length === cards.length) {
        setFinished(true);
      }
    } else {
      setLocked(true);

      window.setTimeout(() => {
        setFlipped([]);
        setLocked(false);
      }, 850);
    }
  }

  function restart() {
    setCards(shuffleCards());
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setLocked(false);
    setFinished(false);
  }

  const pairsFound = matched.length / 2;
  const progress = (pairsFound / 6) * 100;

  return (
    <div className="relative space-y-5 overflow-hidden rounded-[2rem] border border-pink-200 bg-gradient-to-b from-[#fff8fc] via-white to-[#fff0f8] p-4 shadow-[0_12px_40px_rgba(236,72,153,0.10)] sm:p-6">

      {/* Decoração */}
      <div className="pointer-events-none absolute -right-8 -top-8 text-7xl opacity-10">
        <Emoji>🎀</Emoji>
      </div>
      <div className="pointer-events-none absolute -bottom-5 -left-5 text-7xl opacity-10">
        <Emoji>🌸</Emoji>
      </div>

      {/* Cabeçalho */}
      <header className="relative space-y-2 text-center">
        <motion.div
          animate={{ rotate: [-8, 8, -8], y: [0, -4, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl border-2 border-pink-200 bg-white text-4xl shadow-md"
        >
          <Emoji>🎀</Emoji>
        </motion.div>

        <div>
          <div className="mb-1 flex items-center justify-center gap-2 text-xs font-black uppercase tracking-[0.25em] text-pink-400">
            <Sparkles size={13} />
            Hello Kitty Collection
            <Sparkles size={13} />
          </div>

          <h2 className="text-2xl font-black tracking-tight text-pink-600 sm:text-3xl">
            Álbum de Figurinhas
          </h2>

          <p className="mt-1 text-sm font-medium text-pink-800/60">
            Encontre os seis pares e complete sua coleção!
          </p>
        </div>
      </header>

      {/* Estatísticas */}
      <div className="relative grid grid-cols-2 gap-3">
        <div className="rounded-2xl border border-pink-100 bg-white p-3 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-pink-400">
            <Heart size={14} />
            Coleção
          </div>
          <div className="mt-1 text-2xl font-black text-pink-600">
            {pairsFound}
            <span className="text-sm font-bold text-pink-300"> / 6</span>
          </div>
        </div>

        <div className="rounded-2xl border border-purple-100 bg-white p-3 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-400">
            <Star size={14} />
            Jogadas
          </div>
          <div className="mt-1 text-2xl font-black text-purple-600">
            {moves}
          </div>
        </div>
      </div>

      {/* Progresso */}
      <div className="relative space-y-2">
        <div className="flex items-center justify-between text-xs font-bold text-pink-500">
          <span>Seu álbum está ficando lindo!</span>
          <span>{Math.round(progress)}%</span>
        </div>

        <div className="h-3 overflow-hidden rounded-full border border-pink-100 bg-white p-[2px]">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-pink-400 to-purple-400"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4 }}
          />
        </div>
      </div>

      {/* Área das cartas */}
      <div className="relative rounded-[1.7rem] border-2 border-dashed border-pink-200 bg-[#fff5fa] p-3 sm:p-4">
        <div className="mb-4 flex items-center justify-center gap-2">
          <span className="h-px flex-1 bg-pink-200" />
          <span className="text-xs font-black uppercase tracking-widest text-pink-400">
            ✦ Cartinhas mágicas ✦
          </span>
          <span className="h-px flex-1 bg-pink-200" />
        </div>

        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-4">
          {cards.map((card, index) => {
            const isOpen =
              flipped.includes(index) || matched.includes(index);

            const isMatched = matched.includes(index);

            return (
              <motion.button
                key={card.id}
                type="button"
                whileHover={!isOpen && !locked ? { y: -4, scale: 1.03 } : {}}
                whileTap={{ scale: 0.94 }}
                onClick={() => selectCard(index)}
                disabled={isOpen || locked || finished}
                aria-label={
                  isOpen ? `Carta ${card.symbol}` : "Carta fechada"
                }
                className={[
                  "group relative aspect-square min-h-0 overflow-hidden rounded-2xl border-[3px] transition-colors duration-300",
                  "flex items-center justify-center",
                  isMatched
                    ? "border-green-200 bg-gradient-to-br from-green-50 to-emerald-100 shadow-[0_4px_12px_rgba(34,197,94,0.12)]"
                    : isOpen
                      ? "border-pink-200 bg-white shadow-inner"
                      : "border-white bg-gradient-to-br from-pink-400 via-pink-500 to-purple-400 shadow-[0_5px_12px_rgba(219,39,119,0.20)] ring-2 ring-pink-200",
                ].join(" ")}
              >
                {/* Detalhes das bordas */}
                <span className="pointer-events-none absolute left-1 top-1 text-[9px] text-white/70">
                  ✦
                </span>
                <span className="pointer-events-none absolute bottom-1 right-1 text-[9px] text-white/70">
                  ✦
                </span>

                <AnimatePresence mode="wait">
                  {isOpen ? (
                    <motion.div
                      key="front"
                      initial={{ rotateY: 90, opacity: 0, scale: 0.6 }}
                      animate={{ rotateY: 0, opacity: 1, scale: 1 }}
                      exit={{ rotateY: -90, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="flex h-full w-full flex-col items-center justify-center gap-1"
                    >
                      <span className="text-3xl sm:text-4xl">
                        <Emoji>{card.symbol}</Emoji>
                      </span>

                      {isMatched && (
                        <span className="flex items-center gap-1 rounded-full bg-green-100 px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-green-600">
                          <Check size={10} />
                          Completo
                        </span>
                      )}
                    </motion.div>
                  ) : (
                    <motion.div
                      key="back"
                      initial={{ rotateY: -90, opacity: 0 }}
                      animate={{ rotateY: 0, opacity: 1 }}
                      exit={{ rotateY: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="flex flex-col items-center justify-center gap-1"
                    >
                      <img
  src="/images/kuromi.png"
  alt="Kuromi"
  draggable={false}
  className="h-12 w-12 select-none object-contain drop-shadow-md sm:h-14 sm:w-14"
/>

<span className="text-[9px] font-black uppercase tracking-[0.2em] text-white/90">
  
</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {isMatched && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="pointer-events-none absolute right-1 top-1"
                  >
                    <Star size={13} fill="#86efac" className="text-green-500" />
                  </motion.div>
                )}
              </motion.button>
            );
          })}
        </div>

        <p className="mt-4 text-center text-xs font-medium text-pink-400">
          <Emoji>💌</Emoji> Cada par encontrado é uma nova figurinha!
        </p>
      </div>

      {/* Reiniciar */}
      <button
        onClick={restart}
        disabled={finished}
        className="relative flex min-h-11 w-full items-center justify-center gap-2 rounded-2xl border-2 border-pink-200 bg-white px-4 py-2.5 text-sm font-bold text-pink-500 shadow-sm transition hover:border-pink-300 hover:bg-pink-50 disabled:opacity-40"
      >
        <RotateCcw size={16} />
        Embaralhar figurinhas novamente
      </button>

      {/* Vitória */}
      <AnimatePresence>
        {finished && (
          <motion.div
            initial={{ opacity: 0, y: 25, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="relative overflow-hidden rounded-[1.7rem] border-2 border-pink-200 bg-gradient-to-br from-pink-100 via-white to-purple-100 p-5 text-center shadow-lg"
          >
            <motion.div
              animate={{ rotate: [0, 12, -12, 0], scale: [1, 1.12, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mb-3 text-5xl"
            >
              <Emoji>🏆</Emoji>
            </motion.div>

            <div className="mb-2 flex items-center justify-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-pink-400">
              <Sparkles size={14} />
              Coleção completa
              <Sparkles size={14} />
            </div>

            <h3 className="text-2xl font-black text-pink-600">
              Que memória perfeita!
            </h3>

            <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-pink-800/70">
              Você encontrou todas as figurinhas mágicas!
              Seu álbum está completo e merece uma estrelinha especial.
            </p>

            <div className="my-4 inline-flex items-center gap-3 rounded-2xl border border-yellow-200 bg-white/80 px-5 py-3 shadow-sm">
              <span className="text-3xl">
                <Emoji>⭐</Emoji>
              </span>
              <div className="text-left">
                <p className="text-[10px] font-black uppercase tracking-widest text-yellow-500">
                  Recompensa
                </p>
                <p className="font-black text-pink-600">
                  Token Estrela
                </p>
              </div>
            </div>

            <button
              onClick={onComplete}
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-500 px-4 py-3 font-black text-white shadow-md transition hover:brightness-105 active:scale-[0.98]"
            >
              Continuar aventura
              <Emoji>🌸</Emoji>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
