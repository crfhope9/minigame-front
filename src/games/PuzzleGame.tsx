
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  RefreshCw,
  Sparkles,
  Heart,
  Star,
  Crown,
} from "lucide-react";
import { Emoji } from "../components/Emoji";

interface PuzzleGameProps {
  onComplete: () => void;
}

const GRID_SIZE = 3;
const TOTAL_PIECES = GRID_SIZE * GRID_SIZE;

const puzzleSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ffe5f0"/>
      <stop offset="100%" stop-color="#e8dfff"/>
    </linearGradient>
    <linearGradient id="heart" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ff9fbd"/>
      <stop offset="100%" stop-color="#e94e91"/>
    </linearGradient>
  </defs>

  <rect width="600" height="600" fill="url(#bg)"/>

  <circle cx="300" cy="300" r="190" fill="#fff7fb" opacity=".65"/>
  <circle cx="300" cy="300" r="155" fill="none"
    stroke="#f4a8c8" stroke-width="5" stroke-dasharray="10 16"/>

  <path d="M300 425
    C250 385 155 315 155 230
    C155 140 265 115 300 200
    C335 115 445 140 445 230
    C445 315 350 385 300 425Z"
    fill="url(#heart)" stroke="#fff" stroke-width="9"/>

  <path d="M225 235 Q250 205 275 235"
    fill="none" stroke="#fff" stroke-width="12"
    stroke-linecap="round" opacity=".8"/>

  <path d="M360 290 Q380 270 400 290"
    fill="none" stroke="#fff" stroke-width="9"
    stroke-linecap="round" opacity=".7"/>

  <g fill="#fff">
    <path d="M120 120 l10 25 25 10 -25 10 -10 25 -10 -25 -25 -10 25 -10Z"/>
    <path d="M470 125 l8 19 19 8 -19 8 -8 19 -8 -19 -19 -8 19 -8Z"/>
    <path d="M115 410 l8 19 19 8 -19 8 -8 19 -8 -19 -19 -8 19 -8Z"/>
    <path d="M475 430 l9 21 21 9 -21 9 -9 21 -9 -21 -21 -9 21 -9Z"/>
  </g>

  <g fill="#f08db6">
    <circle cx="195" cy="115" r="9"/>
    <circle cx="410" cy="110" r="7"/>
    <circle cx="100" cy="300" r="8"/>
    <circle cx="500" cy="300" r="8"/>
    <circle cx="300" cy="500" r="8"/>
  </g>

  <g transform="translate(95 490)" fill="#fff">
    <circle cx="0" cy="0" r="15"/>
    <circle cx="0" cy="-20" r="12"/>
    <circle cx="19" cy="-6" r="12"/>
    <circle cx="12" cy="15" r="12"/>
    <circle cx="-12" cy="15" r="12"/>
    <circle cx="-19" cy="-6" r="12"/>
    <circle cx="0" cy="0" r="8" fill="#f6c45f"/>
  </g>

  <g transform="translate(490 90)" fill="#fff">
    <circle cx="0" cy="0" r="13"/>
    <circle cx="0" cy="-18" r="10"/>
    <circle cx="17" cy="-5" r="10"/>
    <circle cx="10" cy="15" r="10"/>
    <circle cx="-10" cy="15" r="10"/>
    <circle cx="-17" cy="-5" r="10"/>
    <circle cx="0" cy="0" r="7" fill="#f6c45f"/>
  </g>
</svg>
`;

const PUZZLE_IMAGE =
  `url("data:image/svg+xml,${encodeURIComponent(puzzleSvg)}")`;

function createShuffledPuzzle(): number[] {
  const pieces = Array.from(
    { length: TOTAL_PIECES },
    (_, index) => index
  );

  for (let i = pieces.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pieces[i], pieces[j]] = [pieces[j], pieces[i]];
  }

  if (pieces.every((piece, index) => piece === index)) {
    [pieces[0], pieces[1]] = [pieces[1], pieces[0]];
  }

  return pieces;
}

export function PuzzleGame({ onComplete }: PuzzleGameProps) {
  const [pieces, setPieces] = useState<number[]>(createShuffledPuzzle);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [moves, setMoves] = useState(0);
  const [finished, setFinished] = useState(false);

  const correctPieces = useMemo(
    () => pieces.filter((piece, index) => piece === index).length,
    [pieces]
  );

  function swapPieces(from: number, to: number) {
    if (finished || from === to) return;

    const updated = [...pieces];

    [updated[from], updated[to]] = [
      updated[to],
      updated[from],
    ];

    setPieces(updated);
    setMoves((current) => current + 1);
    setSelectedIndex(null);
    setDraggedIndex(null);

    if (updated.every((piece, index) => piece === index)) {
      setFinished(true);
    }
  }

  function handlePointerDown(
    event: React.PointerEvent<HTMLButtonElement>,
    index: number
  ) {
    if (finished) return;

    event.preventDefault();
    setDraggedIndex(index);
    setSelectedIndex(null);
  }

  function handlePointerUp(event: React.PointerEvent<HTMLDivElement>) {
    if (draggedIndex === null || finished) return;

    const element = document.elementFromPoint(
      event.clientX,
      event.clientY
    );

    const targetTile = element?.closest("[data-puzzle-index]");
    const targetIndex = targetTile?.getAttribute("data-puzzle-index");

    if (targetIndex !== null && targetIndex !== undefined) {
      swapPieces(draggedIndex, Number(targetIndex));
    } else {
      setDraggedIndex(null);
    }
  }

  function handleTileClick(index: number) {
    if (finished || draggedIndex !== null) return;

    if (selectedIndex === null) {
      setSelectedIndex(index);
      return;
    }

    if (selectedIndex === index) {
      setSelectedIndex(null);
      return;
    }

    swapPieces(selectedIndex, index);
  }

  function restartGame() {
    setPieces(createShuffledPuzzle());
    setMoves(0);
    setDraggedIndex(null);
    setSelectedIndex(null);
    setFinished(false);
  }

  return (
    <div className="relative w-full space-y-5 overflow-hidden">

      {/* DECORAÇÃO SUPERIOR */}
      <div className="pointer-events-none absolute -right-3 top-0 text-4xl opacity-20">
        <Emoji>🎀</Emoji>
      </div>

      {/* CABEÇALHO DO ATELIÊ */}
      <div className="relative space-y-3 text-center">

        <motion.div
          initial={{ scale: 0, rotate: -15 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", duration: 0.7 }}
          className="mx-auto flex h-20 w-20 items-center justify-center rounded-[1.8rem] border-4 border-white bg-gradient-to-br from-pink-100 to-rose-200 shadow-lg shadow-pink-200"
        >
          <span className="text-4xl">
            <Emoji>🎀</Emoji>
          </span>
        </motion.div>

        <div className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-pink-50 px-4 py-1.5 text-xs font-black uppercase tracking-widest text-pink-500">
          <Sparkles size={14} />
          Hello Kitty's Atelier
        </div>

        <h2 className="text-2xl font-black leading-tight text-[#d34e91] sm:text-3xl">
          Monte o coração!
        </h2>

        <p className="mx-auto max-w-sm text-sm leading-relaxed text-[#9c6480]">
          Uma lembrança especial está esperando para ser montada.
          Junte todas as pecinhas com carinho!
        </p>

        <div className="flex justify-center gap-2 text-lg">
          <Emoji>🌸</Emoji>
          <Emoji>💗</Emoji>
          <Emoji>🌸</Emoji>
        </div>
      </div>

      {/* PAINEL DE ESTATÍSTICAS */}
      <div className="grid grid-cols-3 gap-2">

        <div className="rounded-2xl border border-pink-100 bg-gradient-to-br from-white to-pink-50 p-3 text-center shadow-sm">
          <div className="mb-1 flex justify-center text-pink-400">
            <Heart size={19} fill="currentColor" />
          </div>
          <p className="text-[10px] font-bold uppercase tracking-wide text-pink-400">
            Peças certas
          </p>
          <p className="text-lg font-black text-pink-700">
            {correctPieces}/{TOTAL_PIECES}
          </p>
        </div>

        <div className="rounded-2xl border border-purple-100 bg-gradient-to-br from-white to-purple-50 p-3 text-center shadow-sm">
          <div className="mb-1 flex justify-center text-purple-400">
            <Star size={19} fill="currentColor" />
          </div>
          <p className="text-[10px] font-bold uppercase tracking-wide text-purple-400">
            Movimentos
          </p>
          <p className="text-lg font-black text-purple-700">
            {moves}
          </p>
        </div>

        <div className="rounded-2xl border border-rose-100 bg-gradient-to-br from-white to-rose-50 p-3 text-center shadow-sm">
          <div className="mb-1 flex justify-center text-rose-400">
            <Crown size={19} />
          </div>
          <p className="text-[10px] font-bold uppercase tracking-wide text-rose-400">
            Progresso
          </p>
          <p className="text-lg font-black text-rose-700">
            {Math.round((correctPieces / TOTAL_PIECES) * 100)}%
          </p>
        </div>

      </div>

      {/* BARRA DE PROGRESSO */}
      <div className="space-y-2">
        <div className="flex justify-between text-xs font-bold text-pink-500">
          <span>Montagem do coração</span>
          <span>{correctPieces} de {TOTAL_PIECES}</span>
        </div>

        <div className="h-3 overflow-hidden rounded-full border border-pink-100 bg-pink-50 p-[2px]">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-pink-400 via-rose-400 to-purple-400"
            animate={{
              width: `${(correctPieces / TOTAL_PIECES) * 100}%`,
            }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* QUADRO DO QUEBRA-CABEÇA */}
      <div className="relative mx-auto w-full max-w-[390px]">

        <div className="absolute -inset-2 rounded-[2rem] bg-gradient-to-br from-pink-200 via-rose-100 to-purple-200 opacity-70 blur-sm" />

        <div className="relative rounded-[1.8rem] border-[5px] border-white bg-gradient-to-br from-[#ffcadd] to-[#e9d9ff] p-2 shadow-xl shadow-pink-200/60 sm:p-3">

          {/* ENFEITES DO QUADRO */}
          <div className="mb-2 flex items-center justify-between px-2">
            <span className="text-xl">
              <Emoji>🎀</Emoji>
            </span>

            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-pink-600/70">
              My Sweet Puzzle
            </span>

            <span className="text-xl">
              <Emoji>🎀</Emoji>
            </span>
          </div>

          <div
            onPointerUp={handlePointerUp}
            onPointerCancel={() => setDraggedIndex(null)}
            className="grid aspect-square grid-cols-3 gap-1.5 rounded-xl border-4 border-white/80 bg-white/50 p-1.5 shadow-inner sm:gap-2 sm:p-2"
            style={{ touchAction: "none" }}
          >
            {pieces.map((piece, index) => {
              const isCorrect = piece === index;
              const isDragging = draggedIndex === index;
              const isSelected = selectedIndex === index;

              const imageColumn = piece % GRID_SIZE;
              const imageRow = Math.floor(piece / GRID_SIZE);

              return (
                <motion.button
                  key={piece}
                  type="button"
                  data-puzzle-index={index}
                  onPointerDown={(event) =>
                    handlePointerDown(event, index)
                  }
                  onClick={(event) => {
                    if (event.detail === 0) {
                      handleTileClick(index);
                    }
                  }}
                  animate={{
                    scale: isDragging ? 0.92 : isSelected ? 0.96 : 1,
                    opacity: isDragging ? 0.65 : 1,
                    rotate: isSelected ? -2 : 0,
                  }}
                  whileHover={!finished ? { scale: 1.035 } : {}}
                  transition={{ duration: 0.15 }}
                  aria-label={`Peça ${index + 1}, ${
                    isCorrect ? "posição correta" : "posição incorreta"
                  }`}
                  className={[
                    "relative min-w-0 overflow-hidden rounded-xl",
                    "border-[3px] shadow-sm transition-colors duration-150",
                    "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-pink-400",
                    isCorrect
                      ? "border-white"
                      : "border-white/70",
                    isSelected
                      ? "z-10 ring-4 ring-pink-400 shadow-lg"
                      : "",
                    isDragging
                      ? "z-20 cursor-grabbing"
                      : "cursor-grab",
                  ].join(" ")}
                  style={{
                    backgroundImage: PUZZLE_IMAGE,
                    backgroundSize: "300% 300%",
                    backgroundPosition: `${
                      imageColumn * 50
                    }% ${imageRow * 50}%`,
                  }}
                >
                  {isCorrect && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full border border-pink-100 bg-white/95 text-pink-500 shadow-sm"
                    >
                      <Check size={12} strokeWidth={3} />
                    </motion.span>
                  )}

                  {isSelected && (
                    <span className="absolute inset-0 border-2 border-pink-400 bg-pink-300/10" />
                  )}
                </motion.button>
              );
            })}
          </div>

          <div className="mt-2 flex items-center justify-center gap-2 text-[10px] font-bold text-pink-700/70">
            <Sparkles size={12} />
            Um coração feito de pequenos momentos
            <Sparkles size={12} />
          </div>
        </div>
      </div>

      {/* INSTRUÇÕES */}
      <div className="rounded-2xl border border-dashed border-pink-200 bg-pink-50/80 p-4">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm">
            <Emoji>🐱</Emoji>
          </div>

          <div>
            <h3 className="text-sm font-extrabold text-pink-700">
              Como brincar?
            </h3>

            <p className="mt-1 text-xs leading-relaxed text-pink-600/80">
              Arraste uma pecinha até outra para trocar suas posições.
              Também pode tocar em duas peças diferentes para trocá-las.
            </p>
          </div>
        </div>
      </div>

      {/* BOTÃO REINICIAR */}
      {!finished && (
        <motion.button
          type="button"
          whileTap={{ scale: 0.96 }}
          onClick={restartGame}
          className="mx-auto flex min-h-11 items-center justify-center gap-2 rounded-2xl border-2 border-pink-200 bg-white px-5 py-2.5 text-sm font-extrabold text-pink-600 shadow-sm transition hover:border-pink-300 hover:bg-pink-50"
        >
          <RefreshCw size={16} />
          Embaralhar novamente
        </motion.button>
      )}

      {/* TELA DE VITÓRIA */}
      <AnimatePresence>
        {finished && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85 }}
            className="relative overflow-hidden rounded-[2rem] border-2 border-pink-200 bg-gradient-to-br from-[#fff0f6] via-[#ffe0ed] to-[#eee4ff] p-6 text-center shadow-lg shadow-pink-200/50"
          >
            {/* DECORAÇÕES */}
            <div className="pointer-events-none absolute left-3 top-3 text-2xl opacity-60">
              <Emoji>✨</Emoji>
            </div>

            <div className="pointer-events-none absolute right-3 top-3 text-2xl opacity-60">
              <Emoji>🌸</Emoji>
            </div>

            <motion.div
              animate={{
                rotate: [0, -10, 10, 0],
                scale: [1, 1.15, 1],
              }}
              transition={{ repeat: 2, duration: 0.7 }}
              className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full border-4 border-white bg-pink-100 text-5xl shadow-lg"
            >
              <Emoji>💗</Emoji>
            </motion.div>

            <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-1.5 text-xs font-black uppercase tracking-widest text-pink-500">
              <Sparkles size={14} />
              Missão cumprida
            </div>

            <h3 className="text-2xl font-black text-pink-700">
              Que coração lindo!
            </h3>

            <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-pink-700/80">
              Você conseguiu juntar todas as pecinhas!
              O primeiro pedacinho da nossa aventura está completo.
            </p>

            <div className="my-5 rounded-2xl border border-white bg-white/70 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-pink-400">
                Seu primeiro prêmio
              </p>

              <div className="mt-2 flex items-center justify-center gap-2 text-sm font-black text-pink-600">
                <Emoji>💗</Emoji>
                Token conquistado: Coração
                <Emoji>💗</Emoji>
              </div>
            </div>

            <button
              type="button"
              onClick={onComplete}
              className="min-h-12 w-full rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 px-5 py-3 font-black text-white shadow-lg shadow-pink-200 transition hover:brightness-105 active:scale-95"
            >
              Conquistar meu coração <Emoji>🎀</Emoji>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
