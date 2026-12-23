
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Heart,
  KeyRound,
  Sparkles,
  RotateCcw,
  Gift,
  Check,
  Star,
  Cloud,
  Moon,
} from "lucide-react";

interface ChestHuntGameProps {
  onComplete: () => void;
}

type ChestContent = "empty" | "heart" | "star" | "flower" | "key";

interface Chest {
  id: number;
  content: ChestContent;
  opened: boolean;
}

const TOTAL_CHESTS = 40;

function createChests(): Chest[] {
  const keyPosition = Math.floor(Math.random() * TOTAL_CHESTS);

  return Array.from({ length: TOTAL_CHESTS }, (_, index) => {
    let content: ChestContent = "empty";

    if (index === keyPosition) {
      content = "key";
    } else {
      const random = Math.random();

      if (random < 0.18) content = "heart";
      else if (random < 0.32) content = "star";
      else if (random < 0.46) content = "flower";
    }

    return {
      id: index,
      content,
      opened: false,
    };
  });
}

const surpriseData: Record<
  ChestContent,
  { emoji: string; label: string }
> = {
  empty: { emoji: "☁️", label: "NUVEM" },
  heart: { emoji: "💙", label: "CARINHO" },
  star: { emoji: "⭐", label: "ESTRELA" },
  flower: { emoji: "🌼", label: "FLOR" },
  key: { emoji: "🗝️", label: "CHAVE!" },
};

export function ChestHuntGame({ onComplete }: ChestHuntGameProps) {
  const [chests, setChests] = useState<Chest[]>(createChests);
  const [foundKey, setFoundKey] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [bonusHearts, setBonusHearts] = useState(0);

  const openedCount = chests.filter((chest) => chest.opened).length;

  function openChest(id: number) {
    if (foundKey) return;

    const selected = chests.find((chest) => chest.id === id);

    if (!selected || selected.opened) return;

    setChests((current) =>
      current.map((chest) =>
        chest.id === id ? { ...chest, opened: true } : chest
      )
    );

    setAttempts((current) => current + 1);

    if (selected.content === "key") {
      setFoundKey(true);
    }

    if (selected.content === "heart") {
      setBonusHearts((current) => current + 1);
    }
  }

  function restart() {
    setChests(createChests());
    setFoundKey(false);
    setAttempts(0);
    setBonusHearts(0);
  }

  return (
    <div className="relative w-full space-y-5 overflow-hidden rounded-[2rem] bg-gradient-to-b from-sky-50 via-blue-50 to-indigo-50 p-3 sm:p-5">

      {/* DETALHES DECORATIVOS */}
      <div className="pointer-events-none absolute left-2 top-28 text-sky-200">
        <Cloud size={35} />
      </div>
      <div className="pointer-events-none absolute right-3 top-48 text-indigo-200">
        <Star size={22} />
      </div>
      <div className="pointer-events-none absolute bottom-40 left-2 text-blue-200">
        <Moon size={25} />
      </div>

      {/* CABEÇALHO */}
      <div className="relative space-y-3 text-center">
        <motion.div
          animate={{
            y: [0, -8, 0],
            rotate: [-3, 3, -3],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="mx-auto flex h-32 w-32 items-center justify-center rounded-full border-4 border-white bg-gradient-to-b from-white to-sky-100 shadow-xl shadow-sky-200/60"
        >
          <img
            src="/images/cinnamoroll.png"
            alt="Cinnamoroll"
            className="h-28 w-28 object-contain"
          />
        </motion.div>

        <div className="space-y-1">
          <div className="flex items-center justify-center gap-2 text-sky-400">
            <Sparkles size={15} />
            <span className="text-[10px] font-black uppercase tracking-[0.25em]">
              Cinnamoroll's World
            </span>
            <Sparkles size={15} />
          </div>

          <h2 className="text-2xl font-black tracking-tight text-sky-700 sm:text-3xl">
            Cloud Treasure Hunt
          </h2>

          <p className="text-sm font-medium text-sky-500">
            A caça ao tesouro nas nuvens ☁️
          </p>
        </div>

        <p className="mx-auto max-w-sm text-xs leading-relaxed text-indigo-400">
          Uma chave especial está escondida entre 40 baús mágicos.
          Abra cada um e descubra as surpresas que estão esperando por você!
        </p>
      </div>

      {/* MISSÃO */}
      <div className="relative overflow-hidden rounded-2xl border-2 border-white bg-gradient-to-r from-sky-100 to-indigo-100 p-4 shadow-sm">
        <div className="absolute -right-2 -top-3 rotate-12 text-sky-200">
          <Cloud size={65} />
        </div>

        <div className="relative flex items-center justify-center gap-2 text-sm font-black text-sky-700">
          <KeyRound size={17} />
          MISSÃO ESPECIAL
        </div>

        <p className="relative mt-2 text-center text-xs leading-relaxed text-indigo-500">
          Encontre a chave dourada escondida na sala do tesouro.
          Alguns baús guardam corações, estrelas e flores!
        </p>
      </div>

      {/* ESTATÍSTICAS */}
      <div className="relative grid grid-cols-3 gap-2">
        <div className="rounded-2xl border border-white bg-white/80 p-3 text-center shadow-sm">
          <Gift className="mx-auto mb-1 text-sky-500" size={19} />
          <p className="text-xl font-black tabular-nums text-sky-700">
            {openedCount}/{TOTAL_CHESTS}
          </p>
          <p className="text-[9px] font-black uppercase tracking-wide text-sky-400">
            Baús abertos
          </p>
        </div>

        <div className="rounded-2xl border border-white bg-white/80 p-3 text-center shadow-sm">
          <Sparkles className="mx-auto mb-1 text-indigo-400" size={19} />
          <p className="text-xl font-black tabular-nums text-indigo-600">
            {attempts}
          </p>
          <p className="text-[9px] font-black uppercase tracking-wide text-indigo-400">
            Tentativas
          </p>
        </div>

        <div className="rounded-2xl border border-white bg-white/80 p-3 text-center shadow-sm">
          <Heart className="mx-auto mb-1 text-pink-400" size={19} />
          <p className="text-xl font-black tabular-nums text-pink-500">
            {bonusHearts}
          </p>
          <p className="text-[9px] font-black uppercase tracking-wide text-pink-400">
            Corações
          </p>
        </div>
      </div>

      {/* PROGRESSO */}
      <div className="relative space-y-2 rounded-2xl border border-white bg-white/70 p-3">
        <div className="flex justify-between text-xs font-black text-sky-600">
          <span className="flex items-center gap-1">
            <Cloud size={14} />
            Explorando as nuvens
          </span>
          <span>
            {Math.round((openedCount / TOTAL_CHESTS) * 100)}%
          </span>
        </div>

        <div className="h-3 overflow-hidden rounded-full bg-sky-100">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-sky-400 via-blue-400 to-indigo-400"
            animate={{
              width: `${(openedCount / TOTAL_CHESTS) * 100}%`,
            }}
            transition={{ duration: 0.4 }}
          />
        </div>
      </div>

      {/* SALA DO TESOURO */}
      <div className="relative rounded-[1.75rem] border-2 border-white bg-gradient-to-b from-sky-100 via-white to-indigo-100 p-3 shadow-inner sm:p-4">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-black tracking-wider text-sky-700">
              ☁️ SALA DO TESOURO
            </p>
            <p className="mt-1 text-[9px] font-bold text-sky-400">
              Escolha um baú para abrir!
            </p>
          </div>

          <div className="rounded-full border border-white bg-white/80 px-3 py-1 text-[10px] font-black text-indigo-500">
            40 BAÚS 🎁
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2 sm:grid-cols-5 sm:gap-3">
          {chests.map((chest, index) => {
            const surprise = surpriseData[chest.content];

            return (
              <motion.button
                key={chest.id}
                type="button"
                whileHover={
                  !chest.opened && !foundKey
                    ? { scale: 1.08, y: -3 }
                    : {}
                }
                whileTap={
                  !chest.opened && !foundKey
                    ? { scale: 0.9 }
                    : {}
                }
                onClick={() => openChest(chest.id)}
                disabled={chest.opened || foundKey}
                className={`relative flex aspect-square min-w-0 flex-col items-center justify-center overflow-hidden rounded-2xl border-2 transition-all ${
                  chest.opened
                    ? chest.content === "key"
                      ? "border-amber-300 bg-amber-50 shadow-md shadow-amber-100"
                      : "border-sky-100 bg-sky-50/80"
                    : "border-white bg-gradient-to-b from-white to-sky-100 shadow-md shadow-sky-100 hover:border-sky-300"
                }`}
                aria-label={`Baú ${index + 1}${chest.opened ? ", aberto" : ", fechado"}`}
              >
                <AnimatePresence mode="wait">
                  {chest.opened ? (
                    <motion.div
                      key="opened"
                      initial={{
                        opacity: 0,
                        scale: 0.2,
                        rotate: -25,
                      }}
                      animate={{
                        opacity: 1,
                        scale: 1,
                        rotate: 0,
                      }}
                      className="flex flex-col items-center justify-center gap-1"
                    >
                      <span className="text-2xl sm:text-3xl">
                        {surprise.emoji}
                      </span>
                      <span className="text-[8px] font-black text-sky-600 sm:text-[9px]">
                        {surprise.label}
                      </span>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="closed"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex flex-col items-center justify-center gap-1"
                    >
                      <motion.span
                        animate={{ y: [0, -2, 0] }}
                        transition={{
                          duration: 1.5 + (index % 3) * 0.3,
                          repeat: Infinity,
                        }}
                        className="text-2xl sm:text-3xl"
                      >
                        🎁
                      </motion.span>
                      <span className="text-[8px] font-black text-indigo-400 sm:text-[9px]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            );
          })}
        </div>

        <div className="mt-4 flex justify-center gap-2 text-sky-300">
          <Cloud size={20} />
          <Star size={13} />
          <Cloud size={20} />
        </div>
      </div>

      {/* LEGENDA */}
      <div className="relative flex flex-wrap justify-center gap-x-4 gap-y-2 rounded-2xl border border-white bg-white/60 p-3 text-[10px] font-bold text-sky-500">
        <span>💙 Carinho</span>
        <span>⭐ Estrela</span>
        <span>🌼 Flor</span>
        <span>🗝️ Chave</span>
        <span>☁️ Nuvem</span>
      </div>

      {/* VITÓRIA */}
      <AnimatePresence>
        {foundKey && (
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.7,
              y: 30,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            className="relative space-y-4 overflow-hidden rounded-[2rem] border-2 border-white bg-gradient-to-b from-sky-100 via-white to-indigo-100 p-5 text-center shadow-xl shadow-sky-200/60"
          >
            <div className="pointer-events-none absolute -left-4 top-5 text-sky-200">
              <Cloud size={65} />
            </div>
            <div className="pointer-events-none absolute -right-3 bottom-8 text-indigo-200">
              <Cloud size={60} />
            </div>

            <motion.div
              animate={{
                y: [0, -8, 0],
                rotate: [-4, 4, -4],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
              className="relative mx-auto h-32 w-32"
            >
              <img
                src="/images/cinnamoroll.png"
                alt="Cinnamoroll comemorando"
                className="h-full w-full object-contain drop-shadow-lg"
              />
            </motion.div>

            <div className="relative flex items-center justify-center gap-2 text-sky-600">
              <Sparkles size={18} />
              <h3 className="text-xl font-black">
                CHAVE ENCONTRADA!
              </h3>
              <Sparkles size={18} />
            </div>

            <p className="relative text-sm font-black text-indigo-600">
              Você encontrou o tesouro especial! ☁️
            </p>

            <p className="relative text-xs leading-relaxed text-sky-500">
              Depois de explorar tantos baús, finalmente encontramos
              a chave que procurávamos! Estamos cada vez mais perto
              do nosso grande presente. 💙
            </p>

            <div className="relative flex justify-center gap-3 text-3xl">
              💙 🗝️ ☁️ 💍
            </div>

            <div className="relative rounded-2xl border border-white bg-white/80 p-3">
              <p className="text-xs font-bold text-indigo-500">
                <Check size={14} className="mr-1 inline" />
                Fase 9 concluída!
              </p>
              <p className="mt-1 text-sm font-black text-sky-700">
                Token conquistado: 💍 Aliança
              </p>
            </div>

            <button
              type="button"
              onClick={onComplete}
              className="relative flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-sky-400 to-indigo-400 p-3 font-black text-white shadow-lg shadow-sky-200 transition hover:brightness-105"
            >
              Resgatar minha aliança
              <Heart size={18} fill="white" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* REINICIAR */}
      {!foundKey && (
        <button
          type="button"
          onClick={restart}
          className="relative flex w-full items-center justify-center gap-2 rounded-2xl border border-white bg-white/80 p-3 text-sm font-bold text-sky-600 shadow-sm transition hover:bg-sky-100"
        >
          <RotateCcw size={16} />
          Embaralhar todos os baús
        </button>
      )}

      <p className="relative text-center text-[10px] font-medium leading-relaxed text-sky-400">
        <Gift size={13} className="mr-1 inline" />
        40 baús mágicos, muitas surpresas e uma única chave especial.
      </p>
    </div>
  );
}
