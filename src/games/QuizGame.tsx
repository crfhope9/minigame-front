
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  XCircle,
  Star,
  Sparkles,
  Heart,
  Flower2,
  RotateCcw,
  Rabbit,
} from "lucide-react";
import { Emoji } from "../components/Emoji";

interface QuizGameProps {
  onComplete: () => void;
}

const QUESTIONS = [
  {
    question: "Quem fica mais tempo sem tomar banho???",
    options: [
      "Ninha, óbvio",
      "Teteu, óbvio (to de olho se vc marcar essa heimmmm) ",
      "Os dois são fedidos",
      "Os dois são bem limpinhos",
    ],
    correctIndex: 3,
  },
  {
    question: "Qual parte de mim vc mais gosta??",
    options: [
      "Meu Cabelo",
      "Meu sorriso",
      "Meus olhos",
      "... hehehe",
      "Meu pé (não entendi a risada",
      "Nenhuma pq vc me acha feio",
      "Todas meu amor, vc é perfeito!!!!!",
    ],
    correctIndex: 6,
  },
  {
    question: "Qual desses me estressa mais?",
    options: [
      "Jogar",
      "Flamengo",
      "Gente burra",
      "Todos amor, tem que se acalmar",
      "Nenhum amor, vc é bem calminho",
    ],
    correctIndex: 3,
  },
  {
    question: "Qual vc acha que eu escolheria??",
    options: [
      "Pizza",
      "Sushi",
      "Hotdog",
      "Churrasco",
      "Pastel",
      "Açaí",
    ],
    correctIndex: 0,
  },
  {
    question: "E por ultimo ... QUEM AMA MAIS??",
    options: [
      "Ninha né",
      "Teteu né",
      "Os dois né",
      "Vamo ter que resolver isso numa guerra de travesseiro",
    ],
    correctIndex: 3,
  },
];

export function QuizGame({ onComplete }: QuizGameProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [finished, setFinished] = useState(false);

  const question = QUESTIONS[currentQuestion];
  const progress = ((currentQuestion + 1) / QUESTIONS.length) * 100;

  function checkAnswer() {
    if (selectedAnswer === null || answered) return;

    setAnswered(true);

    if (selectedAnswer === question.correctIndex) {
      setScore((previous) => previous + 1);
    }
  }

  function nextQuestion() {
    if (currentQuestion === QUESTIONS.length - 1) {
      setFinished(true);
      return;
    }

    setCurrentQuestion((previous) => previous + 1);
    setSelectedAnswer(null);
    setAnswered(false);
  }

  function restartQuiz() {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setScore(0);
    setAnswered(false);
    setFinished(false);
  }

  return (
    <div className="relative overflow-hidden rounded-[2rem] border-2 border-pink-200 bg-gradient-to-b from-[#fffafd] via-[#fff4f8] to-[#fff0f5] p-4 shadow-[0_15px_45px_rgba(244,114,182,0.15)] sm:p-6">

      {/* Decorações do jardim */}
      <div className="pointer-events-none absolute -right-5 -top-5 text-8xl opacity-[0.09]">
        <Emoji>🌸</Emoji>
      </div>

      <div className="pointer-events-none absolute -bottom-6 -left-5 text-8xl opacity-[0.09]">
        <Emoji>🌷</Emoji>
      </div>

      <div className="pointer-events-none absolute left-4 top-36 text-pink-300/30">
        <Sparkles size={22} />
      </div>

      <div className="pointer-events-none absolute bottom-44 right-4 text-pink-300/30">
        <Flower2 size={24} />
      </div>

      {!finished ? (
        <>
          {/* Cabeçalho */}
          <header className="relative space-y-3 text-center">
            <motion.div
              animate={{
                y: [0, -6, 0],
                rotate: [-3, 3, -3],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="mx-auto flex h-24 w-24 items-center justify-center rounded-[2rem] border-2 border-pink-200 bg-white shadow-[0_6px_20px_rgba(244,114,182,0.15)]"
            >
              <img
                src="/images/mymelody.png"
                alt="My Melody"
                draggable={false}
                className="h-20 w-20 select-none object-contain"
              />
            </motion.div>

            <div>
              <div className="mb-2 flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-[0.25em] text-pink-400">
                <Flower2 size={14} />
                My Melody's Garden
                <Flower2 size={14} />
              </div>

              <h2 className="text-2xl font-black tracking-tight text-pink-600 sm:text-3xl">
                Quiz do Casal
              </h2>

              <p className="mt-2 text-sm font-medium text-rose-400">
                Vamos descobrir o quanto você conhece nossa história?
              </p>
            </div>
          </header>

          {/* Progresso */}
          <div className="relative mt-6 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-pink-500">
                <Sparkles size={13} className="mr-1 inline" />
                Jardim de perguntas
              </span>

              <span className="rounded-full border border-pink-200 bg-white px-3 py-1 text-xs font-black text-pink-500 shadow-sm">
                {currentQuestion + 1}/{QUESTIONS.length}
              </span>
            </div>

            <div className="h-3 overflow-hidden rounded-full border border-pink-200 bg-white p-[2px]">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-pink-300 via-rose-400 to-purple-300"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>

            <div className="flex justify-between text-xs font-bold text-pink-400">
              <span>Pontuação: {score}</span>
              <span>Continue assim! 🌷</span>
            </div>
          </div>

          {/* Pergunta e alternativas */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestion}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.25 }}
              className="relative mt-6 space-y-4"
            >
              {/* Cartão da pergunta */}
              <div className="relative overflow-hidden rounded-[1.7rem] border-2 border-pink-100 bg-white p-5 text-center shadow-sm">
                <div className="absolute right-3 top-3 text-pink-200">
                  <Flower2 size={20} />
                </div>

                <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-pink-50 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-pink-400">
                  <Heart size={12} />
                  Pergunta especial
                </div>

                <h3 className="text-lg font-black leading-relaxed text-pink-700 sm:text-xl">
                  {question.question}
                </h3>

                <div className="mt-3 flex items-center justify-center gap-2 text-xs font-medium text-rose-300">
                  <Emoji>🌸</Emoji>
                  Escolha sua resposta com carinho!
                  <Emoji>🌸</Emoji>
                </div>
              </div>

              {/* Alternativas */}
              <div className="space-y-2.5">
                {question.options.map((option, index) => {
                  const isSelected = selectedAnswer === index;
                  const isCorrect = index === question.correctIndex;

                  let style =
                    "border-pink-100 bg-white text-pink-700 hover:border-pink-300 hover:bg-pink-50";

                  if (answered && isCorrect) {
                    style =
                      "border-green-300 bg-green-50 text-green-700";
                  } else if (answered && isSelected && !isCorrect) {
                    style =
                      "border-red-200 bg-red-50 text-red-600";
                  } else if (isSelected) {
                    style =
                      "border-pink-400 bg-pink-100 text-pink-700 shadow-[0_4px_15px_rgba(244,114,182,0.12)]";
                  }

                  return (
                    <motion.button
                      key={index}
                      type="button"
                      whileHover={!answered ? { x: 4 } : {}}
                      whileTap={!answered ? { scale: 0.98 } : {}}
                      disabled={answered}
                      onClick={() => setSelectedAnswer(index)}
                      className={`flex min-h-14 w-full items-center gap-3 rounded-2xl border-2 p-3 text-left text-sm font-bold transition ${style}`}
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-black ${
                          isSelected
                            ? "bg-pink-400 text-white"
                            : "bg-pink-50 text-pink-400"
                        }`}
                      >
                        {String.fromCharCode(65 + index)}
                      </span>

                      <span className="flex-1 leading-relaxed">
                        {option}
                      </span>

                      {answered && isCorrect && (
                        <CheckCircle2
                          size={20}
                          className="shrink-0 text-green-500"
                        />
                      )}

                      {answered && isSelected && !isCorrect && (
                        <XCircle
                          size={20}
                          className="shrink-0 text-red-400"
                        />
                      )}

                      {!answered && isSelected && (
                        <Heart
                          size={18}
                          fill="currentColor"
                          className="shrink-0 text-pink-400"
                        />
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Feedback */}
          <AnimatePresence>
            {answered && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`relative mt-4 rounded-2xl border-2 p-4 text-center ${
                  selectedAnswer === question.correctIndex
                    ? "border-green-200 bg-green-50"
                    : "border-pink-200 bg-pink-50"
                }`}
              >
                <p className="text-sm font-bold text-pink-700">
                  {selectedAnswer === question.correctIndex
                    ? "AcerTOUUU! Você conhece bem nossa história! 💗"
                    : "Quase! A resposta certa está destacada. 🌷"}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Botão */}
          <div className="relative mt-5">
            {!answered ? (
              <button
                type="button"
                disabled={selectedAnswer === null}
                onClick={checkAnswer}
                className="flex min-h-13 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-pink-400 to-rose-400 px-5 py-3 font-black text-white shadow-[0_5px_18px_rgba(244,114,182,0.2)] transition hover:brightness-105 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-35"
              >
                Confirmar resposta
                <CheckCircle2 size={18} />
              </button>
            ) : (
              <button
                type="button"
                onClick={nextQuestion}
                className="flex min-h-13 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-pink-400 to-rose-400 px-5 py-3 font-black text-white shadow-[0_5px_18px_rgba(244,114,182,0.2)] transition hover:brightness-105 active:scale-[0.98]"
              >
                {currentQuestion === QUESTIONS.length - 1
                  ? "Ver meu resultado"
                  : "Próxima pergunta"}
                <Sparkles size={18} />
              </button>
            )}
          </div>

          <p className="relative pt-3 text-center text-[10px] font-bold uppercase tracking-[0.2em] text-pink-300">
            <Emoji>🐰</Emoji> Made with love and flowers <Emoji>🌷</Emoji>
          </p>
        </>
      ) : (
        /* Resultado */
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="relative space-y-5 py-5 text-center"
        >
          <motion.div
            animate={{
              y: [0, -6, 0],
              rotate: [-3, 3, -3],
            }}
            transition={{ duration: 3, repeat: Infinity }}
            className="mx-auto flex h-32 w-32 items-center justify-center rounded-[2.2rem] border-2 border-pink-200 bg-white shadow-[0_8px_25px_rgba(244,114,182,0.15)]"
          >
            <img
              src="/images/mymelody.png"
              alt="My Melody"
              draggable={false}
              className="h-28 w-28 select-none object-contain"
            />
          </motion.div>

          <div>
            <div className="mb-2 flex items-center justify-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-pink-400">
              <Flower2 size={15} />
              Jardim completo
              <Flower2 size={15} />
            </div>

            <h2 className="text-3xl font-black text-pink-600">
              Quiz concluído!
            </h2>

            <p className="mt-2 text-sm text-rose-400">
              A My Melody preparou uma surpresa para você!
            </p>
          </div>

          {/* Pontuação */}
          <div className="rounded-[1.7rem] border-2 border-pink-100 bg-white p-6 shadow-sm">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              className="flex justify-center"
            >
              <Star size={38} fill="#f9a8d4" color="#ec4899" />
            </motion.div>

            <p className="mt-3 text-5xl font-black text-pink-600">
              {score}
              <span className="text-2xl text-pink-300">
                /{QUESTIONS.length}
              </span>
            </p>

            <p className="mt-3 text-sm font-bold text-pink-500">
              {score === QUESTIONS.length
                ? "PERFEITOOOO! Você acertou tudo! 💗"
                : "Cada resposta faz parte da nossa história! 💗"}
            </p>
          </div>

          {/* Mensagem */}
          <div className="rounded-2xl border border-pink-200 bg-pink-50 p-4">
            <div className="flex items-center justify-center gap-2 text-pink-600">
              <Heart size={17} fill="currentColor" />
              <span className="text-sm font-bold">
                Uma flor para nossa história!
              </span>
              <Heart size={17} fill="currentColor" />
            </div>

            <p className="mt-2 text-xs leading-relaxed text-rose-500">
              Você conquistou mais um pedacinho da nossa aventura.
              Que nossa história continue florescendo cada dia mais!
            </p>
          </div>

          {/* Botões */}
          <div className="space-y-3">
            <button
              type="button"
              onClick={onComplete}
              className="flex min-h-13 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-pink-400 to-rose-400 px-5 py-3 font-black text-white shadow-lg transition hover:brightness-105 active:scale-[0.98]"
            >
              Conquistar token Flor
              <Emoji>🌸</Emoji>
            </button>

            <button
              type="button"
              onClick={restartQuiz}
              className="flex min-h-11 w-full items-center justify-center gap-2 rounded-2xl border-2 border-pink-200 bg-white text-sm font-bold text-pink-500 transition hover:bg-pink-50"
            >
              <RotateCcw size={15} />
              Jogar novamente
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
