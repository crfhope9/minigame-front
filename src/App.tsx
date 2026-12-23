
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import {
  Heart,
  Lock,
  Star,
  Gift,
  Check,
  X,
  RotateCcw,
} from "lucide-react";

import { phases } from "./data/phases";
import { useProgress } from "./hooks/useProgress";

import { Emoji } from "./components/Emoji";
import { FloatingHelloKitty } from "./components/FloatingHelloKitty";
import { FinalLetter } from "./components/FinalLetter";

import { PuzzleGame } from "./games/PuzzleGame";
import { MemoryGame } from "./games/MemoryGame";
import { QuizGame } from "./games/QuizGame";
import { WordSearchGame } from "./games/WordSearchGame";
import { ChestGame } from "./games/ChestGame";
import { MazeGame } from "./games/MazeGame";
import { WordScrambleGame } from "./games/WordScrambleGame";
import { HeartCollectorGame } from "./games/HeartCollectorGame";
import { ChestHuntGame } from "./games/ChestHuntGame";
import { FinalSecretGame } from "./games/FinalSecretGame";

import "./index.css";

export default function App() {
  const {
    completedPhases,
    tokens,
    completePhase,
    resetProgress,
  } = useProgress();

  const [selectedPhase, setSelectedPhase] =
    useState<number | null>(null);

  const [showResetConfirmation, setShowResetConfirmation] =
    useState(false);

  const safeCompletedPhases = Array.isArray(completedPhases)
    ? completedPhases
    : [];

  const safeTokens = Array.isArray(tokens) ? tokens : [];

  const completed = safeCompletedPhases.length;

  const allCompleted = completed >= phases.length;

  const progressPercentage =
    phases.length > 0
      ? Math.round((completed / phases.length) * 100)
      : 0;

  const currentPhase = phases.find(
    (phase) => phase.id === selectedPhase
  );

  function isUnlocked(phaseId: number) {
    if (phaseId === 1) return true;

    return safeCompletedPhases.includes(phaseId - 1);
  }

  function finishPhase() {
    if (!currentPhase) return;

    completePhase(currentPhase.id, currentPhase.token);
    setSelectedPhase(null);
  }

  function handleReset() {
    resetProgress();
    setSelectedPhase(null);
    setShowResetConfirmation(false);
  }

  return (
    <main className="relative isolate min-h-screen overflow-x-hidden bg-[#fff5fa] px-4 py-6 text-[#75465e] sm:px-6 sm:py-10">

      {/* FUNDO ANIMADO */}
      <FloatingHelloKitty />

      {/* CONTEÚDO PRINCIPAL */}
      <div className="relative z-10 mx-auto w-full max-w-5xl space-y-8">

        {/* CABEÇALHO */}
        <header className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#ffd6e8] via-[#ffe7f1] to-[#eadfff] px-5 py-9 text-center shadow-lg shadow-pink-100 sm:px-10 sm:py-12">

          <div className="pointer-events-none absolute left-5 top-5 text-2xl opacity-70">
            <Emoji>🌸</Emoji>
          </div>

          <div className="pointer-events-none absolute right-6 top-8 text-2xl opacity-70">
            <Emoji>✨</Emoji>
          </div>

          <div className="pointer-events-none absolute bottom-5 left-10 text-xl opacity-70">
            <Emoji>💗</Emoji>
          </div>

          <div className="pointer-events-none absolute bottom-5 right-10 text-xl opacity-70">
            <Emoji>🌷</Emoji>
          </div>

          <motion.div
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", duration: 0.8 }}
            className="mb-4 flex justify-center"
          >
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/80 shadow-md">
              <Heart
                size={42}
                fill="#f472b6"
                color="#ec4899"
              />
            </div>
          </motion.div>

          <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-pink-600">
            Uma aventura especial
          </p>

          <h1 className="text-3xl font-black leading-tight text-[#c64e88] sm:text-5xl">
            Aventura até o
            <br />
            Coração da Ninha
          </h1>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-[#925b78] sm:text-base">
            Uma jornada cheia de desafios, descobertas e pequenos
            pedacinhos de amor.
          </p>

          <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/80 px-5 py-2 text-sm font-bold text-pink-600 shadow-sm">
            <Heart size={16} fill="currentColor" />
            2 anos e 10 meses de história
          </div>
        </header>

        {/* PROGRESSO */}
        <section className="rounded-3xl border border-pink-100 bg-white p-5 shadow-sm sm:p-7">

          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold text-pink-700">
                Sua aventura
              </h2>

              <p className="mt-1 text-sm text-pink-400">
                {allCompleted
                  ? "Você conquistou todos os tokens!"
                  : `${completed} de ${phases.length} fases concluídas`}
              </p>
            </div>

            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-pink-50">
              <span className="text-lg font-black text-pink-600">
                {progressPercentage}%
              </span>
            </div>
          </div>

          <div className="h-3 overflow-hidden rounded-full bg-pink-100">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPercentage}%` }}
              transition={{ duration: 0.7 }}
              className="h-full rounded-full bg-gradient-to-r from-pink-400 to-purple-400"
            />
          </div>

          <p className="mt-4 text-center text-sm text-pink-500">
            {allCompleted ? (
              <>
                Você conseguiu! Seu presente está esperando!{" "}
                <Emoji>💌</Emoji>
              </>
            ) : (
              <>
                Você já conquistou {completed} tokens mágicos!{" "}
                <Emoji>✨</Emoji>
              </>
            )}
          </p>
        </section>

        {/* FASES */}
        <section>
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-pink-100">
              <Star
                size={23}
                fill="#ec4899"
                color="#ec4899"
              />
            </div>

            <div>
              <h2 className="text-xl font-black text-pink-700 sm:text-2xl">
                Os desafios mágicos
              </h2>

              <p className="text-sm text-pink-400">
                Complete cada fase para avançar.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {phases.map((phase, index) => {
              const unlocked = isUnlocked(phase.id);

              const isCompleted = safeCompletedPhases.includes(
                phase.id
              );

              return (
                <motion.button
                  key={phase.id}
                  type="button"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.04 }}
                  disabled={!unlocked}
                  onClick={() => setSelectedPhase(phase.id)}
                  className={[
                    "relative flex min-h-[112px] w-full items-center gap-4 rounded-3xl border p-4 text-left transition-all",
                    unlocked
                      ? "border-pink-100 bg-white shadow-sm hover:-translate-y-1 hover:border-pink-300 hover:shadow-md active:scale-[0.98]"
                      : "cursor-not-allowed border-pink-50 bg-pink-50/60 opacity-60",
                  ].join(" ")}
                >
                  <div
                    className={[
                      "flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-3xl",
                      isCompleted
                        ? "bg-green-50"
                        : unlocked
                          ? "bg-pink-50"
                          : "bg-gray-100",
                    ].join(" ")}
                  >
                    {isCompleted ? (
                      <Check
                        size={30}
                        color="#22c55e"
                        strokeWidth={3}
                      />
                    ) : (
                      <Emoji>{phase.token}</Emoji>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-pink-400">
                      Fase {String(phase.id).padStart(2, "0")}
                    </p>

                    <h3 className="mt-1 font-extrabold text-pink-800">
                      {phase.title}
                    </h3>

                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-pink-400">
                      {phase.description}
                    </p>

                    <p className="mt-2 text-xs font-bold text-pink-500">
                      Token: {phase.tokenName}
                    </p>
                  </div>

                  <div className="shrink-0">
                    {isCompleted ? (
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-green-100">
                        <Check size={19} color="#16a34a" />
                      </span>
                    ) : unlocked ? (
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-pink-100">
                        <Heart size={18} color="#ec4899" />
                      </span>
                    ) : (
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100">
                        <Lock size={17} color="#a1a1aa" />
                      </span>
                    )}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </section>

        {/* COLEÇÃO DE TOKENS */}
        <section className="rounded-3xl border border-pink-100 bg-white p-5 shadow-sm sm:p-7">

          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-purple-100">
              <Gift size={22} color="#a855f7" />
            </div>

            <div>
              <h2 className="text-xl font-black text-pink-700">
                Coleção mágica
              </h2>

              <p className="text-sm text-pink-400">
                Seus tokens conquistados.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-5 gap-3 sm:grid-cols-10">
            {phases.map((phase) => {
              const earned = safeCompletedPhases.includes(phase.id);

              return (
                <div
                  key={phase.id}
                  title={
                    earned
                      ? phase.tokenName
                      : "Token ainda não conquistado"
                  }
                  className={[
                    "flex aspect-square items-center justify-center rounded-2xl text-2xl transition-all",
                    earned
                      ? "bg-pink-100 shadow-sm"
                      : "bg-gray-100 opacity-40 grayscale",
                  ].join(" ")}
                >
                  {earned ? (
                    <Emoji>{phase.token}</Emoji>
                  ) : (
                    <Lock size={19} color="#a1a1aa" />
                  )}
                </div>
              );
            })}
          </div>

          <p className="mt-4 text-center text-xs text-pink-400">
            {safeTokens.length} tokens coletados de {phases.length}.
          </p>
        </section>

        {/* PRESENTE FINAL */}
        <section className="overflow-hidden rounded-3xl border border-pink-200 bg-gradient-to-br from-[#ffe1ef] to-[#eee2ff] p-6 text-center shadow-sm sm:p-8">

          <div className="mb-3 flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/80">
              <Gift size={32} color="#d94691" />
            </div>
          </div>

          <h2 className="text-xl font-black text-pink-700 sm:text-2xl">
            Um presente especial
          </h2>

          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-pink-800/70">
            Existe uma última surpresa esperando por você.
            Complete todos os desafios para descobrir.
          </p>

          <button
            type="button"
            disabled={!allCompleted}
            onClick={() => setSelectedPhase(11)}
            className={[
              "mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl px-6 py-3 font-extrabold transition-all",
              allCompleted
                ? "bg-pink-500 text-white shadow-lg shadow-pink-200 hover:bg-pink-600 active:scale-95"
                : "cursor-not-allowed bg-white/70 text-pink-300",
            ].join(" ")}
          >
            {allCompleted ? (
              <>
                Abrir minha surpresa <Emoji>💌</Emoji>
              </>
            ) : (
              <>
                <Lock size={17} />
                Presente bloqueado
              </>
            )}
          </button>
        </section>

        {/* RODAPÉ */}
        <footer className="space-y-4 pb-5 text-center">

          <div className="flex justify-center gap-2 text-xl">
            <Emoji>🌸</Emoji>
            <Emoji>💗</Emoji>
            <Emoji>🌷</Emoji>
          </div>

          <p className="text-sm font-bold text-pink-500">
            Feito com carinho para Ninha.
          </p>

          <button
            type="button"
            onClick={() => setShowResetConfirmation(true)}
            className="inline-flex min-h-10 items-center gap-2 rounded-xl px-3 py-2 text-xs text-pink-400 transition hover:bg-pink-100 hover:text-pink-600"
          >
            <RotateCcw size={13} />
            Reiniciar toda a aventura
          </button>
        </footer>
      </div>

      {/* MODAL DAS FASES */}
      <AnimatePresence>
        {selectedPhase !== null && (
          <motion.div
            key="phase-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                setSelectedPhase(null);
              }
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#60334f]/50 p-3 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ duration: 0.2 }}
              className="relative max-h-[92dvh] w-full max-w-3xl overflow-y-auto rounded-[2rem] bg-white p-3 shadow-2xl sm:p-5"
            >
              {/* BOTÃO FECHAR */}
              <button
                type="button"
                onClick={() => setSelectedPhase(null)}
                aria-label="Fechar desafio"
                className="absolute right-4 top-4 z-50 flex h-10 w-10 items-center justify-center rounded-full bg-pink-50 text-pink-500 transition hover:bg-pink-100"
              >
                <X size={20} />
              </button>

              {/* CARTA FINAL */}
              {selectedPhase === 11 ? (
                <FinalLetter
                  onClose={() => setSelectedPhase(null)}
                />
              ) : currentPhase ? (
                <div className="pt-8">

                  {currentPhase.id === 1 && (
                    <PuzzleGame onComplete={finishPhase} />
                  )}

                  {currentPhase.id === 2 && (
                    <MemoryGame onComplete={finishPhase} />
                  )}

                  {currentPhase.id === 3 && (
                    <QuizGame onComplete={finishPhase} />
                  )}

                  {currentPhase.id === 4 && (
                    <WordSearchGame onComplete={finishPhase} />
                  )}

                  {currentPhase.id === 5 && (
                    <ChestGame onComplete={finishPhase} />
                  )}

                  {currentPhase.id === 6 && (
                    <MazeGame onComplete={finishPhase} />
                  )}

                  {currentPhase.id === 7 && (
                    <WordScrambleGame onComplete={finishPhase} />
                  )}

                  {currentPhase.id === 8 && (
                    <HeartCollectorGame onComplete={finishPhase} />
                  )}

                  {currentPhase.id === 9 && (
                    <ChestHuntGame onComplete={finishPhase} />
                  )}

                  {currentPhase.id === 10 && (
                    <FinalSecretGame onComplete={finishPhase} />
                  )}

                  {currentPhase.id > 10 && (
                    <div className="space-y-5 py-8 text-center">

                      <div className="text-5xl">
                        <Emoji>{currentPhase.token}</Emoji>
                      </div>

                      <p className="text-xs font-bold uppercase tracking-widest text-pink-400">
                        Fase {currentPhase.id}
                      </p>

                      <h2 className="text-2xl font-black text-pink-600">
                        {currentPhase.title}
                      </h2>

                      <p className="text-sm leading-relaxed text-pink-800/70">
                        {currentPhase.description}
                      </p>

                      <div className="rounded-2xl bg-pink-50 p-4 text-sm text-pink-600">
                        Este desafio ainda está sendo desenvolvido!
                        <Emoji> ✨</Emoji>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedPhase(null)}
                        className="min-h-12 w-full rounded-xl bg-pink-500 px-5 py-3 font-bold text-white"
                      >
                        Voltar para as fases
                      </button>
                    </div>
                  )}
                </div>
              ) : null}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CONFIRMAÇÃO DE REINÍCIO */}
      <AnimatePresence>
        {showResetConfirmation && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-sm rounded-3xl bg-white p-6 text-center shadow-xl"
            >
              <div className="mb-4 flex justify-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-pink-100">
                  <RotateCcw size={25} color="#ec4899" />
                </div>
              </div>

              <h3 className="text-xl font-black text-pink-700">
                Reiniciar aventura?
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-pink-400">
                Todo o progresso e os tokens conquistados serão
                apagados deste dispositivo.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3">

                <button
                  type="button"
                  onClick={() => setShowResetConfirmation(false)}
                  className="min-h-11 rounded-xl bg-gray-100 px-3 py-2 font-bold text-gray-600"
                >
                  Cancelar
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className="min-h-11 rounded-xl bg-pink-500 px-3 py-2 font-bold text-white"
                >
                  Reiniciar
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
