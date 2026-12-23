
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Lock,
  Unlock,
  KeyRound,
  Sparkles,
  Heart,
  Lightbulb,
  Cookie,
  Gift,
  Star,
  Check,
} from "lucide-react";

interface ChestGameProps {
  onComplete: () => void;
}

const riddles = [
  {
    question: "Qual programa perfeito para o nosso fim de semana?",
    options: [
      "Passear, comer comidinhas, assistir filmes e mimir agarradinhos",
      "Ficar o dia inteiro em casa assistindo TikTok",
      "Dormir o dia inteiro",
      "Ficar o dia todo fazendo faxina",
    ],
    answer: 0,
    hint: "Pense em um dia cheio de momentos juntinhos, com comida gostosa e muito carinho. 🍿",
  },
  {
    question: "O que não pode faltar de jeito nenhum na nossa relação?",
    options: [
      "Dinheiro e bens materiais",
      "Amor, carinho e respeito",
    ],
    answer: 1,
    hint: "É aquilo que faz uma relação ser especial e que não pode faltar entre duas pessoas. 💛",
  },
  {
    question: "Como a gente sempre tem que agir quando discutimos?",
    options: [
      "Ignorar o outro e ficar o dia todo sem se falar",
      "Não pedir desculpas e não assumir o erro",
      "Conversar, se desculpar e depois ficar felizes juntos",
    ],
    answer: 2,
    hint: "O segredo é conversar, reconhecer os erros e cuidar um do outro. 🥰",
  },
];

export function ChestGame({ onComplete }: ChestGameProps) {
  const [current, setCurrent] = useState(0);
  const [unlocked, setUnlocked] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [finished, setFinished] = useState(false);

  const riddle = riddles[current];

  function checkAnswer() {
    if (selected === null || unlocked.includes(current)) return;

    if (selected === riddle.answer) {
      const updated = [...unlocked, current];

      setUnlocked(updated);
      setFeedback("Acertou! Mais um cadeado aberto! 🍮");

      setTimeout(() => {
        if (current === riddles.length - 1) {
          setFinished(true);
        } else {
          setCurrent((value) => value + 1);
          setSelected(null);
          setShowHint(false);
          setFeedback("");
        }
      }, 1100);
    } else {
      setFeedback("Hmmm... não foi dessa vez! Tente novamente. 🍪");
    }
  }

  function restart() {
    setCurrent(0);
    setUnlocked([]);
    setSelected(null);
    setShowHint(false);
    setFeedback("");
    setFinished(false);
  }

  return (
    <div className="mx-auto w-full max-w-xl text-center text-amber-950">

      {/* CABEÇALHO POMPOMPURIN */}
      <div className="relative mb-5 overflow-hidden rounded-[2rem] border-2 border-amber-200 bg-gradient-to-br from-amber-100 via-yellow-50 to-orange-100 p-5 shadow-lg">

        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-yellow-300/40 blur-2xl" />
        <div className="absolute -bottom-10 -left-10 h-36 w-36 rounded-full bg-orange-200/50 blur-2xl" />

        <div className="relative z-10 flex items-center justify-center gap-4">

          <motion.img
            src="/images/pompom.png"
            alt="Pompompurin"
            draggable={false}
            className="h-28 w-28 object-contain drop-shadow-lg sm:h-36 sm:w-36"
            animate={{
              y: [0, -8, 0],
              rotate: [-3, 3, -3],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <div className="text-left">
            <span className="inline-flex items-center gap-1 rounded-full border border-amber-300 bg-white/70 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-amber-700">
              <Star className="h-3 w-3 fill-current" />
              Fase 05
            </span>

            <h2 className="mt-2 text-2xl font-black leading-tight text-amber-900 sm:text-3xl">
              Pompompurin's
              <span className="block text-amber-600">
                Sweet Treasure
              </span>
            </h2>

            <p className="mt-2 text-xs font-semibold text-amber-700 sm:text-sm">
              Um docinho de mistério!
            </p>
          </div>
        </div>

        <div className="relative z-10 mt-4 flex justify-center gap-2">
          <span className="rounded-full bg-white/70 px-3 py-1 text-xs font-bold text-amber-800">
            🍮 Pudim
          </span>
          <span className="rounded-full bg-white/70 px-3 py-1 text-xs font-bold text-amber-800">
            🍪 Biscoitos
          </span>
          <span className="rounded-full bg-white/70 px-3 py-1 text-xs font-bold text-amber-800">
            🍯 Mel
          </span>
        </div>
      </div>

      {/* BAÚ E CADEADOS */}
      <div className="relative mb-5 overflow-hidden rounded-[2rem] border-2 border-amber-200 bg-gradient-to-br from-yellow-100 via-amber-50 to-orange-100 p-5 shadow-inner">

        <div className="absolute -left-8 -top-8 h-28 w-28 rounded-full bg-white/50 blur-xl" />
        <div className="absolute -bottom-8 -right-8 h-28 w-28 rounded-full bg-orange-200/40 blur-xl" />

        <div className="relative z-10">

          <motion.div
            animate={
              finished
                ? { scale: [1, 1.12, 1], rotate: [0, 5, -5, 0] }
                : { y: [0, -7, 0] }
            }
            transition={{ duration: 2, repeat: Infinity }}
            className="mb-4 flex justify-center"
          >
            {finished ? (
              <Gift className="h-20 w-20 text-amber-600" strokeWidth={1.5} />
            ) : (
              <div className="relative">
                <div className="flex h-24 w-28 items-center justify-center rounded-3xl border-4 border-amber-700 bg-gradient-to-b from-amber-500 to-amber-700 shadow-lg">
                  <Cookie className="h-14 w-14 text-yellow-100" />
                </div>
                <div className="absolute -bottom-2 left-1/2 h-4 w-12 -translate-x-1/2 rounded-full border-2 border-amber-800 bg-yellow-300" />
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full border-2 border-amber-700 bg-yellow-200 p-2">
                  <Lock className="h-5 w-5 text-amber-800" />
                </div>
              </div>
            )}
          </motion.div>

          <h3 className="mb-4 text-sm font-black uppercase tracking-widest text-amber-800">
            {finished ? "Tesouro desbloqueado!" : "Os três cadeados mágicos"}
          </h3>

          <div className="flex justify-center gap-4">
            {riddles.map((_, index) => (
              <motion.div
                key={index}
                animate={
                  unlocked.includes(index)
                    ? { scale: [1, 1.15, 1] }
                    : {}
                }
                className={`flex h-14 w-14 items-center justify-center rounded-2xl border-2 shadow-sm transition-colors ${
                  unlocked.includes(index)
                    ? "border-emerald-400 bg-emerald-100 text-emerald-600"
                    : index === current
                    ? "border-amber-500 bg-amber-400 text-white"
                    : "border-amber-200 bg-white text-amber-300"
                }`}
              >
                {unlocked.includes(index) ? (
                  <Unlock className="h-6 w-6" />
                ) : (
                  <Lock className="h-6 w-6" />
                )}
              </motion.div>
            ))}
          </div>

          <p className="mt-4 text-sm font-black text-amber-700">
            {unlocked.length} de 3 cadeados abertos
          </p>

          <div className="mx-auto mt-3 h-2 max-w-xs overflow-hidden rounded-full bg-white/80">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-amber-400 to-yellow-500"
              animate={{ width: `${(unlocked.length / 3) * 100}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>
        </div>
      </div>

      {/* ENIGMAS */}
      <AnimatePresence mode="wait">
        {!finished ? (
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -25 }}
            className="rounded-[2rem] border-2 border-amber-200 bg-white p-5 shadow-md"
          >
            <div className="mb-4 flex items-center justify-center gap-2">
              <div className="rounded-xl bg-amber-100 p-2 text-amber-700">
                <KeyRound className="h-5 w-5" />
              </div>

              <span className="text-xs font-black uppercase tracking-widest text-amber-600">
                Enigma {current + 1} de 3
              </span>
            </div>

            <h3 className="mb-5 text-lg font-black leading-snug text-amber-950 sm:text-xl">
              {riddle.question}
            </h3>

            <div className="grid gap-3">
              {riddle.options.map((option, index) => (
                <motion.button
                  key={option}
                  whileTap={{ scale: 0.98 }}
                  disabled={unlocked.includes(current)}
                  onClick={() => {
                    setSelected(index);
                    setFeedback("");
                  }}
                  className={`flex items-center gap-3 rounded-2xl border-2 p-3 text-left text-sm font-bold transition-all ${
                    selected === index
                      ? "border-amber-500 bg-amber-100 text-amber-950 shadow-sm"
                      : "border-amber-100 bg-amber-50 text-amber-800 hover:border-amber-300"
                  }`}
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-black ${
                      selected === index
                        ? "bg-amber-500 text-white"
                        : "bg-white text-amber-600"
                    }`}
                  >
                    {String.fromCharCode(65 + index)}
                  </span>

                  <span className="flex-1">{option}</span>

                  {selected === index && (
                    <Check className="h-5 w-5 shrink-0 text-amber-600" />
                  )}
                </motion.button>
              ))}
            </div>

            {/* DICA */}
            <button
              onClick={() => setShowHint(!showHint)}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-yellow-50 px-4 py-2 text-sm font-black text-amber-700 transition-colors hover:bg-yellow-100"
            >
              <Lightbulb className="h-4 w-4" />
              {showHint ? "Esconder dica" : "Preciso de uma dica"}
            </button>

            <AnimatePresence>
              {showHint && (
                <motion.div
                  initial={{ opacity: 0, height: 0, y: -5 }}
                  animate={{ opacity: 1, height: "auto", y: 0 }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-3 overflow-hidden"
                >
                  <div className="rounded-2xl border border-yellow-200 bg-yellow-50 p-3 text-sm font-semibold text-amber-800">
                    💡 {riddle.hint}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* BOTÃO */}
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={checkAnswer}
              disabled={selected === null || unlocked.includes(current)}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-yellow-500 py-4 font-black text-white shadow-md transition-all hover:from-amber-600 hover:to-yellow-600 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Unlock className="h-5 w-5" />
              Abrir cadeado!
            </motion.button>

            <div className="mt-4 flex min-h-6 items-center justify-center">
              <AnimatePresence mode="wait">
                {feedback && (
                  <motion.p
                    key={feedback}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={`text-sm font-black ${
                      unlocked.includes(current)
                        ? "text-emerald-600"
                        : "text-amber-600"
                    }`}
                  >
                    {feedback}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ) : (
          /* VITÓRIA */
          <motion.div
            initial={{ opacity: 0, scale: 0.7, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="relative overflow-hidden rounded-[2rem] border-2 border-yellow-300 bg-gradient-to-br from-yellow-100 via-amber-50 to-orange-100 p-6 shadow-lg"
          >
            <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-yellow-300/40 blur-2xl" />

            <motion.img
              src="/images/pompom.png"
              alt="Pompompurin"
              className="relative z-10 mx-auto mb-3 h-36 w-36 object-contain drop-shadow-lg"
              animate={{
                y: [0, -8, 0],
                rotate: [-4, 4, -4],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            />

            <Sparkles className="relative z-10 mx-auto mb-3 h-10 w-10 text-amber-500" />

            <h3 className="relative z-10 text-2xl font-black text-amber-800">
              O tesouro foi encontrado!
            </h3>

            <p className="relative z-10 mt-3 text-sm leading-relaxed text-amber-700">
              Você conseguiu abrir todos os cadeados!
              Mas o verdadeiro tesouro dessa aventura são
              todas as lembranças, momentos e carinho que
              construímos juntos. 🍮💛
            </p>

            <div className="relative z-10 my-5 text-4xl">
              🗝️ 🍮 🍪
            </div>

            <div className="relative z-10 mb-5 inline-flex items-center gap-2 rounded-full border border-amber-300 bg-white/70 px-4 py-2 text-xs font-black text-amber-800">
              <Heart className="h-4 w-4 fill-current text-amber-500" />
              TESOURO DESBLOQUEADO
            </div>

            <button
              onClick={onComplete}
              className="relative z-10 w-full rounded-full bg-gradient-to-r from-amber-500 to-yellow-500 py-4 font-black text-white shadow-md transition-all hover:scale-[1.02] hover:from-amber-600 hover:to-yellow-600"
            >
              Receber minha chave 💛
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* RODAPÉ */}
      <div className="mt-5 flex items-center justify-center gap-2 text-xs font-bold text-amber-500">
        <Heart className="h-3 w-3 fill-current" />
        Um tesouro preparado com carinho
        <Heart className="h-3 w-3 fill-current" />
      </div>

      <button
        onClick={restart}
        className="mt-4 rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-sm font-bold text-amber-700 transition-colors hover:bg-amber-100"
      >
        <span className="inline-flex items-center gap-2">
          Reiniciar desafio
        </span>
      </button>
    </div>
  );
}
