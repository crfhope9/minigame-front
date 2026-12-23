
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  RotateCcw,
  Search,
  Sparkles,
  Heart,
  Check,
  Utensils,
  Trophy,
} from "lucide-react";

interface WordSearchGameProps {
  onComplete: () => void;
}

const WORDS = [
  "PIZZA",
  "LANCHE",
  "ACAI",
  "MACARRAO",
  "SORVETE",
  "FINI",
  "CHOCOLATE",
  "TORTA",
  "UVA",
  "MELANCIA",
];

const SIZE = 13;

const DIRECTIONS = [
  [0, 1],
  [0, -1],
  [1, 0],
  [-1, 0],
  [1, 1],
  [-1, -1],
  [1, -1],
  [-1, 1],
] as const;

type Position = {
  row: number;
  col: number;
};

type Puzzle = {
  grid: string[][];
  positions: Record<string, Position[]>;
};

function generatePuzzle(): Puzzle {
  for (let attempt = 0; attempt < 100; attempt++) {
    const grid: (string | null)[][] = Array.from(
      { length: SIZE },
      () => Array(SIZE).fill(null)
    );

    const positions: Record<string, Position[]> = {};
    let success = true;

    const shuffledWords = [...WORDS].sort(
      () => Math.random() - 0.5
    );

    for (const word of shuffledWords) {
      const directions = [...DIRECTIONS].sort(
        () => Math.random() - 0.5
      );

      let placed = false;

      for (const [dr, dc] of directions) {
        const possibleStarts: Position[] = [];

        for (let row = 0; row < SIZE; row++) {
          for (let col = 0; col < SIZE; col++) {
            const endRow = row + dr * (word.length - 1);
            const endCol = col + dc * (word.length - 1);

            if (
              endRow < 0 ||
              endRow >= SIZE ||
              endCol < 0 ||
              endCol >= SIZE
            ) {
              continue;
            }

            let valid = true;

            for (let i = 0; i < word.length; i++) {
              const existing = grid[row + dr * i][col + dc * i];

              if (existing !== null && existing !== word[i]) {
                valid = false;
                break;
              }
            }

            if (valid) {
              possibleStarts.push({ row, col });
            }
          }
        }

        if (possibleStarts.length === 0) continue;

        const start =
          possibleStarts[
            Math.floor(Math.random() * possibleStarts.length)
          ];

        const wordPositions: Position[] = [];

        for (let i = 0; i < word.length; i++) {
          const row = start.row + dr * i;
          const col = start.col + dc * i;

          grid[row][col] = word[i];
          wordPositions.push({ row, col });
        }

        positions[word] = wordPositions;
        placed = true;
        break;
      }

      if (!placed) {
        success = false;
        break;
      }
    }

    if (!success) continue;

    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    const completedGrid = grid.map((row) =>
      row.map(
        (letter) =>
          letter ??
          alphabet[Math.floor(Math.random() * alphabet.length)]
      )
    );

    return {
      grid: completedGrid,
      positions,
    };
  }

  throw new Error("Não foi possível gerar o caça-palavras.");
}

function getLine(start: Position, end: Position): Position[] {
  const rowDiff = end.row - start.row;
  const colDiff = end.col - start.col;

  if (
    rowDiff !== 0 &&
    colDiff !== 0 &&
    Math.abs(rowDiff) !== Math.abs(colDiff)
  ) {
    return [];
  }

  const steps = Math.max(
    Math.abs(rowDiff),
    Math.abs(colDiff)
  );

  if (steps === 0) return [start];

  const rowStep = Math.sign(rowDiff);
  const colStep = Math.sign(colDiff);

  return Array.from({ length: steps + 1 }, (_, i) => ({
    row: start.row + rowStep * i,
    col: start.col + colStep * i,
  }));
}

export function WordSearchGame({
  onComplete,
}: WordSearchGameProps) {
  const [puzzle, setPuzzle] = useState<Puzzle>(() =>
    generatePuzzle()
  );

  const [foundWords, setFoundWords] = useState<string[]>([]);
  const [selection, setSelection] = useState<Position[]>([]);
  const [isSelecting, setIsSelecting] = useState(false);
  const [lastFound, setLastFound] = useState("");
  const [message, setMessage] = useState(
    "Encontre as 10 comidinhas escondidas!"
  );

  const completed = foundWords.length === WORDS.length;

  const foundPositions = useMemo(() => {
    const result = new Set<string>();

    foundWords.forEach((word) => {
      puzzle.positions[word]?.forEach(({ row, col }) => {
        result.add(`${row}-${col}`);
      });
    });

    return result;
  }, [foundWords, puzzle]);

  const selectedPositions = useMemo(
    () =>
      new Set(
        selection.map(({ row, col }) => `${row}-${col}`)
      ),
    [selection]
  );

  function getCellFromEvent(
    event: React.PointerEvent<HTMLDivElement>
  ): Position | null {
    const element = document.elementFromPoint(
      event.clientX,
      event.clientY
    );

    const cell = element?.closest("[data-cell]");

    if (!cell) return null;

    const row = Number(cell.getAttribute("data-row"));
    const col = Number(cell.getAttribute("data-col"));

    if (Number.isNaN(row) || Number.isNaN(col)) return null;

    return { row, col };
  }

  function handlePointerDown(
    event: React.PointerEvent<HTMLDivElement>
  ) {
    if (completed) return;

    const cell = getCellFromEvent(event);
    if (!cell) return;

    event.preventDefault();

    setIsSelecting(true);
    setSelection([cell]);
    setMessage("Continue arrastando até a última letra!");
  }

  function handlePointerMove(
    event: React.PointerEvent<HTMLDivElement>
  ) {
    if (!isSelecting || selection.length === 0) return;

    const cell = getCellFromEvent(event);
    if (!cell) return;

    const line = getLine(selection[0], cell);

    if (line.length > 0 && line.length <= SIZE) {
      setSelection(line);
    }
  }

  function handlePointerUp() {
    if (!isSelecting) return;

    if (selection.length > 1) {
      const selectedWord = selection
        .map(({ row, col }) => puzzle.grid[row][col])
        .join("");

      const reversedWord = selectedWord
        .split("")
        .reverse()
        .join("");

      const matchedWord = WORDS.find(
        (word) =>
          (word === selectedWord || word === reversedWord) &&
          !foundWords.includes(word)
      );

      if (matchedWord) {
        const updated = [...foundWords, matchedWord];

        setFoundWords(updated);
        setLastFound(matchedWord);
        setMessage(`Você encontrou ${matchedWord}! 🖤`);

        if (updated.length === WORDS.length) {
          setMessage("Você encontrou todas as comidinhas! 🏆");
          setTimeout(onComplete, 1400);
        }
      } else {
        setMessage("Essa não! Tente encontrar outra palavra.");
      }
    }

    setSelection([]);
    setIsSelecting(false);
  }

  function resetGame() {
    setPuzzle(generatePuzzle());
    setFoundWords([]);
    setSelection([]);
    setIsSelecting(false);
    setLastFound("");
    setMessage("Novo tabuleiro! Encontre as 10 comidinhas.");
  }

  const progress = (foundWords.length / WORDS.length) * 100;

  return (
    <div className="w-full max-w-xl mx-auto text-center text-slate-800">

      {/* CABEÇALHO BADTZ-MARU */}
      <div className="relative mb-6 overflow-hidden rounded-[2rem] border-2 border-slate-800 bg-gradient-to-br from-slate-950 via-slate-800 to-slate-700 p-5 shadow-xl">

        <div className="absolute -right-8 -top-10 h-36 w-36 rounded-full bg-yellow-400/10 blur-2xl" />
        <div className="absolute -bottom-10 -left-8 h-32 w-32 rounded-full bg-sky-400/10 blur-2xl" />

        <div className="relative z-10 flex items-center justify-center gap-4">

          <motion.img
            src="/images/badtz.png"
            alt="Badtz-Maru"
            draggable={false}
            className="h-24 w-24 sm:h-32 sm:w-32 object-contain drop-shadow-xl"
            animate={{
              y: [0, -7, 0],
              rotate: [-4, 4, -4],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <div className="text-left">
            <div className="inline-flex items-center gap-1 rounded-full border border-yellow-300/30 bg-yellow-400/15 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-yellow-300">
              <Sparkles className="h-3 w-3" />
              Fase 04
            </div>

            <h2 className="mt-2 text-2xl font-black leading-tight text-white sm:text-3xl">
              Badtz-Maru's
              <span className="block text-yellow-300">
                Snack Challenge!
              </span>
            </h2>

            <p className="mt-2 text-xs font-medium text-slate-300 sm:text-sm">
              Duvido você encontrar tudo...
            </p>
          </div>
        </div>

        <div className="relative z-10 mt-4 flex justify-center gap-2">
          <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-white">
            🍕 Pizza
          </span>
          <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-white">
            🍫 Chocolate
          </span>
          <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-white">
            🍦 Sorvete
          </span>
        </div>
      </div>

      {/* CONTADOR E PROGRESSO */}
      <div className="mb-4 rounded-3xl border-2 border-slate-200 bg-white p-4 shadow-sm">

        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-black text-slate-700">
            <div className="rounded-xl bg-slate-900 p-2 text-yellow-300">
              <Search className="h-4 w-4" />
            </div>
            Comidinhas encontradas
          </div>

          <span className="rounded-full bg-yellow-100 px-3 py-1 text-sm font-black text-slate-800">
            {foundWords.length}/{WORDS.length}
          </span>
        </div>

        <div className="h-3 overflow-hidden rounded-full bg-slate-100">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-slate-800 via-slate-600 to-yellow-400"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4 }}
          />
        </div>

        <p className="mt-2 text-right text-[10px] font-bold text-slate-400">
          {Math.round(progress)}% COMPLETO
        </p>
      </div>

      {/* TABULEIRO */}
      <div className="rounded-[2rem] border-2 border-slate-800 bg-gradient-to-br from-slate-800 via-slate-700 to-slate-900 p-2 shadow-xl sm:p-4">

        <div className="mb-3 flex items-center justify-between px-2">
          <span className="text-xs font-black uppercase tracking-widest text-white">
            <Utensils className="mr-1 inline h-3 w-3 text-yellow-300" />
            Área de investigação
          </span>

          <span className="rounded-full bg-yellow-400 px-2 py-1 text-[9px] font-black text-slate-900">
            13 × 13
          </span>
        </div>

        <div
          className="grid gap-[3px] rounded-2xl border border-white/20 bg-slate-950/60 p-2 sm:gap-1 sm:p-3 select-none"
          style={{
            gridTemplateColumns: `repeat(${SIZE}, minmax(0, 1fr))`,
            touchAction: "none",
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onContextMenu={(event) => event.preventDefault()}
        >
          {puzzle.grid.map((row, rowIndex) =>
            row.map((letter, colIndex) => {
              const key = `${rowIndex}-${colIndex}`;
              const selected = selectedPositions.has(key);
              const found = foundPositions.has(key);

              return (
                <div
                  key={key}
                  data-cell
                  data-row={rowIndex}
                  data-col={colIndex}
                  className={`
                    aspect-square flex items-center justify-center
                    rounded-[5px] sm:rounded-lg
                    font-black text-[10px] min-[380px]:text-xs
                    sm:text-base transition-all duration-100
                    ${
                      found
                        ? "bg-emerald-400 text-slate-950 shadow-sm"
                        : selected
                        ? "bg-yellow-400 text-slate-950 scale-105 shadow-md"
                        : "bg-white text-slate-800 hover:bg-yellow-100"
                    }
                  `}
                >
                  {letter}
                </div>
              );
            })
          )}
        </div>

        <p className="mt-3 text-[10px] font-bold text-slate-300">
          ↗ Arraste o dedo ou o mouse sobre as letras!
        </p>
      </div>

      {/* MENSAGEM */}
      <div className="mt-4 flex min-h-12 items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.p
            key={message}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="rounded-full border border-yellow-200 bg-yellow-50 px-4 py-2 text-sm font-black text-slate-700"
          >
            {message}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* LISTA DE PALAVRAS */}
      <div className="mt-4 rounded-[2rem] border-2 border-slate-200 bg-white p-4 shadow-sm">

        <div className="mb-4 flex items-center justify-center gap-2">
          <Sparkles className="h-4 w-4 text-yellow-500" />
          <h3 className="font-black text-slate-800">
            Lista de comidinhas
          </h3>
          <Sparkles className="h-4 w-4 text-yellow-500" />
        </div>

        <div className="grid grid-cols-2 gap-2">
          {WORDS.map((word, index) => {
            const found = foundWords.includes(word);

            return (
              <motion.div
                key={word}
                layout
                className={`flex items-center justify-center gap-1 rounded-xl border p-2 text-xs font-black transition-colors sm:text-sm ${
                  found
                    ? "border-emerald-200 bg-emerald-50 text-emerald-600 line-through"
                    : "border-slate-100 bg-slate-50 text-slate-600"
                }`}
              >
                {found ? (
                  <Check className="h-3 w-3 shrink-0" />
                ) : (
                  <span className="text-yellow-500">
                    {String(index + 1).padStart(2, "0")}.
                  </span>
                )}
                {word}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* PALAVRA RECÉM ENCONTRADA */}
      <AnimatePresence>
        {lastFound && !completed && (
          <motion.div
            key={lastFound}
            initial={{ opacity: 0, scale: 0.7, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7 }}
            className="mt-4 font-black text-emerald-600"
          >
            ✨ {lastFound} encontrada! Mandou bem! 🖤
          </motion.div>
        )}
      </AnimatePresence>

      {/* VITÓRIA */}
      {completed && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="relative mt-5 overflow-hidden rounded-[2rem] border-2 border-yellow-400 bg-gradient-to-br from-slate-950 via-slate-800 to-slate-700 p-6 shadow-xl"
        >
          <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-yellow-400/10 blur-2xl" />

          <motion.img
            src="/images/badtz.png"
            alt="Badtz-Maru comemorando"
            className="relative z-10 mx-auto mb-3 h-28 w-28 object-contain"
            animate={{ y: [0, -8, 0], rotate: [-5, 5, -5] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />

          <div className="relative z-10 mb-2 flex justify-center">
            <Trophy className="h-8 w-8 text-yellow-300" />
          </div>

          <h3 className="relative z-10 text-2xl font-black text-yellow-300">
            Desafio concluído!
          </h3>

          <p className="relative z-10 mt-2 text-sm leading-relaxed text-white">
            Até o Badtz-Maru ficou impressionado!
            Você encontrou todas as comidinhas.
            Agora temos mais um segredo para guardar juntos! 🖤
          </p>

          <div className="relative z-10 mt-4 text-2xl">
            🍕 🖤 🍫
          </div>

          <div className="relative z-10 mt-3 inline-flex items-center gap-2 rounded-full bg-yellow-400 px-4 py-2 text-xs font-black text-slate-900">
            <Heart className="h-4 w-4 fill-current" />
            DESAFIO COMPLETO
          </div>
        </motion.div>
      )}

      {/* REINICIAR */}
      <button
        onClick={resetGame}
        className="mt-5 inline-flex items-center gap-2 rounded-full border-2 border-slate-800 bg-slate-900 px-5 py-3 text-sm font-black text-white shadow-md transition-all hover:-translate-y-1 hover:bg-slate-700 active:translate-y-0"
      >
        <RotateCcw className="h-4 w-4 text-yellow-300" />
        Novo caça-palavras
      </button>
    </div>
  );
}
