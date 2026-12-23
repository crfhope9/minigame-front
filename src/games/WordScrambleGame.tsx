
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Lightbulb,
  RotateCcw,
  Check,
  X,
  Sparkles,
  Gem,
  ArrowRight,
  Leaf,
  Flower2,
  Waves,
} from "lucide-react";

interface WordScrambleGameProps {
  onComplete: () => void;
}

const WORDS = [
  { word: "AMOR", hint: "A base da nossa relação.", emoji: "💗" },
  { word: "SORRISO", hint: "Outra coisa brilhante em vc alem dos seus olhos.", emoji: "😊" },
  { word: "CARINHO", hint: "Nois dois amamos.", emoji: "🥰" },
  { word: "SAUDADE", hint: "O que eu sinto todo dia sem vc.", emoji: "💌" },
  { word: "PARCERIA", hint: "Algo que sempre terá no nosso relacionamento.", emoji: "🤝" },
  { word: "ALEGRIA", hint: "O que eu sinto por a gente ser o casal mais feliz do mundo", emoji: "🌸" },
  { word: "PERFEITA", hint: "A palavra que te define.", emoji: "🫶" },
  { word: "ETERNIDADE", hint: "O tempo que nosso amor vai durar.", emoji: "✨" },
];

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toUpperCase()
    .trim();
}

function shuffleLetters(word: string) {
  const letters = word.split("");

  for (let i = letters.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [letters[i], letters[j]] = [letters[j], letters[i]];
  }

  if (letters.join("") === word && letters.length > 1) {
    [letters[0], letters[1]] = [letters[1], letters[0]];
  }

  return letters.map((letter, index) => ({
    id: index,
    letter,
  }));
}

export function WordScrambleGame({ onComplete }: WordScrambleGameProps) {
  const [round, setRound] = useState(0);
  const [letters, setLetters] = useState(() =>
    shuffleLetters(WORDS[0].word)
  );
  const [selected, setSelected] = useState<number[]>([]);
  const [feedback, setFeedback] = useState<"correct" | "wrong" | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [locked, setLocked] = useState(false);
  const [completed, setCompleted] = useState(false);

  const timerRef = useRef<number | null>(null);

  const current = WORDS[round];

  const answer = selected
    .map((id) => letters.find((letter) => letter.id === id)?.letter ?? "")
    .join("");

  const progress = ((round + (completed ? 1 : 0)) / WORDS.length) * 100;

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  function selectLetter(id: number) {
    if (locked || selected.includes(id)) return;

    setSelected((previous) => [...previous, id]);
    setFeedback(null);
  }

  function removeLetter(id: number) {
    if (locked) return;

    setSelected((previous) => previous.filter((item) => item !== id));
    setFeedback(null);
  }

  function checkAnswer() {
    if (locked || selected.length !== current.word.length) return;

    if (normalize(answer) === normalize(current.word)) {
      setFeedback("correct");
      setLocked(true);

      timerRef.current = window.setTimeout(() => {
        if (round === WORDS.length - 1) {
          setCompleted(true);
          return;
        }

        const nextRound = round + 1;

        setRound(nextRound);
        setLetters(shuffleLetters(WORDS[nextRound].word));
        setSelected([]);
        setFeedback(null);
        setShowHint(false);
        setLocked(false);
      }, 1100);
    } else {
      setFeedback("wrong");

      timerRef.current = window.setTimeout(() => {
        setSelected([]);
        setFeedback(null);
      }, 850);
    }
  }

  function resetGame() {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    setRound(0);
    setLetters(shuffleLetters(WORDS[0].word));
    setSelected([]);
    setFeedback(null);
    setShowHint(false);
    setLocked(false);
    setCompleted(false);
  }

  if (completed) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative mx-auto space-y-5 overflow-hidden rounded-[2rem] border-2 border-green-200 bg-gradient-to-br from-green-50 via-emerald-50 to-cyan-50 p-6 text-center shadow-[0_12px_35px_rgba(34,197,94,0.12)]"
      >
        <div className="pointer-events-none absolute -right-5 -top-5 text-8xl opacity-10">
          <span>🐸</span>
        </div>

        <motion.img
          src="/images/keroppi.png"
          alt="Keroppi"
          draggable={false}
          animate={{ y: [0, -10, 0], rotate: [-5, 5, -5] }}
          transition={{ duration: 2.5, repeat: Infinity }}
          className="mx-auto h-28 w-28 select-none object-contain"
        />

        <div className="flex justify-center gap-2 text-green-500">
          <Sparkles size={25} />
          <Waves size={25} />
          <Sparkles size={25} />
        </div>

        <div>
          <p className="mb-2 text-xs font-black uppercase tracking-[0.25em] text-green-600">
            Lagoa das palavras
          </p>

          <h2 className="text-2xl font-black text-green-700">
            Todas as palavras descobertas!
          </h2>
        </div>

        <p className="text-sm leading-relaxed text-green-700/70">
          Você resolveu os 8 desafios! Cada palavra representa um pedacinho
          bonito de uma história especial.
        </p>

        <div className="flex justify-center gap-3 text-3xl">
          💗 🌸 💌 ✨
        </div>

        <div className="mx-auto inline-flex items-center gap-3 rounded-2xl border border-yellow-200 bg-white/80 px-5 py-3 shadow-sm">
          <Gem className="text-cyan-500" size={30} />
          <div className="text-left">
            <p className="text-[10px] font-black uppercase tracking-widest text-green-500">
              Recompensa
            </p>
            <p className="font-black text-green-700">Diamante conquistado!</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onComplete}
          className="flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-green-500 to-emerald-500 p-3 font-black text-white shadow-lg shadow-green-200 transition hover:brightness-105 active:scale-[0.98]"
        >
          Receber meu diamante
          <Gem size={18} />
        </button>
      </motion.div>
    );
  }

  return (
    <div className="relative mx-auto w-full space-y-5 overflow-hidden rounded-[2rem] border-2 border-green-200 bg-gradient-to-b from-[#f4fff5] via-white to-[#edfff8] p-4 shadow-[0_12px_40px_rgba(34,197,94,0.10)] sm:p-6">

      {/* Decoração do lago */}
      <div className="pointer-events-none absolute -right-6 -top-6 text-8xl opacity-[0.08]">
        🐸
      </div>

      <div className="pointer-events-none absolute -bottom-5 -left-5 text-8xl opacity-[0.08]">
        🍃
      </div>

      <div className="pointer-events-none absolute left-3 top-36 text-green-300/30">
        <Flower2 size={23} />
      </div>

      <div className="pointer-events-none absolute bottom-48 right-3 text-cyan-300/30">
        <Waves size={25} />
      </div>

      {/* Cabeçalho */}
      <header className="relative space-y-2 text-center">
        <motion.div
          animate={{
            y: [0, -6, 0],
            rotate: [-4, 4, -4],
          }}
          transition={{ duration: 3, repeat: Infinity }}
          className="mx-auto flex h-24 w-24 items-center justify-center rounded-[2rem] border-2 border-green-200 bg-white shadow-[0_6px_20px_rgba(34,197,94,0.13)]"
        >
          <img
            src="/images/keroppi.png"
            alt="Keroppi"
            draggable={false}
            className="h-20 w-20 select-none object-contain"
          />
        </motion.div>

        <div>
          <div className="mb-2 flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-[0.25em] text-green-500">
            <Waves size={14} />
            Keroppi's Word Pond
            <Waves size={14} />
          </div>

          <h2 className="text-2xl font-black tracking-tight text-green-700 sm:text-3xl">
            Palavras Embaralhadas
          </h2>

          <p className="text-sm font-medium text-emerald-600/70">
            Organize as letras e descubra os segredos do lago!
          </p>
        </div>
      </header>

      {/* Progresso */}
      <div className="relative space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-green-700">
            <Leaf size={14} className="mr-1 inline" />
            Desafio {round + 1} de {WORDS.length}
          </span>

          <span className="rounded-full border border-green-200 bg-white px-3 py-1 text-xs font-black text-green-600 shadow-sm">
            {Math.round(progress)}%
          </span>
        </div>

        <div className="h-3 overflow-hidden rounded-full border border-green-200 bg-white p-[2px]">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-green-400 via-emerald-400 to-cyan-400"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4 }}
          />
        </div>

        <div className="flex justify-center gap-2 pt-1">
          {WORDS.map((item, index) => (
            <motion.div
              key={item.word}
              animate={
                index === round
                  ? { scale: [1, 1.25, 1] }
                  : { scale: 1 }
              }
              className={`h-3 w-3 rounded-full border ${
                index < round
                  ? "border-green-500 bg-green-500"
                  : index === round
                    ? "border-emerald-400 bg-emerald-300 ring-2 ring-emerald-100"
                    : "border-green-100 bg-white"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Palavra misteriosa */}
      <motion.div
        key={round}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-[1.7rem] border-2 border-green-100 bg-gradient-to-br from-green-50 to-cyan-50 p-5"
      >
        <div className="pointer-events-none absolute right-3 top-3 text-green-200">
          <Flower2 size={22} />
        </div>

        <div className="mb-4 text-center">
          <motion.span
            animate={{ rotate: [-5, 5, -5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-block text-4xl"
          >
            {current.emoji}
          </motion.span>

          <p className="mt-2 text-[10px] font-black uppercase tracking-[0.25em] text-green-600">
            Palavra misteriosa
          </p>

          <p className="mt-1 text-xs text-green-700/60">
            Encontre a combinação correta!
          </p>
        </div>

        {/* Espaços da resposta */}
        <div className="flex flex-wrap justify-center gap-1.5">
          {Array.from({ length: current.word.length }).map((_, index) => {
            const selectedId = selected[index];
            const selectedLetter = letters.find(
              (letter) => letter.id === selectedId
            );

            return (
              <motion.button
                key={index}
                type="button"
                whileTap={selectedId !== undefined ? { scale: 0.9 } : {}}
                onClick={() => {
                  if (selectedId !== undefined) removeLetter(selectedId);
                }}
                disabled={locked || selectedId === undefined}
                className={`
                  flex h-10 w-8 items-center justify-center rounded-xl border-2 text-base font-black shadow-sm transition
                  sm:h-12 sm:w-10 sm:text-lg
                  ${
                    selectedLetter
                      ? feedback === "correct"
                        ? "border-green-400 bg-green-100 text-green-700"
                        : feedback === "wrong"
                          ? "border-red-300 bg-red-50 text-red-500"
                          : "border-green-300 bg-white text-green-700"
                      : "border-dashed border-green-200 bg-white/70 text-green-200"
                  }
                `}
                aria-label={`Remover letra ${selectedLetter?.letter ?? ""}`}
              >
                {selectedLetter?.letter ?? "?"}
              </motion.button>
            );
          })}
        </div>

        <p className="mt-3 text-center text-[11px] font-medium text-green-600/70">
          Toque em uma letra para devolvê-la ao lago.
        </p>
      </motion.div>

      {/* Letras embaralhadas */}
      <div className="relative space-y-3">
        <div className="flex items-center justify-center gap-2">
          <Leaf size={15} className="text-green-500" />
          <p className="text-center text-sm font-black text-green-700">
            Escolha as letras na ordem certa
          </p>
          <Leaf size={15} className="text-green-500" />
        </div>

        <div className="flex min-h-24 flex-wrap items-center justify-center gap-2 rounded-[1.5rem] border-2 border-dashed border-green-200 bg-gradient-to-br from-[#f2fff4] to-[#effffc] p-4">
          {letters.map((item) => {
            const isSelected = selected.includes(item.id);

            return (
              <motion.button
                key={`${round}-${item.id}`}
                type="button"
                layout
                whileHover={!isSelected && !locked ? { y: -5, rotate: 3 } : {}}
                whileTap={{ scale: 0.88 }}
                onClick={() => selectLetter(item.id)}
                disabled={isSelected || locked}
                className={`
                  flex h-11 w-10 items-center justify-center rounded-xl border-2 text-lg font-black shadow-sm transition
                  sm:h-12 sm:w-11
                  ${
                    isSelected
                      ? "scale-90 border-green-100 bg-green-50 text-green-200 opacity-40"
                      : "border-green-300 bg-white text-green-700 shadow-[0_3px_8px_rgba(34,197,94,0.10)] hover:border-emerald-400 hover:bg-emerald-50"
                  }
                `}
              >
                {item.letter}
              </motion.button>
            );
          })}
        </div>

        <p className="text-center text-[11px] text-green-600/60">
          🐸 Toque nas pedrinhas para montar sua palavra!
        </p>
      </div>

      {/* Dica */}
      <div className="relative space-y-2">
        <button
          type="button"
          onClick={() => setShowHint((value) => !value)}
          className="flex min-h-11 w-full items-center justify-center gap-2 rounded-2xl border border-yellow-200 bg-gradient-to-r from-yellow-50 to-lime-50 p-3 text-sm font-bold text-green-700 shadow-sm transition hover:brightness-105"
        >
          <Lightbulb size={17} className="text-yellow-500" />
          {showHint ? "Esconder dica" : "Pedir uma ajudinha ao Keroppi"}
        </button>

        <AnimatePresence>
          {showHint && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: -5 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: -5 }}
              className="overflow-hidden"
            >
              <div className="rounded-2xl border border-green-200 bg-green-50 p-4 text-center text-sm font-medium text-green-700">
                <span className="mb-1 block text-xl">🐸💡</span>
                {current.hint}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Feedback */}
      <AnimatePresence mode="wait">
        {feedback === "correct" && (
          <motion.div
            key="correct"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center justify-center gap-2 rounded-2xl border border-green-200 bg-green-50 p-3 font-bold text-green-700"
          >
            <Check size={20} />
            Muito bem! Palavra descoberta!
            <Sparkles size={17} />
          </motion.div>
        )}

        {feedback === "wrong" && (
          <motion.div
            key="wrong"
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center justify-center gap-2 rounded-2xl border border-red-200 bg-red-50 p-3 font-bold text-red-500"
          >
            <X size={20} />
            Ainda não! Tente outra combinação.
          </motion.div>
        )}
      </AnimatePresence>

      {/* Botões */}
      <div className="relative grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => {
            setSelected([]);
            setFeedback(null);
          }}
          disabled={selected.length === 0 || locked}
          className="flex min-h-12 items-center justify-center gap-2 rounded-2xl border-2 border-green-200 bg-white p-3 text-sm font-bold text-green-700 transition hover:bg-green-50 disabled:opacity-40"
        >
          <RotateCcw size={16} />
          Limpar
        </button>

        <button
          type="button"
          onClick={checkAnswer}
          disabled={selected.length !== current.word.length || locked}
          className="flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-green-500 to-emerald-500 p-3 text-sm font-black text-white shadow-md shadow-green-200 transition hover:brightness-105 active:scale-[0.98] disabled:opacity-40"
        >
          Conferir
          <ArrowRight size={16} />
        </button>
      </div>

      <div className="relative flex items-center justify-center gap-2 pt-1 text-[10px] font-black uppercase tracking-[0.2em] text-green-400">
        <Waves size={13} />
        A little adventure with Keroppi
        <Waves size={13} />
      </div>
    </div>
  );
}
