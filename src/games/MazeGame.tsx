
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  Sparkles,
  Footprints,
  Trophy,
  Heart,
  Flower2,
  Map,
} from "lucide-react";

interface MazeGameProps {
  onComplete: () => void;
}

const SIZE = 19;
const START = { row: 1, col: 1 };
const GOAL = { row: SIZE - 2, col: SIZE - 2 };

type Position = {
  row: number;
  col: number;
};

type MazeMap = number[][];

const DIRECTIONS = [
  { row: -2, col: 0 },
  { row: 2, col: 0 },
  { row: 0, col: -2 },
  { row: 0, col: 2 },
];

function shuffle<T>(array: T[]): T[] {
  const result = [...array];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

// Gera um labirinto aleatório usando DFS.
function generateMaze(): MazeMap {
  const map: MazeMap = Array.from(
    { length: SIZE },
    () => Array(SIZE).fill(1)
  );

  const visited = new Set<string>();
  const stack: Position[] = [START];

  map[START.row][START.col] = 0;
  visited.add(`${START.row},${START.col}`);

  while (stack.length > 0) {
    const current = stack[stack.length - 1];

    const neighbors = shuffle(DIRECTIONS).filter((direction) => {
      const row = current.row + direction.row;
      const col = current.col + direction.col;

      return (
        row > 0 &&
        row < SIZE - 1 &&
        col > 0 &&
        col < SIZE - 1 &&
        !visited.has(`${row},${col}`)
      );
    });

    if (neighbors.length === 0) {
      stack.pop();
      continue;
    }

    const direction = neighbors[0];

    const nextRow = current.row + direction.row;
    const nextCol = current.col + direction.col;

    const wallRow = current.row + direction.row / 2;
    const wallCol = current.col + direction.col / 2;

    map[wallRow][wallCol] = 0;
    map[nextRow][nextCol] = 0;

    visited.add(`${nextRow},${nextCol}`);

    stack.push({
      row: nextRow,
      col: nextCol,
    });
  }

  map[GOAL.row][GOAL.col] = 0;

  return map;
}

export function MazeGame({ onComplete }: MazeGameProps) {
  const [maze, setMaze] = useState<MazeMap>(() => generateMaze());
  const [player, setPlayer] = useState<Position>(START);
  const [moves, setMoves] = useState(0);
  const [finished, setFinished] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const movePlayer = useCallback(
    (rowChange: number, colChange: number) => {
      if (finished) return;

      const nextRow = player.row + rowChange;
      const nextCol = player.col + colChange;

      if (
        nextRow < 0 ||
        nextRow >= SIZE ||
        nextCol < 0 ||
        nextCol >= SIZE ||
        maze[nextRow][nextCol] === 1
      ) {
        return;
      }

      const nextPosition = {
        row: nextRow,
        col: nextCol,
      };

      setPlayer(nextPosition);
      setMoves((current) => current + 1);

      if (nextRow === GOAL.row && nextCol === GOAL.col) {
        setFinished(true);
        window.setTimeout(() => onComplete(), 1600);
      }
    },
    [finished, player, maze, onComplete]
  );

  // Controles pelo teclado.
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const key = event.key.toLowerCase();

      const directions: Record<string, [number, number]> = {
        arrowup: [-1, 0],
        w: [-1, 0],
        arrowdown: [1, 0],
        s: [1, 0],
        arrowleft: [0, -1],
        a: [0, -1],
        arrowright: [0, 1],
        d: [0, 1],
      };

      const direction = directions[key];

      if (direction) {
        event.preventDefault();
        movePlayer(direction[0], direction[1]);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [movePlayer]);

  function resetGame() {
    setMaze(generateMaze());
    setPlayer(START);
    setMoves(0);
    setFinished(false);
    setShowHint(false);
  }

  function isPlayer(row: number, col: number) {
    return player.row === row && player.col === col;
  }

  const progress = Math.round(
    ((Math.abs(player.row - START.row) +
      Math.abs(player.col - START.col)) /
      (SIZE * 2 - 4)) *
      100
  );

  const displayedProgress = finished ? 100 : Math.min(progress, 99);

  return (
    <div className="mx-auto w-full max-w-xl space-y-5 text-pink-900">

      {/* CABEÇALHO HELLO KITTY */}
      <div className="relative overflow-hidden rounded-[2rem] border-2 border-pink-200 bg-gradient-to-br from-pink-100 via-white to-rose-100 p-5 shadow-lg">

        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-pink-300/30 blur-2xl" />
        <div className="absolute -bottom-10 -left-10 h-36 w-36 rounded-full bg-rose-200/40 blur-2xl" />

        <div className="relative z-10 flex items-center justify-center gap-3">

          <motion.img
            src="/images/hello-kitty.png"
            alt="Hello Kitty"
            draggable={false}
            className="h-28 w-28 object-contain drop-shadow-lg sm:h-36 sm:w-36"
            animate={{
              y: [0, -8, 0],
              rotate: [-4, 4, -4],
            }}
            transition={{
              duration: 2.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <div className="text-left">
            <span className="inline-flex items-center gap-1 rounded-full border border-pink-200 bg-white/80 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-pink-500">
              <Sparkles className="h-3 w-3" />
              Fase 06
            </span>

            <h2 className="mt-2 text-2xl font-black leading-tight text-pink-700 sm:text-3xl">
              Hello Kitty's
              <span className="block text-rose-500">
                Magical Maze
              </span>
            </h2>

            <p className="mt-2 text-xs font-semibold text-pink-400 sm:text-sm">
              Um caminho cheio de carinho!
            </p>
          </div>
        </div>

        <div className="relative z-10 mt-4 flex justify-center gap-2">
          <span className="rounded-full border border-pink-100 bg-white/80 px-3 py-1 text-xs font-bold text-pink-600">
            🎀 Lacinhos
          </span>
          <span className="rounded-full border border-pink-100 bg-white/80 px-3 py-1 text-xs font-bold text-pink-600">
            🌸 Flores
          </span>
          <span className="rounded-full border border-pink-100 bg-white/80 px-3 py-1 text-xs font-bold text-pink-600">
            💗 Amor
          </span>
        </div>
      </div>

      {/* ESTATÍSTICAS */}
      <div className="grid grid-cols-2 gap-3">

        <div className="rounded-2xl border-2 border-pink-100 bg-white p-3 text-center shadow-sm">
          <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-pink-100 text-pink-500">
            <Footprints size={20} />
          </div>

          <p className="text-xs font-bold text-pink-400">
            Movimentos
          </p>

          <p className="text-2xl font-black text-pink-600">
            {moves}
          </p>
        </div>

        <div className="rounded-2xl border-2 border-rose-100 bg-white p-3 text-center shadow-sm">
          <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-rose-100 text-rose-500">
            <Map size={20} />
          </div>

          <p className="text-xs font-bold text-rose-400">
            Tamanho
          </p>

          <p className="text-2xl font-black text-rose-600">
            19 × 19
          </p>
        </div>
      </div>

      {/* PROGRESSO */}
      <div className="rounded-2xl border border-pink-100 bg-white p-4 shadow-sm">

        <div className="mb-2 flex justify-between text-xs font-black text-pink-500">
          <span className="flex items-center gap-1">
            <Heart className="h-3.5 w-3.5 fill-current" />
            Jornada pelo jardim
          </span>

          <span>{displayedProgress}%</span>
        </div>

        <div className="h-3 overflow-hidden rounded-full bg-pink-100">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-pink-400 via-rose-400 to-red-400"
            animate={{ width: `${displayedProgress}%` }}
            transition={{ duration: 0.25 }}
          />
        </div>

        <p className="mt-2 text-[10px] font-medium text-pink-300">
          Indicador aproximado de deslocamento, não da rota correta.
        </p>
      </div>

      {/* LABIRINTO */}
      <div className="overflow-hidden rounded-[2rem] border-2 border-pink-200 bg-gradient-to-br from-pink-100 to-rose-100 p-2 shadow-lg sm:p-4">

        <div className="mb-3 flex items-center justify-between px-2">
          <span className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-pink-600">
            <Flower2 className="h-4 w-4" />
            Jardim encantado
          </span>

          <span className="rounded-full border border-pink-200 bg-white px-2 py-1 text-[9px] font-black text-pink-500">
            19 × 19
          </span>
        </div>

        <div
          className="grid w-full gap-[2px] rounded-2xl border-2 border-white bg-white/80 p-2 shadow-inner"
          style={{
            gridTemplateColumns: `repeat(${SIZE}, minmax(0, 1fr))`,
          }}
        >
          {maze.map((line, row) =>
            line.map((cell, col) => {
              const playerHere = isPlayer(row, col);
              const isStart = row === START.row && col === START.col;
              const isGoal = row === GOAL.row && col === GOAL.col;

              return (
                <div
                  key={`${row}-${col}`}
                  className={`
                    relative flex aspect-square min-w-0 items-center justify-center
                    rounded-[2px] sm:rounded-[3px]
                    ${
                      cell === 1
                        ? "bg-gradient-to-br from-pink-400 to-rose-400"
                        : "bg-[#fffafd]"
                    }
                    ${playerHere ? "z-10 bg-pink-200 ring-1 ring-rose-500" : ""}
                    ${isGoal ? "bg-yellow-100" : ""}
                  `}
                >
                  {playerHere && (
                    <motion.span
                      key={`${row}-${col}`}
                      initial={{ scale: 0.5, rotate: -20 }}
                      animate={{ scale: 1, rotate: 0 }}
                      className="flex items-center justify-center text-[9px] leading-none sm:text-sm"
                    >
                      🎀
                    </motion.span>
                  )}

                  {!playerHere && isGoal && (
                    <motion.span
                      animate={{
                        scale: [1, 1.3, 1],
                        rotate: [0, 10, -10, 0],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                      }}
                      className="text-[9px] leading-none sm:text-sm"
                    >
                      💗
                    </motion.span>
                  )}

                  {!playerHere && isStart && (
                    <span className="text-[7px] leading-none sm:text-xs">
                      🏁
                    </span>
                  )}
                </div>
              );
            })
          )}
        </div>

        <div className="mt-3 flex items-center justify-between px-1 text-[10px] font-black text-pink-500 sm:text-xs">
          <span>🏁 Partida</span>
          <span>💗 Destino especial</span>
        </div>
      </div>

      {/* CONTROLES */}
      <div className="rounded-[2rem] border-2 border-pink-100 bg-white p-4 shadow-sm">

        <div className="mb-4 text-center">
          <h3 className="font-black text-pink-700">
            Ajude a Hello Kitty!
          </h3>

          <p className="mt-1 text-xs text-pink-400">
            Escolha para onde ela deve caminhar.
          </p>
        </div>

        <div className="mx-auto grid max-w-52 grid-cols-3 gap-2">

          <div />

          <button
            type="button"
            onClick={() => movePlayer(-1, 0)}
            disabled={finished}
            aria-label="Mover para cima"
            className="rounded-2xl border-2 border-pink-100 bg-pink-100 p-3 text-pink-600 shadow-sm transition hover:border-pink-300 hover:bg-pink-200 active:scale-90 disabled:opacity-40"
          >
            <ArrowUp className="mx-auto" />
          </button>

          <div />

          <button
            type="button"
            onClick={() => movePlayer(0, -1)}
            disabled={finished}
            aria-label="Mover para esquerda"
            className="rounded-2xl border-2 border-pink-100 bg-pink-100 p-3 text-pink-600 shadow-sm transition hover:border-pink-300 hover:bg-pink-200 active:scale-90 disabled:opacity-40"
          >
            <ArrowLeft className="mx-auto" />
          </button>

          <button
            type="button"
            onClick={() => movePlayer(1, 0)}
            disabled={finished}
            aria-label="Mover para baixo"
            className="rounded-2xl border-2 border-pink-100 bg-pink-100 p-3 text-pink-600 shadow-sm transition hover:border-pink-300 hover:bg-pink-200 active:scale-90 disabled:opacity-40"
          >
            <ArrowDown className="mx-auto" />
          </button>

          <button
            type="button"
            onClick={() => movePlayer(0, 1)}
            disabled={finished}
            aria-label="Mover para direita"
            className="rounded-2xl border-2 border-pink-100 bg-pink-100 p-3 text-pink-600 shadow-sm transition hover:border-pink-300 hover:bg-pink-200 active:scale-90 disabled:opacity-40"
          >
            <ArrowRight className="mx-auto" />
          </button>
        </div>

        <p className="mt-4 text-center text-xs font-medium text-pink-400">
          No computador, use as setas ou WASD. 🎮
        </p>
      </div>

      {/* DICA */}
      <div className="space-y-3">

        <button
          type="button"
          onClick={() => setShowHint((value) => !value)}
          className="flex w-full items-center justify-center gap-2 rounded-2xl border border-purple-100 bg-purple-50 p-3 text-sm font-black text-purple-500 transition hover:bg-purple-100"
        >
          <Sparkles className="h-4 w-4" />
          {showHint ? "Esconder dica" : "Preciso de uma dica"}
        </button>

        <AnimatePresence>
          {showHint && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: -5 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="rounded-2xl border border-purple-100 bg-purple-50 p-4 text-center text-sm leading-relaxed text-purple-600">
                Não tenha pressa! Explore os corredores e volte
                quando encontrar um caminho sem saída.
                O coração está esperando por você no canto
                inferior direito! 💗
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* VITÓRIA */}
      <AnimatePresence>
        {finished && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="relative overflow-hidden rounded-[2rem] border-2 border-pink-200 bg-gradient-to-br from-pink-100 via-white to-rose-100 p-6 text-center shadow-lg"
          >
            <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-pink-300/30 blur-2xl" />

            <motion.img
              src="/images/hello-kitty.png"
              alt="Hello Kitty comemorando"
              className="relative z-10 mx-auto mb-3 h-36 w-36 object-contain drop-shadow-lg"
              animate={{
                y: [0, -9, 0],
                rotate: [-5, 5, -5],
              }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
              }}
            />

            <Trophy className="relative z-10 mx-auto mb-2 h-9 w-9 text-yellow-500" />

            <h3 className="relative z-10 text-2xl font-black text-pink-700">
              Você encontrou o caminho!
            </h3>

            <p className="relative z-10 mt-2 text-sm leading-relaxed text-pink-500">
              A Hello Kitty chegou ao coração!
              Você conseguiu atravessar o jardim encantado
              e encontrou seu destino especial.
            </p>

            <p className="relative z-10 mt-3 rounded-2xl bg-white/70 p-3 text-xs font-black text-rose-500">
              Jornada concluída em {moves} movimentos!
            </p>

            <div className="relative z-10 mt-4 flex justify-center gap-2 text-2xl">
              🎀 💗 🌸 ✨
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* REINICIAR */}
      <button
        type="button"
        onClick={resetGame}
        disabled={finished}
        className="flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl border-2 border-pink-200 bg-white p-3 font-black text-pink-500 transition hover:bg-pink-50 disabled:opacity-40"
      >
        <RotateCcw size={17} />
        Gerar outro labirinto
      </button>

      <div className="flex items-center justify-center gap-2 pb-1 text-xs font-bold text-pink-300">
        <Heart className="h-3 w-3 fill-current" />
        Cada caminho leva a uma lembrança especial
        <Heart className="h-3 w-3 fill-current" />
      </div>
    </div>
  );
}
