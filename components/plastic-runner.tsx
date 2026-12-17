"use client";

import { useEffect, useRef, useState } from "react";

type GameStatus = "ready" | "playing" | "over";

type MovingItem = {
  id: number;
  x: number;
};

type GameRuntime = {
  bottles: MovingItem[];
  obstacles: MovingItem[];
  nextId: number;
  bottleTimer: number;
  obstacleTimer: number;
  jumpHeight: number;
  jumpVelocity: number;
  score: number;
  speed: number;
  elapsed: number;
};

type GameScene = {
  bottles: MovingItem[];
  obstacles: MovingItem[];
  jumpHeight: number;
  score: number;
};

const initialScene: GameScene = {
  bottles: [],
  obstacles: [],
  jumpHeight: 0,
  score: 0,
};

function createRuntime(): GameRuntime {
  return {
    bottles: [],
    obstacles: [],
    nextId: 0,
    bottleTimer: 0,
    obstacleTimer: 0,
    jumpHeight: 0,
    jumpVelocity: 0,
    score: 0,
    speed: 270,
    elapsed: 0,
  };
}

export default function PlasticRunner() {
  const runtime = useRef<GameRuntime>(createRuntime());
  const stageRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<GameStatus>("ready");
  const [scene, setScene] = useState<GameScene>(initialScene);

  function jump() {
    if (status === "playing" && runtime.current.jumpHeight === 0) {
      runtime.current.jumpVelocity = 440;
    }
  }

  function startGame() {
    runtime.current = createRuntime();
    setScene(initialScene);
    setStatus("playing");
    stageRef.current?.focus();
  }

  useEffect(() => {
    if (status !== "playing") return;

    let frameId = 0;
    let previousTime = performance.now();
    let lastPublished = 0;

    function tick(now: number) {
      const delta = Math.min((now - previousTime) / 1000, 0.05);
      previousTime = now;
      const game = runtime.current;
      game.elapsed += delta;
      game.speed = Math.min(270 + game.elapsed * 3, 430);
      game.bottleTimer += delta;
      game.obstacleTimer += delta;
      game.jumpHeight += game.jumpVelocity * delta;
      game.jumpVelocity -= 1100 * delta;

      if (game.jumpHeight <= 0) {
        game.jumpHeight = 0;
        game.jumpVelocity = 0;
      }

      if (game.bottleTimer >= 1.25) {
        game.bottleTimer = 0;
        game.bottles.push({ id: game.nextId++, x: 740 });
      }

      if (game.obstacleTimer >= 2.15) {
        game.obstacleTimer = 0;
        game.obstacles.push({ id: game.nextId++, x: 760 });
      }

      game.bottles = game.bottles.filter((bottle) => {
        bottle.x -= game.speed * delta;
        if (bottle.x < 120 && bottle.x > 78) {
          game.score += 1;
          return false;
        }
        return bottle.x > -35;
      });

      const hitObstacle = game.obstacles.some((obstacle) => {
        obstacle.x -= game.speed * delta;
        return obstacle.x < 128 && obstacle.x > 78 && game.jumpHeight < 48;
      });
      game.obstacles = game.obstacles.filter((obstacle) => obstacle.x > -55);

      if (now - lastPublished > 55 || hitObstacle) {
        lastPublished = now;
        setScene({
          bottles: [...game.bottles],
          obstacles: [...game.obstacles],
          jumpHeight: game.jumpHeight,
          score: game.score,
        });
      }

      if (hitObstacle) {
        setStatus("over");
        return;
      }

      frameId = requestAnimationFrame(tick);
    }

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [status]);

  return (
    <section className="runner-section section-pad" id="game">
      <div className="page-width">
        <div className="section-heading runner-heading">
          <div>
            <p className="eyebrow"><span /> ЖААХАН ТОГЛООД ҮЗЬЕ</p>
            <h2>Сав цуглуулж,<br /><em>саадыг дав!</em></h2>
          </div>
          <p className="heading-note">
            Гүйгчээ үсрүүлээд хуванцар сав цуглуулаарай. Саадыг харангуутаа үсэр!
          </p>
        </div>

        <div className="runner-card">
          <div className="runner-topline">
            <span>САВНЫ ГҮЙЛТ</span>
            <span className="runner-score">Цуглуулсан сав: <strong>{scene.score}</strong></span>
          </div>
          <div
            aria-label="Тоглоомын талбар. Дээш сум эсвэл space дарж үсэрнэ."
            className="runner-stage"
            onKeyDown={(event) => {
              if (status === "playing" && (event.code === "Space" || event.code === "ArrowUp")) {
                event.preventDefault();
                if (runtime.current.jumpHeight === 0) {
                  runtime.current.jumpVelocity = 440;
                }
              }
            }}
            ref={stageRef}
            tabIndex={0}
          >
            <svg
              aria-label={`Хуванцар сав цуглуулах тоглоом. ${scene.score} сав цуглуулсан.`}
              className="runner-scene"
              preserveAspectRatio="none"
              role="img"
              viewBox="0 0 720 240"
            >
              <rect width="720" height="240" fill="#eff2e7" />
              <circle cx="602" cy="55" r="25" fill="#d9e7ad" />
              <path d="M0 164c82-42 149-35 232 0s155 36 244-1 157-37 244 2v75H0z" fill="#dce6cd" />
              <path d="M0 190h720" stroke="#718b63" strokeWidth="4" />
              <path d="M0 204h720" stroke="#b9c9a8" strokeDasharray="12 12" strokeWidth="2" />
              {scene.bottles.map((bottle) => (
                <g key={bottle.id} transform={`translate(${bottle.x} 160)`}>
                  <path d="M-5 0v-8l-3-4v-8h16v8l-3 4v8c4 2 6 5 6 10v17h-22V10c0-5 2-8 6-10Z" fill="#89ad71" stroke="#405b48" strokeWidth="2" />
                  <path d="M-6 10h16v5H-6z" fill="#d7ed86" />
                  <path d="M-4-20h10v4H-4z" fill="#405b48" />
                </g>
              ))}
              {scene.obstacles.map((obstacle) => (
                <g key={obstacle.id} transform={`translate(${obstacle.x} 190)`}>
                  <path d="M-23 0  -17-21 -4-15 5-28 17-17 25 0Z" fill="#a87e60" stroke="#75553e" strokeWidth="2" />
                  <path d="m-9-3 7-8m8 10 7-7" stroke="#d8b49a" strokeLinecap="round" strokeWidth="3" />
                </g>
              ))}
              <g transform={`translate(0 ${-scene.jumpHeight})`}>
                <circle cx="105" cy="135" r="11" fill="#405b48" />
                <path d="m103 148-9 24 16 2 7-20m-14-6 15 11 11-2m-23 17-13 17m19-15 13 13" fill="none" stroke="#405b48" strokeLinecap="round" strokeLinejoin="round" strokeWidth="7" />
                <path d="m96 154-11 12m26-8 10-10" stroke="#718b63" strokeLinecap="round" strokeWidth="6" />
              </g>
            </svg>
            {status !== "playing" && (
              <div className="runner-overlay">
                <p>{status === "over" ? "Өө, сааданд бүдэрлээ!" : "Бэлэн үү?"}</p>
                {status === "over" && <span>Чи {scene.score} хуванцар сав цуглууллаа.</span>}
                <button className="button button-dark" onClick={startGame} type="button">
                  {status === "over" ? "Дахин тоглох" : "Тоглож эхлэх"} <span aria-hidden="true">↗</span>
                </button>
              </div>
            )}
          </div>
          <div className="runner-controls">
            <p>Утасны Үсрэх товчийг дар. Компьютер дээр <kbd>↑</kbd> эсвэл <kbd>space</kbd> дар.</p>
            <button
              aria-label="Гүйгчийг үсрүүлэх"
              className="runner-jump"
              disabled={status !== "playing"}
              onClick={jump}
              type="button"
            >
              Үсрэх ↑
            </button>
          </div>
          <p aria-live="polite" className="visually-hidden">
            {status === "over" ? `Тоглоом дууслаа. ${scene.score} сав цуглуулсан.` : `Цуглуулсан сав: ${scene.score}`}
          </p>
        </div>
      </div>
    </section>
  );
}
