import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RotateCcw, Play, Move, Pause, Terminal } from 'lucide-react';
import { Point, Direction } from '../types';

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Direction = 'UP';
const INITIAL_SPEED = 150;

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  const [speed, setSpeed] = useState(INITIAL_SPEED);

  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = currentSnake.some(
        (segment) => segment.x === newFood.x && segment.y === newFood.y
      );
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood(generateFood(INITIAL_SNAKE));
    setIsGameOver(false);
    setScore(0);
    setIsPaused(false);
    setSpeed(INITIAL_SPEED);
  };

  const moveSnake = useCallback(() => {
    if (isPaused || isGameOver) return;

    setSnake((prevSnake) => {
      const head = prevSnake[0];
      const newHead = { ...head };

      switch (direction) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      // Check collisions
      if (
        newHead.x < 0 || newHead.x >= GRID_SIZE ||
        newHead.y < 0 || newHead.y >= GRID_SIZE ||
        prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)
      ) {
        setIsGameOver(true);
        if (score > highScore) setHighScore(score);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check food
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore((s) => s + 10);
        setFood(generateFood(newSnake));
        setSpeed((prev) => Math.max(prev - 2, 60));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, generateFood, isGameOver, isPaused, score, highScore]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction !== 'DOWN') setDirection('UP'); break;
        case 'ArrowDown': if (direction !== 'UP') setDirection('DOWN'); break;
        case 'ArrowLeft': if (direction !== 'RIGHT') setDirection('LEFT'); break;
        case 'ArrowRight': if (direction !== 'LEFT') setDirection('RIGHT'); break;
        case ' ': setIsPaused((p) => !p); break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    if (!isPaused && !isGameOver) {
      gameLoopRef.current = setInterval(moveSnake, speed);
    } else {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    }
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [moveSnake, isPaused, isGameOver, speed]);

  return (
    <div className="flex flex-col items-center gap-6 p-8 bg-black border-4 border-magenta-500 shadow-[8px_8px_0px_#00ffff] relative overflow-hidden">
      <div className="absolute inset-0 static-noise pointer-events-none" />
      
      <div className="flex justify-between w-full px-4 relative z-10">
        <div className="flex flex-col">
          <span className="text-cyan-400 text-[10px] uppercase font-pixel tracking-tighter">DATA_VAL</span>
          <span className="text-2xl font-bold text-magenta-500 font-pixel drop-shadow-[2px_2px_0px_#00ffff]">{score.toString().padStart(4, '0')}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-cyan-400 text-[10px] uppercase font-pixel tracking-tighter flex items-center gap-1">
            <Trophy size={10} /> MAX_REC
          </span>
          <span className="text-2xl font-bold text-magenta-500 font-pixel drop-shadow-[2px_2px_0px_#00ffff]">{highScore.toString().padStart(4, '0')}</span>
        </div>
      </div>

      <div 
        className="relative bg-black border-4 border-cyan-500 overflow-hidden shadow-[4px_4px_0px_#ff00ff]"
        style={{ 
          width: GRID_SIZE * 20, 
          height: GRID_SIZE * 20,
          display: 'grid',
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`
        }}
      >
        {/* Grid Background */}
        <div className="absolute inset-0 opacity-20 pointer-events-none" 
             style={{ 
               backgroundImage: 'linear-gradient(to right, #ff00ff 1px, transparent 1px), linear-gradient(to bottom, #ff00ff 1px, transparent 1px)',
               backgroundSize: '20px 20px'
             }} 
        />

        {/* Snake */}
        {snake.map((segment, i) => (
          <div
            key={`${i}-${segment.x}-${segment.y}`}
            className={`border border-black ${i === 0 ? 'bg-cyan-400 animate-pulse' : 'bg-magenta-500'}`}
            style={{ 
              gridColumnStart: segment.x + 1, 
              gridRowStart: segment.y + 1,
            }}
          />
        ))}

        {/* Food */}
        <div
          className="bg-white animate-[noise_0.2s_infinite] shadow-[0_0_10px_#fff]"
          style={{ 
            gridColumnStart: food.x + 1, 
            gridRowStart: food.y + 1,
          }}
        />

        {/* Overlays */}
        <AnimatePresence>
          {(isGameOver || isPaused) && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black/90"
            >
              {isGameOver ? (
                <div className="text-center p-4 border-2 border-red-500">
                  <h2 className="text-2xl font-pixel text-red-500 mb-6 glitch-text" data-text="CRITICAL_FAILURE">CRITICAL_FAILURE</h2>
                  <button 
                    onClick={resetGame}
                    className="flex items-center gap-2 px-6 py-3 bg-cyan-500 text-black font-pixel text-[10px] border-b-4 border-r-4 border-cyan-700 active:border-0 active:translate-x-1 active:translate-y-1 transition-all"
                  >
                    <RotateCcw size={16} /> REBOOT_SYS
                  </button>
                </div>
              ) : (
                <div className="text-center p-4 border-2 border-cyan-500">
                  <h2 className="text-2xl font-pixel text-cyan-400 mb-6 glitch-text" data-text="HALT_STATE">HALT_STATE</h2>
                  <button 
                    onClick={() => setIsPaused(false)}
                    className="flex items-center gap-2 px-8 py-3 bg-magenta-500 text-white font-pixel text-[10px] border-b-4 border-r-4 border-magenta-700 active:border-0 active:translate-x-1 active:translate-y-1 transition-all"
                  >
                    <Play size={16} /> RESUME_PROC
                  </button>
                  <p className="mt-6 text-cyan-500 text-[8px] font-pixel animate-pulse">INPUT_REQUIRED: [SPACE]</p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex gap-8 text-cyan-500 text-[8px] font-pixel uppercase tracking-tighter relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 flex items-center justify-center bg-black border-2 border-magenta-500 shadow-[2px_2px_0px_#00ffff]">
            <Move size={14} className="text-magenta-500" />
          </div>
          <span>NAV_CMD</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 flex items-center justify-center bg-black border-2 border-cyan-500 shadow-[2px_2px_0px_#ff00ff]">
            <Pause size={14} className="text-cyan-400" />
          </div>
          <span>SIG_HALT</span>
        </div>
      </div>
    </div>
  );
}
