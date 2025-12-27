// Next, React
import { FC, useEffect, useState, useRef } from "react";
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

export const GOOD_ITEMS = [
  { id: "green_apple", name: "Green Apple", image: "green-apple.png" },
  { id: "pear", name: "Pear", image: "pear.png" },
  { id: "red_apple", name: "Red Apple", image: "red-apple.png" },
  { id: "strawberry", name: "Strawberry", image: "strawberry.png" },
  { id: "banana", name: "Banana", image: "banana.png" },
  { id: "mango", name: "Mango", image: "mango.png" },
  { id: "orange", name: "Orange", image: "orange.png" },
  { id: "papaya", name: "Papaya", image: "papaya.png" },
  { id: "grapes", name: "Grapes", image: "grapes.png" },
  { id: "plum", name: "Plum", image: "plum.png" },
  { id: "blueberry", name: "Blueberry", image: "blueberry.png" },
  { id: "golden_apple", name: "Golden Apple", image: "golden-apple.png" },
];

export const BAD_ITEMS = [
  { id: "bomb", name: "Bomb", image: "bomb.png" },
  { id: "knife", name: "Knife", image: "knife.png" },
  { id: "spike_ball", name: "Spike Ball", image: "spikes.png" },
  { id: "poison_bottle", name: "Poison Bottle", image: "poison.png" },
  { id: "fireball", name: "Fireball", image: "fireball.png" },
];

const GameSandbox: FC = () => {
  const [gameOver, setGameOver] = useState(true);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [level, setLevel] = useState(1);
  const [playerX, setPlayerX] = useState(50);
  const [goodFruits, setGoodFruits] = useState<
    Array<{ id: number; x: number; y: number; itemId: string; image: string }>
  >([]);
  const [badFruits, setBadFruits] = useState<
    Array<{ id: number; x: number; y: number; itemId: string; image: string }>
  >([]);
  const [caughtItem, setCaughtItem] = useState<{ image: string } | null>(null);
  const [showCaughtItem, setShowCaughtItem] = useState(false);
  const [keysPressed, setKeysPressed] = useState<{
    left: boolean;
    right: boolean;
  }>({ left: false, right: false });
  const [FruitIdCounter, setFruitIdCounter] = useState(0);

  // Audio objects for sound effects
  const audioRefs = useRef<{
    start: HTMLAudioElement;
    collect: HTMLAudioElement;
    badcollect: HTMLAudioElement;
    lose: HTMLAudioElement;
    bgMusic: HTMLAudioElement;
  }>({
    start: new Audio("/sounds/start.mp3"),
    collect: new Audio("/sounds/collect.mp3"),
    badcollect: new Audio("/sounds/badcollect.mp3"),
    lose: new Audio("/sounds/lose.mp3"),
    bgMusic: new Audio("/sounds/bg-music.mp3"),
  });

  // Configure background music to loop
  useEffect(() => {
    const bgMusic = audioRefs.current.bgMusic;
    bgMusic.loop = true;
    bgMusic.volume = 0.5; // Set background music volume to 50%

    // Cleanup: stop all audio when component unmounts
    return () => {
      bgMusic.pause();
      bgMusic.currentTime = 0;
    };
  }, []);

  // Stop background music when game over
  useEffect(() => {
    if (gameOver) {
      audioRefs.current.bgMusic.pause();
    }
  }, [gameOver]);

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
        const randomItem =
          GOOD_ITEMS[Math.floor(Math.random() * GOOD_ITEMS.length)];
        setGoodFruits((fruits) => [
          ...fruits,
          {
            id: FruitIdCounter,
            x: Math.random() * 92,
            y: 0,
            itemId: randomItem.id,
            image: randomItem.image,
          },
        ]);
      }

      // Spawn bad fruits with increasing frequency
      const badSpawnChance = score < 30 ? 0.05 : score < 50 ? 0.1 : 0.2;
      if (Math.random() < badSpawnChance) {
        setFruitIdCounter((id) => id + 1);
        const randomItem =
          BAD_ITEMS[Math.floor(Math.random() * BAD_ITEMS.length)];
        setBadFruits((fruits) => [
          ...fruits,
          {
            id: FruitIdCounter + 1,
            x: Math.random() * 92,
            y: 0,
            itemId: randomItem.id,
            image: randomItem.image,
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
            setCaughtItem({ image: ball.image });
            setShowCaughtItem(true);
            // Play collect sound
            audioRefs.current.collect.currentTime = 0;
            audioRefs.current.collect.play().catch(() => {
              // Ignore audio play errors (e.g., user hasn't interacted yet)
            });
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
              if (newLives <= 0) {
                setGameOver(true);
                // Play lose sound when game over
                audioRefs.current.bgMusic.pause();
                audioRefs.current.lose.currentTime = 0;
                audioRefs.current.lose.play().catch(() => {
                  // Ignore audio play errors
                });
              } else {
                // Play badcollect sound when hit but not game over
                audioRefs.current.badcollect.currentTime = 0;
                audioRefs.current.badcollect.play().catch(() => {
                  // Ignore audio play errors
                });
              }
              return newLives;
            });
            setCaughtItem({ image: ball.image });
            setShowCaughtItem(true);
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

  // Hide caught item after 1 second
  useEffect(() => {
    if (showCaughtItem) {
      const timeout = setTimeout(() => {
        setShowCaughtItem(false);
      }, 1000);
      return () => clearTimeout(timeout);
    }
  }, [showCaughtItem]);

  const playAgain = () => {
    setGameOver(false);
    setScore(0);
    setLives(3);
    setLevel(1);
    setPlayerX(50);
    setCaughtItem(null);
    setShowCaughtItem(false);
    setGoodFruits([]);
    setBadFruits([]);
    setKeysPressed({ left: false, right: false });
    setFruitIdCounter(0);

    // Play start sound and background music
    audioRefs.current.start.currentTime = 0;
    audioRefs.current.start.play().catch(() => {
      // Ignore audio play errors
    });

    // Start background music after a short delay
    setTimeout(() => {
      audioRefs.current.bgMusic.currentTime = 0;
      audioRefs.current.bgMusic.play().catch(() => {
        // Ignore audio play errors
      });
    }, 500);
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
      <div
        className="relative w-full h-full overflow-hidden"
        style={{
          backgroundImage: "url(/bg.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {!gameOver && (
          <>
            <div className="absolute top-1 left-1 text-[10px] font-bold text-white z-20 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
              Score: {score}
            </div>
            <div className="absolute top-1 right-1 flex flex-col items-end gap-1 z-20">
              <div className="text-[10px] font-bold text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                Lives: {lives}
              </div>
              {showCaughtItem && caughtItem && (
                <img
                  src={`/${caughtItem.image}`}
                  alt="Caught item"
                  className="w-4 h-4 object-contain drop-shadow-sm"
                />
              )}
            </div>
            <div className="absolute top-5 left-0 right-0 text-center text-[10px] font-bold text-white z-20 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
              Level: {level}
            </div>
          </>
        )}

        {!gameOver && (
          <div className="absolute inset-0 top-10">
            {goodFruits.map((ball) => (
              <img
                key={`good-${ball.id}`}
                src={`/${ball.image}`}
                alt={ball.itemId}
                className="absolute w-4 h-4 object-contain drop-shadow-sm transition-all"
                style={{
                  left: `${ball.x}%`,
                  top: `${ball.y}%`,
                  transform: "translateX(-50%)",
                }}
              />
            ))}

            {badFruits.map((ball) => (
              <img
                key={`bad-${ball.id}`}
                src={`/${ball.image}`}
                alt={ball.itemId}
                className="absolute w-4 h-4 object-contain drop-shadow-sm transition-all"
                style={{
                  left: `${ball.x}%`,
                  top: `${ball.y}%`,
                  transform: "translateX(-50%)",
                }}
              />
            ))}

            <img
              src="/player.png"
              alt="Player"
              className="absolute bottom-12 w-12 h-12 transition-all duration-100 drop-shadow-lg"
              style={{ left: `${playerX}%`, transform: "translateX(-50%)" }}
            />
          </div>
        )}

        {gameOver && (
          <div
            className="absolute inset-0 flex flex-col items-center justify-center"
            style={{
              backgroundImage: "url(/bg.png)",
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          >
            <div className="text-center space-y-3 px-8">
              <h2 className="text-2xl font-bold text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                GAME OVER!
              </h2>
              <p className="text-base font-semibold text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
                Score: {score}
              </p>
              <button
                onClick={playAgain}
                className="mt-3 px-6 py-2 bg-purple-500 text-white text-xs font-bold rounded-full shadow-md hover:bg-purple-600 transition-colors"
              >
                PLAY
              </button>
            </div>
            <p className="text-center text-[9px] text-white px-2 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] mt-3">
              collect fruits! avoid dangerous items!
            </p>
          </div>
        )}

        {!gameOver && (
          <>
            <div className="absolute bottom-8 left-0 right-0 text-center text-[9px] text-white px-2 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
              <p className="text-[8px]">
                Collect fruits! Avoid dangerous items!
              </p>
            </div>
            <div className="absolute bottom-1 left-1 right-1 flex justify-between gap-1 z-20">
              <button
                onTouchStart={() => handleTouch("left")}
                onClick={() => handleTouch("left")}
                className="flex-1 bg-purple-500 text-white text-sm font-bold max-w-6 h-6 rounded shadow-md active:bg-purple-600"
              >
                ←
              </button>
              <button
                onTouchStart={() => handleTouch("right")}
                onClick={() => handleTouch("right")}
                className="flex-1 bg-purple-500 text-white text-sm font-bold max-w-6 h-6 rounded shadow-md active:bg-purple-600"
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
