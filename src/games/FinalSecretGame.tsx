
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Heart,
  Sparkles,
  RotateCcw,
  Check,
  Brain,
  Star,
  Crown,
} from "lucide-react";

interface FinalSecretGameProps {
  onComplete: () => void;
}

const SYMBOLS = [
  {
    name: "Hello Kitty",
    image: "/images/hello-kitty.png",
    color: "from-pink-100 to-rose-200",
    border: "border-pink-300",
    glow: "ring-pink-300",
    text: "text-pink-600",
  },
  {
    name: "My Melody",
    image: "/images/mymelody.png",
    color: "from-rose-100 to-pink-200",
    border: "border-rose-300",
    glow: "ring-rose-300",
    text: "text-rose-600",
  },
  {
    name: "Kuromi",
    image: "/images/kuromi.png",
    color: "from-purple-100 to-violet-200",
    border: "border-purple-300",
    glow: "ring-purple-300",
    text: "text-purple-700",
  },
  {
    name: "Cinnamoroll",
    image: "/images/cinnamoroll.png",
    color: "from-sky-100 to-blue-200",
    border: "border-sky-300",
    glow: "ring-sky-300",
    text: "text-sky-700",
  },
];

const TOTAL_ROUNDS = 5;

function randomSymbol() {
  return Math.floor(Math.random() * SYMBOLS.length);
}

function createSequence(length: number) {
  return Array.from({ length }, () => randomSymbol());
}

export function FinalSecretGame({
  onComplete,
}: FinalSecretGameProps) {
  const [sequence, setSequence] = useState<number[]>(() =>
    createSequence(3)
  );

  const [round, setRound] = useState(1);
  const [playbackIndex, setPlaybackIndex] = useState(0);
  const [playerIndex, setPlayerIndex] = useState(0);
  const [isShowing, setIsShowing] = useState(true);
  const [activeSymbol, setActiveSymbol] = useState<number | null>(null);
  const [mistake, setMistake] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [attempts, setAttempts] = useState(0);

  const nextRoundTimer = useRef<number | null>(null);

  // Limpa o temporizador de transição ao desmontar
  useEffect(() => {
    return () => {
      if (nextRoundTimer.current !== null) {
        window.clearTimeout(nextRoundTimer.current);
      }
    };
  }, []);

  // MOSTRA A SEQUÊNCIA AUTOMATICAMENTE
  useEffect(() => {
    if (!isShowing || completed || mistake) return;

    if (playbackIndex >= sequence.length) {
      const hideTimer = window.setTimeout(() => {
        setIsShowing(false);
        setPlaybackIndex(0);
        setActiveSymbol(null);
      }, 550);

      return () => window.clearTimeout(hideTimer);
    }

    const symbol = sequence[playbackIndex];

    setActiveSymbol(symbol);

    const timer = window.setTimeout(() => {
      setActiveSymbol(null);
      setPlaybackIndex((current) => current + 1);
    }, 850);

    return () => window.clearTimeout(timer);
  }, [
    isShowing,
    playbackIndex,
    sequence,
    completed,
    mistake,
  ]);

  function handleSymbolClick(symbolIndex: number) {
    if (isShowing || mistake || completed) return;

    setAttempts((current) => current + 1);

    const expectedSymbol = sequence[playerIndex];

    if (symbolIndex !== expectedSymbol) {
      setMistake(true);
      setActiveSymbol(null);
      return;
    }

    const nextPlayerIndex = playerIndex + 1;

    if (nextPlayerIndex === sequence.length) {
      if (round === TOTAL_ROUNDS) {
        setCompleted(true);
        return;
      }

      const nextSequence = [...sequence, randomSymbol()];

      setRound((current) => current + 1);
      setSequence(nextSequence);
      setPlayerIndex(0);
      setPlaybackIndex(0);
      setActiveSymbol(null);

      setIsShowing(false);

      nextRoundTimer.current = window.setTimeout(() => {
        setIsShowing(true);
        nextRoundTimer.current = null;
      }, 900);

      return;
    }

    setPlayerIndex(nextPlayerIndex);
  }

  function retryRound() {
    if (nextRoundTimer.current !== null) {
      window.clearTimeout(nextRoundTimer.current);
      nextRoundTimer.current = null;
    }

    setMistake(false);
    setPlayerIndex(0);
    setPlaybackIndex(0);
    setActiveSymbol(null);
    setIsShowing(true);
  }

  function restartGame() {
    if (nextRoundTimer.current !== null) {
      window.clearTimeout(nextRoundTimer.current);
      nextRoundTimer.current = null;
    }

    setSequence(createSequence(3));
    setRound(1);
    setPlaybackIndex(0);
    setPlayerIndex(0);
    setIsShowing(true);
    setActiveSymbol(null);
    setMistake(false);
    setCompleted(false);
    setAttempts(0);
  }

  const progress = ((round - 1) / TOTAL_ROUNDS) * 100;

  return (
    <div className="relative w-full space-y-5 overflow-hidden rounded-[2rem] bg-gradient-to-b from-[#fff1f8] via-[#f9efff] to-[#edf6ff] p-3 sm:p-5">

      {/* DECORAÇÃO */}
      <div className="pointer-events-none absolute left-2 top-36 text-pink-200">
        <Star size={25} />
      </div>

      <div className="pointer-events-none absolute right-3 top-64 text-purple-200">
        <Heart size={28} />
      </div>

      <div className="pointer-events-none absolute bottom-40 left-3 text-sky-200">
        <Sparkles size={25} />
      </div>

      {/* CABEÇALHO */}
      <div className="relative space-y-3 text-center">
        <motion.div
          animate={{
            y: [0, -8, 0],
            rotate: [-4, 4, -4],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
          }}
          className="mx-auto flex h-28 w-28 items-center justify-center rounded-full border-4 border-white bg-white/80 shadow-xl shadow-pink-200/50"
        >
          <div className="grid grid-cols-2 gap-1 p-2">
            {SYMBOLS.map((character) => (
              <img
                key={character.name}
                src={character.image}
                alt={character.name}
                className="h-10 w-10 object-contain"
              />
            ))}
          </div>
        </motion.div>

        <div className="flex items-center justify-center gap-2 text-purple-400">
          <Sparkles size={15} />
          <span className="text-[10px] font-black uppercase tracking-[0.25em]">
            Sanrio Memory Challenge
          </span>
          <Sparkles size={15} />
        </div>

        <h2 className="text-2xl font-black tracking-tight text-pink-700 sm:text-3xl">
          A Memória do Coração
        </h2>

        <p className="text-sm font-medium text-purple-500">
          O último desafio da nossa aventura! 💗
        </p>

        <p className="mx-auto max-w-sm text-xs leading-relaxed text-purple-400">
          Os quatro personagens vão aparecer em uma sequência.
          Preste atenção, memorize a ordem e depois repita tudo!
        </p>
      </div>

      {/* INSTRUÇÕES */}
      <div className="relative overflow-hidden rounded-2xl border-2 border-white bg-gradient-to-r from-pink-100 to-purple-100 p-4 shadow-sm">
        <div className="absolute -right-2 -top-3 text-pink-200">
          <Brain size={55} />
        </div>

        <div className="relative mb-2 flex items-center justify-center gap-2 text-sm font-black text-purple-700">
          <Brain size={17} />
          COMO JOGAR?
        </div>

        <p className="relative text-center text-xs leading-relaxed text-purple-500">
          1. Observe os personagens que aparecem.
          <br />
          2. Memorize a ordem.
          <br />
          3. Toque nos mesmos personagens na sequência correta.
        </p>
      </div>

      {/* RODADAS */}
      <div className="relative rounded-2xl border border-white bg-white/80 p-4 shadow-sm">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-sm font-black text-pink-700">
            Rodada {round} de {TOTAL_ROUNDS}
          </span>

          <span className="rounded-full bg-purple-100 px-3 py-1 text-[10px] font-black text-purple-600">
            {sequence.length} PERSONAGENS
          </span>
        </div>

        <div className="h-3 overflow-hidden rounded-full bg-pink-100">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-pink-400 via-purple-400 to-sky-400"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4 }}
          />
        </div>

        <div className="mt-3 flex justify-center gap-3">
          {Array.from({ length: TOTAL_ROUNDS }, (_, index) => (
            <motion.div
              key={index}
              animate={
                index === round - 1
                  ? { scale: [1, 1.25, 1] }
                  : {}
              }
              className={`flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-black ${
                index < round
                  ? "bg-gradient-to-br from-pink-400 to-purple-400 text-white shadow-sm"
                  : "bg-purple-100 text-purple-300"
              }`}
            >
              {index < round - 1 ? (
                <Check size={13} />
              ) : (
                index + 1
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* MENSAGEM DE ESTADO */}
      <AnimatePresence mode="wait">
        <motion.div
          key={
            completed
              ? "completed"
              : mistake
                ? "mistake"
                : isShowing
                  ? "showing"
                  : "playing"
          }
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          className="relative rounded-2xl border border-white bg-white/80 p-4 text-center shadow-sm"
        >
          {completed ? (
            <>
              <p className="font-black text-pink-600">
                Você conseguiu! 💗
              </p>
              <p className="mt-1 text-xs text-purple-400">
                Todas as sequências foram memorizadas!
              </p>
            </>
          ) : mistake ? (
            <>
              <p className="font-black text-orange-500">
                Ops! Essa não era a sequência.
              </p>
              <p className="mt-1 text-xs text-orange-400">
                Não se preocupe, você pode tentar novamente!
              </p>
            </>
          ) : isShowing ? (
            <>
              <p className="font-black text-purple-600">
                <Sparkles size={15} className="mr-1 inline" />
                Observe com atenção!
              </p>
              <p className="mt-1 text-xs text-purple-400">
                Memorize os personagens que estão aparecendo.
              </p>
            </>
          ) : (
            <>
              <p className="font-black text-pink-600">
                Sua vez! 🌸
              </p>
              <p className="mt-1 text-xs text-purple-400">
                Repita a sequência na ordem correta.
              </p>
            </>
          )}
        </motion.div>
      </AnimatePresence>

      {/* PERSONAGENS */}
      {!completed && (
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {SYMBOLS.map((character, index) => {
            const highlighted = activeSymbol === index;

            return (
              <motion.button
                key={character.name}
                type="button"
                disabled={isShowing || mistake}
                onClick={() => handleSymbolClick(index)}
                animate={{
                  scale: highlighted ? 1.08 : 1,
                  opacity: isShowing && !highlighted ? 0.48 : 1,
                }}
                whileTap={
                  !isShowing && !mistake
                    ? { scale: 0.92 }
                    : {}
                }
                className={`relative flex aspect-square min-w-0 flex-col items-center justify-center gap-2 overflow-hidden rounded-3xl border-2 bg-gradient-to-br ${character.color} ${
                  highlighted
                    ? `border-white shadow-xl ring-4 ${character.glow}`
                    : character.border
                } ${
                  !isShowing && !mistake
                    ? "cursor-pointer"
                    : "cursor-default"
                }`}
              >
                {highlighted && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.3 }}
                    animate={{ opacity: 0.45, scale: 1.5 }}
                    className="absolute inset-0 rounded-full bg-white"
                  />
                )}

                <motion.img
                  src={character.image}
                  alt={character.name}
                  animate={
                    highlighted
                      ? {
                          scale: [1, 1.2, 1],
                          rotate: [0, 8, -8, 0],
                        }
                      : {}
                  }
                  transition={{ duration: 0.4 }}
                  className="relative z-10 h-24 w-24 object-contain drop-shadow-md sm:h-28 sm:w-28"
                  draggable={false}
                />

                <span
                  className={`relative z-10 text-xs font-black ${character.text}`}
                >
                  {character.name}
                </span>

                {highlighted && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute right-2 top-2 rounded-full bg-white p-1 shadow-sm"
                  >
                    <Star
                      size={13}
                      className="text-yellow-400"
                      fill="currentColor"
                    />
                  </motion.div>
                )}
              </motion.button>
            );
          })}
        </div>
      )}

      {/* PROGRESSO DA RESPOSTA */}
      {!isShowing && !mistake && !completed && (
        <div className="rounded-2xl border border-white bg-white/80 p-4 text-center shadow-sm">
          <p className="text-xs font-black text-purple-600">
            SUA SEQUÊNCIA
          </p>

          <div className="mt-3 flex flex-wrap justify-center gap-2">
            {sequence.map((_, index) => (
              <div
                key={index}
                className={`flex h-9 w-9 items-center justify-center rounded-full ${
                  index < playerIndex
                    ? "border border-green-200 bg-green-100"
                    : "border border-purple-100 bg-purple-50"
                }`}
              >
                {index < playerIndex ? (
                  <Check size={16} className="text-green-500" />
                ) : (
                  <span className="text-xs font-black text-purple-300">
                    {index + 1}
                  </span>
                )}
              </div>
            ))}
          </div>

          <p className="mt-2 text-[10px] font-bold text-purple-400">
            {playerIndex} de {sequence.length} personagens corretos
          </p>
        </div>
      )}

      {/* ERRO */}
      {mistake && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-3 rounded-2xl border border-orange-100 bg-orange-50 p-4 text-center"
        >
          <p className="text-sm font-bold text-orange-600">
            Vamos tentar mais uma vez?
          </p>

          <button
            type="button"
            onClick={retryRound}
            className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-orange-400 p-3 font-bold text-white transition hover:bg-orange-500"
          >
            <RotateCcw size={17} />
            Repetir esta rodada
          </button>
        </motion.div>
      )}

      {/* VITÓRIA */}
      <AnimatePresence>
        {completed && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="relative space-y-4 overflow-hidden rounded-3xl border-2 border-white bg-gradient-to-b from-pink-100 via-purple-100 to-sky-100 p-5 text-center shadow-xl shadow-pink-200/50"
          >
            <div className="pointer-events-none absolute -left-3 top-5 text-pink-200">
              <Star size={55} />
            </div>

            <div className="pointer-events-none absolute -right-3 bottom-10 text-purple-200">
              <Heart size={55} />
            </div>

            <div className="relative flex justify-center">
              <motion.div
                animate={{
                  y: [0, -8, 0],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
                className="grid grid-cols-2 gap-1 rounded-3xl border-2 border-white bg-white/70 p-3 shadow-lg"
              >
                {SYMBOLS.map((character) => (
                  <img
                    key={character.name}
                    src={character.image}
                    alt={character.name}
                    className="h-16 w-16 object-contain sm:h-20 sm:w-20"
                  />
                ))}
              </motion.div>
            </div>

            <div className="relative flex items-center justify-center gap-2 text-pink-700">
              <Star size={18} fill="currentColor" />
              <h3 className="text-xl font-black">
                DESAFIO CONCLUÍDO!
              </h3>
              <Star size={18} fill="currentColor" />
            </div>

            <p className="relative text-sm font-black text-purple-600">
              Você dominou todas as cinco rodadas!
            </p>

            <p className="relative text-xs leading-relaxed text-purple-500">
              Você chegou até aqui, superou todos os desafios
              e conquistou o último símbolo da nossa aventura.
              Agora só falta descobrir a surpresa final! 💌
            </p>

            <div className="relative flex justify-center gap-3 text-3xl">
              💗 ⭐ 🌸 🌙 ❤️
            </div>

            <div className="relative rounded-2xl border border-white bg-white/80 p-4">
              <p className="text-xs font-bold text-purple-500">
                <Check size={14} className="mr-1 inline" />
                Fase 10 concluída!
              </p>

              <p className="mt-1 text-sm font-black text-pink-600">
                Token conquistado: ❤️ Amor eterno
              </p>
            </div>

            <button
              type="button"
              onClick={onComplete}
              className="relative flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-pink-500 via-purple-500 to-sky-500 p-3 font-black text-white shadow-lg shadow-purple-200 transition hover:brightness-105"
            >
              Conquistar meu último token
              <Heart size={18} fill="white" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* RODAPÉ */}
      {!completed && (
        <div className="relative flex items-center justify-between text-xs text-purple-400">
          <span className="font-bold">
            <Sparkles size={13} className="mr-1 inline" />
            Tentativas: {attempts}
          </span>

          <button
            type="button"
            onClick={restartGame}
            className="inline-flex items-center gap-1 rounded-lg p-2 font-bold transition hover:bg-white/70"
          >
            <RotateCcw size={13} />
            Reiniciar jogo
          </button>
        </div>
      )}

      {/* RODAPÉ DECORATIVO */}
      <div className="flex items-center justify-center gap-2 text-[10px] font-bold text-purple-300">
        <Crown size={13} />
        O último segredo da nossa aventura
        <Crown size={13} />
      </div>
    </div>
  );
}
