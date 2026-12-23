
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Heart,
  Timer,
  Trophy,
  RotateCcw,
  Sparkles,
  Star,
  Candy,
  Zap,
} from "lucide-react";

interface HeartCollectorGameProps {
  onComplete: () => void;
}

interface FallingHeart {
  id: number;
  x: number;
  y: number;
  size: number;
  rotation: number;
}

const GAME_TIME = 25;
const TARGET = 15;

export function HeartCollectorGame({
  onComplete,
}: HeartCollectorGameProps) {
  const [hearts, setHearts] = useState<FallingHeart[]>([]);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_TIME);
  const [active, setActive] = useState(true);
  const [won, setWon] = useState(false);

  const nextId = useRef(0);
  const heartTimers = useRef<number[]>([]);
  const completedRef = useRef(false);

  function clearHeartTimers() {
    heartTimers.current.forEach((timer) => window.clearTimeout(timer));
    heartTimers.current = [];
  }

  // Cronômetro
  useEffect(() => {
    if (!active) return;

    const timer = window.setInterval(() => {
      setTimeLeft((current) => {
        if (current <= 1) {
          window.clearInterval(timer);
          setActive(false);
          return 0;
        }

        return current - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [active]);

  // Geração dos corações
  useEffect(() => {
    if (!active || won) return;

    const interval = window.setInterval(() => {
      const id = nextId.current++;

      const newHeart: FallingHeart = {
        id,
        x: 9 + Math.random() * 82,
        y: 15 + Math.random() * 72,
        size: 27 + Math.random() * 15,
        rotation: Math.random() * 35 - 17,
      };

      setHearts((current) => [...current, newHeart]);

      const timeout = window.setTimeout(() => {
        setHearts((current) =>
          current.filter((heart) => heart.id !== id)
        );

        heartTimers.current = heartTimers.current.filter(
          (timerId) => timerId !== timeout
        );
      }, 1800);

      heartTimers.current.push(timeout);
    }, 650);

    return () => window.clearInterval(interval);
  }, [active, won]);

  // Limpa os temporizadores ao desmontar
  useEffect(() => {
    return () => clearHeartTimers();
  }, []);

  function collectHeart(id: number) {
    if (!active || won || completedRef.current) return;

    const exists = hearts.some((heart) => heart.id === id);
    if (!exists) return;

    setHearts((current) =>
      current.filter((heart) => heart.id !== id)
    );

    setScore((current) => {
      const nextScore = current + 1;

      if (nextScore >= TARGET) {
        completedRef.current = true;
        setWon(true);
        setActive(false);
        clearHeartTimers();
      }

      return nextScore;
    });
  }

  function restartGame() {
    clearHeartTimers();

    completedRef.current = false;
    nextId.current = 0;

    setHearts([]);
    setScore(0);
    setTimeLeft(GAME_TIME);
    setWon(false);
    setActive(true);
  }

  const percentage = Math.min((score / TARGET) * 100, 100);

  return (
    <div className="relative mx-auto w-full space-y-5 overflow-hidden rounded-[2rem] bg-gradient-to-b from-[#fff9e9] via-[#fff0dc] to-[#fce4ec] p-3 sm:p-5">

      {/* DECORAÇÕES */}
      <div className="pointer-events-none absolute left-2 top-36 text-amber-200">
        <Star size={25} />
      </div>

      <div className="pointer-events-none absolute right-3 top-64 text-pink-200">
        <Heart size={30} />
      </div>

      <div className="pointer-events-none absolute bottom-48 left-3 text-amber-200">
        <Candy size={25} />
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
            ease: "easeInOut",
          }}
          className="mx-auto flex h-32 w-32 items-center justify-center rounded-full border-4 border-white bg-gradient-to-b from-[#fff1c9] to-[#fbd8a6] shadow-xl shadow-amber-200/60"
        >
          <img
            src="/images/chococat.png"
            alt="Chococat"
            className="h-28 w-28 object-contain"
          />
        </motion.div>

        <div className="flex items-center justify-center gap-2 text-amber-600">
          <Sparkles size={15} />
          <span className="text-[10px] font-black uppercase tracking-[0.25em]">
            Chococat's Sweet Lab
          </span>
          <Sparkles size={15} />
        </div>

        <h2 className="text-2xl font-black tracking-tight text-[#70452e] sm:text-3xl">
          Heart Rush!
        </h2>

        <p className="text-sm font-medium text-[#b17a54]">
          Uma corrida para colecionar amor! 🍫
        </p>

        <p className="mx-auto max-w-sm text-xs leading-relaxed text-[#b58a72]">
          Os corações estão espalhados pelo laboratório do Chococat!
          Seja rápida e colete 15 antes que o cronômetro chegue a zero.
        </p>
      </div>

      {/* ESTATÍSTICAS */}
      <div className="relative grid grid-cols-2 gap-3">
        <div className="rounded-2xl border-2 border-white bg-white/80 p-3 text-center shadow-sm">
          <Heart
            className="mx-auto mb-1 text-pink-500"
            fill="#f472b6"
            size={23}
          />

          <p className="text-[10px] font-black uppercase tracking-wide text-pink-400">
            Doces coletados
          </p>

          <p className="text-2xl font-black tabular-nums text-pink-600">
            {score}
            <span className="text-sm text-pink-300">
              /{TARGET}
            </span>
          </p>
        </div>

        <div className={`rounded-2xl border-2 border-white p-3 text-center shadow-sm ${
          timeLeft <= 5 ? "bg-red-50" : "bg-white/80"
        }`}>
          <Timer
            className={`mx-auto mb-1 ${
              timeLeft <= 5 ? "text-red-500" : "text-amber-600"
            }`}
            size={23}
          />

          <p className="text-[10px] font-black uppercase tracking-wide text-amber-500">
            Tempo restante
          </p>

          <motion.p
            animate={timeLeft <= 5 ? { scale: [1, 1.12, 1] } : {}}
            transition={{ duration: 0.5, repeat: Infinity }}
            className={`text-2xl font-black tabular-nums ${
              timeLeft <= 5 ? "text-red-500" : "text-[#70452e]"
            }`}
          >
            00:{String(timeLeft).padStart(2, "0")}
          </motion.p>
        </div>
      </div>

      {/* PROGRESSO */}
      <div className="relative space-y-2 rounded-2xl border border-white bg-white/70 p-3">
        <div className="flex justify-between text-xs font-black text-[#946044]">
          <span className="flex items-center gap-1">
            <Zap size={14} />
            Meta de corações
          </span>
          <span>{Math.round(percentage)}%</span>
        </div>

        <div className="h-3 overflow-hidden rounded-full bg-[#f5dce0]">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-pink-400 via-rose-400 to-amber-400"
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* CAMPO DE JOGO */}
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] border-4 border-white bg-gradient-to-br from-[#fff5df] via-[#ffe8df] to-[#f9ddec] shadow-inner">

        {/* Fundo decorativo */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-5 top-16 text-2xl opacity-40">
            🍫
          </div>

          <div className="absolute right-5 top-20 text-xl opacity-40">
            ⭐
          </div>

          <div className="absolute bottom-16 left-5 text-2xl opacity-40">
            🍬
          </div>

          <div className="absolute bottom-12 right-5 text-2xl opacity-40">
            🍓
          </div>

          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-8xl opacity-[0.06]">
            🐱
          </div>
        </div>

        {/* Instrução */}
        {active && (
          <div className="pointer-events-none absolute left-0 right-0 top-4 z-10 text-center">
            <span className="rounded-full border border-white bg-white/85 px-4 py-2 text-[10px] font-black uppercase tracking-wide text-[#a66b4c] shadow-sm">
              Clique nos corações! 💗
            </span>
          </div>
        )}

        {/* Corações */}
        <AnimatePresence>
          {hearts.map((heart) => (
            <motion.button
              key={heart.id}
              type="button"
              initial={{
                scale: 0,
                opacity: 0,
                rotate: heart.rotation - 30,
              }}
              animate={{
                scale: [0.8, 1.15, 1],
                opacity: 1,
                rotate: heart.rotation,
              }}
              exit={{
                scale: 0,
                opacity: 0,
                y: -20,
              }}
              transition={{ duration: 0.2 }}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.65 }}
              onClick={() => collectHeart(heart.id)}
              aria-label="Coletar coração"
              className="absolute z-20 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-white/60 shadow-md backdrop-blur-sm"
              style={{
                left: `${heart.x}%`,
                top: `${heart.y}%`,
                width: `${heart.size + 18}px`,
                height: `${heart.size + 18}px`,
              }}
            >
              <Heart
                size={heart.size}
                fill="#f472b6"
                color="#d9467c"
                strokeWidth={2}
              />
            </motion.button>
          ))}
        </AnimatePresence>

        {/* VITÓRIA */}
        <AnimatePresence>
          {won && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#fffaf0]/95 p-5 text-center backdrop-blur-md"
            >
              <motion.img
                src="/images/chococat.png"
                alt="Chococat comemorando"
                animate={{
                  y: [0, -10, 0],
                  rotate: [-5, 5, -5],
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="mb-2 h-32 w-32 object-contain"
              />

              <Trophy className="mb-2 text-amber-500" size={36} />

              <h3 className="text-2xl font-black text-[#70452e]">
                Missão cumprida!
              </h3>

              <p className="mt-2 text-sm font-bold text-pink-500">
                Você coletou todos os corações!
              </p>

              <p className="mt-2 text-xs leading-relaxed text-[#b17a54]">
                O Chococat preparou uma surpresa especial.
                Cada coração representa um pouquinho do carinho
                que temos pela Ninha! 💗
              </p>

              <p className="mt-3 text-3xl">
                🍫 💗 🍬
              </p>

              <button
                type="button"
                onClick={onComplete}
                className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 p-3 font-black text-white shadow-lg shadow-pink-200 transition hover:brightness-105"
              >
                Receber meu sol ☀️
                <Heart size={18} fill="white" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* DERROTA */}
        <AnimatePresence>
          {!active && !won && timeLeft === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#fffaf0]/95 p-5 text-center backdrop-blur-md"
            >
              <img
                src="/images/chococat.png"
                alt="Chococat"
                className="mb-2 h-28 w-28 object-contain"
              />

              <h3 className="text-xl font-black text-[#70452e]">
                O tempo acabou!
              </h3>

              <p className="mt-2 text-sm font-bold text-pink-500">
                Você coletou {score} de {TARGET} corações.
              </p>

              <p className="mt-2 text-xs text-[#b17a54]">
                O Chococat acredita em você! Vamos tentar novamente?
              </p>

              <button
                type="button"
                onClick={restartGame}
                className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#9b684a] to-[#c58a62] p-3 font-black text-white shadow-lg transition hover:brightness-110"
              >
                <RotateCcw size={18} />
                Tentar novamente
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* RODAPÉ */}
      <div className="relative rounded-2xl border border-white bg-white/70 p-4 text-center shadow-sm">
        <div className="mb-2 flex items-center justify-center gap-2 text-[#946044]">
          <Candy size={17} />
          <span className="text-sm font-black">
            O laboratório do Chococat
          </span>
          <Sparkles size={17} />
        </div>

        <p className="text-xs leading-relaxed text-[#b17a54]">
          Os corações aparecem em posições diferentes e desaparecem
          rapidinho. Fique atenta e não deixe nenhum escapar!
        </p>
      </div>

      {/* REINICIAR */}
      {!won && (
        <button
          type="button"
          onClick={restartGame}
          className="flex min-h-11 w-full items-center justify-center gap-2 rounded-2xl border-2 border-[#e9c6b5] bg-white/70 p-3 text-sm font-black text-[#946044] transition hover:bg-[#fff0e5]"
        >
          <RotateCcw size={16} />
          Reiniciar partida
        </button>
      )}
    </div>
  );
}
