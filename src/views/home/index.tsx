// Next, React
import { FC, useEffect, useState } from "react";
import pkg from "../../../package.json";

// ❌ DO NOT EDIT ANYTHING ABOVE THIS LINE

export const HomeView: FC = () => {
  return (
    <div className="flex min-h-screen flex-col bg-black text-white">
      {/* HEADER – fake Scrolly feed tabs */}
      <header className="flex items-center justify-center border-b border-white/10 py-3">
        <div className="flex items-center gap-2 rounded-full bg-white/5 px-2 py-1 text-[11px]">
          <button className="rounded-full bg-slate-900 px-3 py-1 font-semibold text-white">
            Feed
          </button>
          <button className="rounded-full px-3 py-1 text-slate-400">
            Casino
          </button>
          <button className="rounded-full px-3 py-1 text-slate-400">
            Kids
          </button>
        </div>
      </header>

      {/* MAIN – central game area (phone frame) */}
      <main className="flex flex-1 items-center justify-center px-4 py-3">
        <div className="relative aspect-[9/16] w-full max-w-sm overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 shadow-[0_0_40px_rgba(56,189,248,0.35)]">
          {/* Fake “feed card” top bar inside the phone */}
          <div className="flex items-center justify-between px-3 py-2 text-[10px] text-slate-400">
            <span className="rounded-full bg-white/5 px-2 py-1 text-[9px] uppercase tracking-wide">
              Scrolly Game
            </span>
            <span className="text-[9px] opacity-70">#NoCodeJam</span>
          </div>

          {/* The game lives INSIDE this phone frame */}
          <div className="flex h-[calc(100%-26px)] flex-col items-center justify-start px-3 pb-3 pt-1">
            <GameSandbox />
          </div>
        </div>
      </main>

      {/* FOOTER – tiny version text */}
      <footer className="flex h-5 items-center justify-center border-t border-white/10 px-2 text-[9px] text-slate-500">
        <span>Scrolly · v{pkg.version}</span>
      </footer>
    </div>
  );
};

// ✅ THIS IS THE ONLY PART YOU EDIT FOR THE JAM
// Replace this entire GameSandbox component with the one AI generates.
// Keep the name `GameSandbox` and the `FC` type.

const GameSandbox: FC = () => {
  const [gameOver, setGameOver] = useState(true);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [level, setLevel] = useState(1);
  const [playerX, setPlayerX] = useState(50);
  const [goodFruits, setGoodFruits] = useState<
    Array<{ id: number; x: number; y: number; color: string }>
  >([]);
  const [badFruits, setBadFruits] = useState<
    Array<{ id: number; x: number; y: number; color: string }>
  >([]);
  const [playerColor, setPlayerColor] = useState("bg-green-500");
  const [keysPressed, setKeysPressed] = useState<{
    left: boolean;
    right: boolean;
  }>({ left: false, right: false });
  const [FruitIdCounter, setFruitIdCounter] = useState(0);

  const goodFruitsList = ["bg-red-500", "bg-blue-500", "bg-yellow-400"];
  const badFruitsList = [
    "bg-black",
    "bg-purple-600",
    "bg-green-900",
    "bg-yellow-900",
    "bg-white",
  ];

  useEffect(() => {
    if (gameOver) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") setKeysPressed((k) => ({ ...k, left: true }));
      if (e.key === "ArrowRight")
        setKeysPressed((k) => ({ ...k, right: true }));
      if (e.key === " " && gameOver) playAgain();
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") setKeysPressed((k) => ({ ...k, left: false }));
      if (e.key === "ArrowRight")
        setKeysPressed((k) => ({ ...k, right: false }));
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [gameOver]);

  useEffect(() => {
    if (gameOver) return;

    const gameLoop = setInterval(() => {
      // Move player
      setPlayerX((x) => {
        let newX = x;
        if (keysPressed.left && x > 0) newX = Math.max(0, x - 3);
        if (keysPressed.right && x < 94) newX = Math.min(94, x + 3);
        return newX;
      });

      // Spawn good fruits
      if (Math.random() < 0.02) {
        setFruitIdCounter((id) => id + 1);
        setGoodFruits((fruits) => [
          ...fruits,
          {
            id: FruitIdCounter,
            x: Math.random() * 92,
            y: 0,
            color:
              goodFruitsList[Math.floor(Math.random() * goodFruitsList.length)],
          },
        ]);
      }

      // Spawn bad fruits with increasing frequency
      const badSpawnChance = score < 30 ? 0.05 : score < 50 ? 0.1 : 0.2;
      if (Math.random() < badSpawnChance) {
        setFruitIdCounter((id) => id + 1);
        setBadFruits((fruits) => [
          ...fruits,
          {
            id: FruitIdCounter + 1,
            x: Math.random() * 92,
            y: 0,
            color:
              badFruitsList[Math.floor(Math.random() * badFruitsList.length)],
          },
        ]);
      }

      // Update ball speeds based on score
      const speed = score < 20 ? 2 : score < 40 ? 3 : 4;

      // Move and filter good fruits
      setGoodFruits((fruits) => {
        return fruits
          .map((ball) => ({ ...ball, y: ball.y + speed }))
          .filter((ball) => ball.y <= 100);
      });

      // Move and filter bad fruits
      setBadFruits((fruits) => {
        return fruits
          .map((ball) => ({ ...ball, y: ball.y + speed }))
          .filter((ball) => ball.y <= 100);
      });

      // Update level
      setLevel(
        score < 20 ? 1 : score < 30 ? 2 : score < 40 ? 3 : score < 50 ? 4 : 5
      );
    }, 50);

    return () => clearInterval(gameLoop);
  }, [gameOver, keysPressed, score, FruitIdCounter]);

  // Separate collision detection effect
  useEffect(() => {
    if (gameOver) return;

    const collisionCheck = setInterval(() => {
      // Check good ball collisions
      setGoodFruits((fruits) => {
        const remainingFruits: typeof fruits = [];
        fruits.forEach((ball) => {
          // Player is at bottom, check if ball hits the TOP of the square (around y: 83-90%)
          if (ball.y >= 80 && ball.y <= 88 && Math.abs(ball.x - playerX) < 6) {
            // Collision detected
            setScore((s) => s + 1);
            setPlayerColor(ball.color);
            // Don't add this ball back (it's caught)
          } else {
            remainingFruits.push(ball);
          }
        });
        return remainingFruits;
      });

      // Check bad ball collisions
      setBadFruits((fruits) => {
        const remainingFruits: typeof fruits = [];
        let hitDetected = false;

        fruits.forEach((ball) => {
          if (
            !hitDetected &&
            ball.y >= 80 &&
            ball.y <= 88 &&
            Math.abs(ball.x - playerX) < 6
          ) {
            // Collision with bad ball
            setLives((l) => {
              const newLives = l - 1;
              if (newLives <= 0) setGameOver(true);
              return newLives;
            });
            setPlayerColor(ball.color);
            hitDetected = true;
            // Don't add this ball back (it hit player)
          } else {
            remainingFruits.push(ball);
          }
        });
        return remainingFruits;
      });
    }, 50);

    return () => clearInterval(collisionCheck);
  }, [gameOver, playerX]);

  const playAgain = () => {
    setGameOver(false);
    setScore(0);
    setLives(3);
    setLevel(1);
    setPlayerX(50);
    setPlayerColor("bg-green-500");
    setGoodFruits([]);
    setBadFruits([]);
    setKeysPressed({ left: false, right: false });
    setFruitIdCounter(0);
  };

  const handleTouch = (direction: "left" | "right") => {
    if (gameOver) return;
    if (direction === "left" && playerX > 0)
      setPlayerX((x) => Math.max(0, x - 5));
    if (direction === "right" && playerX < 94)
      setPlayerX((x) => Math.min(94, x + 5));
  };

  return (
    <div className="w-full h-full flex items-center justify-center bg-white p-0">
      <div className="relative w-full h-full bg-white overflow-hidden">
        {!gameOver && (
          <>
            <div className="absolute top-1 left-1 text-[10px] font-bold text-gray-800 z-20">
              Score: {score}
            </div>
            <div className="absolute top-1 right-1 text-[10px] font-bold text-gray-800 z-20">
              Lives: {lives}
            </div>
            <div className="absolute top-5 left-0 right-0 text-center text-[10px] font-bold text-gray-800 z-20">
              Level: {level}
            </div>
          </>
        )}

        {!gameOver && (
          <div className="absolute inset-0 top-10">
            {goodFruits.map((ball) => (
              <div
                key={`good-${ball.id}`}
                className={`absolute w-4 h-4 ${ball.color} rounded-full shadow-sm transition-all`}
                style={{ left: `${ball.x}%`, top: `${ball.y}%` }}
              />
            ))}

            {badFruits.map((ball) => (
              <div
                key={`bad-${ball.id}`}
                className={`absolute w-4 h-4 ${ball.color} rounded-full shadow-sm border border-gray-600 transition-all`}
                style={{ left: `${ball.x}%`, top: `${ball.y}%` }}
              />
            ))}

            <div
              className={`absolute bottom-12 w-5 h-5 ${playerColor} rounded shadow-md transition-all duration-100 border border-gray-700`}
              style={{ left: `${playerX}%` }}
            />
          </div>
        )}

        {gameOver && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-white">
            <div className="text-center space-y-3 px-8">
              <h2 className="text-2xl font-bold text-gray-800">GAME OVER!</h2>
              <p className="text-base font-semibold text-gray-700">
                Final Score: {score}
              </p>
              <button
                onClick={playAgain}
                className="mt-3 px-6 py-2 bg-green-500 text-white text-sm font-bold rounded-full shadow-md hover:bg-green-600 transition-colors"
              >
                PLAY AGAIN
              </button>
              <p className="text-[10px] text-gray-600 mt-2">
                Press SPACE to play
              </p>
            </div>
          </div>
        )}

        {!gameOver && (
          <>
            <div className="absolute bottom-8 left-0 right-0 text-center text-[9px] text-gray-600 px-2">
              <p>Collect PRIMARY colors! Avoid all others!</p>
            </div>
            <div className="absolute bottom-1 left-1 right-1 flex justify-between gap-1 z-20">
              <button
                onTouchStart={() => handleTouch("left")}
                onClick={() => handleTouch("left")}
                className="flex-1 bg-green-500 text-white text-sm font-bold py-1.5 rounded shadow-md active:bg-green-600"
              >
                ←
              </button>
              <button
                onTouchStart={() => handleTouch("right")}
                onClick={() => handleTouch("right")}
                className="flex-1 bg-green-500 text-white text-sm font-bold py-1.5 rounded shadow-md active:bg-green-600"
              >
                →
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
