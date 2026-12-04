import React, { useCallback, useEffect, useRef, useState } from "react";

const FIRST_BUG_DELAY_MS = 10 * 1000;
const NEXT_BUG_DELAY_MS = 30 * 1000;
const SQUASHED_MS = 1000;
const TOAST_MS = 2500;
// About 30 seconds to cross a wide screen.
const SPEED_PX_PER_SECOND = 45;
// How much the bug may change direction each second, in radians, so it wanders instead of walking straight.
const MAX_TURN_PER_SECOND = 1.2;
const BUG_SIZE_PX = 28;
const STORAGE_KEY = "bugs-fixed";

const todayKey = () => new Date().toLocaleDateString("en-CA");

// Today's squash count from localStorage; anything unreadable is reset (and logged) instead of trusted.
const readFixedToday = () => {
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === null) {
    return 0;
  }
  try {
    const { date, count } = JSON.parse(stored);
    if (typeof date !== "string" || !Number.isInteger(count) || count < 0) {
      throw new Error(`unexpected shape ${stored}`);
    }
    return date === todayKey() ? count : 0;
  } catch (error) {
    console.error(`Resetting the "${STORAGE_KEY}" counter in localStorage:`, error);
    window.localStorage.removeItem(STORAGE_KEY);
    return 0;
  }
};

const saveFixedToday = (count) =>
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ date: todayKey(), count }));

// A start on a random screen edge, facing roughly into the screen.
const randomStart = () => {
  const { innerWidth: width, innerHeight: height } = window;
  const edge = Math.floor(Math.random() * 4);
  const along = Math.random();
  const wobble = (Math.random() - 0.5) * (Math.PI / 2);
  const starts = [
    { x: along * width, y: -BUG_SIZE_PX, heading: Math.PI / 2 },
    { x: width + BUG_SIZE_PX, y: along * height, heading: Math.PI },
    { x: along * width, y: height + BUG_SIZE_PX, heading: -Math.PI / 2 },
    { x: -BUG_SIZE_PX, y: along * height, heading: 0 },
  ];
  const start = starts[edge];
  return { ...start, heading: start.heading + wobble };
};

const isOffScreen = ({ x, y }) =>
  x < -BUG_SIZE_PX * 2 || y < -BUG_SIZE_PX * 2 || x > window.innerWidth + BUG_SIZE_PX * 2 || y > window.innerHeight + BUG_SIZE_PX * 2;

// A bug that wanders across the screen now and then. Click it to "fix" it; the site counts fixes per day.
// Left out for visitors who ask for reduced motion.
export default function CrawlingBug() {
  const [phase, setPhase] = useState("waiting");
  const [toast, setToast] = useState(null);
  const bugRef = useRef(null);
  const position = useRef(null);

  const waitForNextBug = useCallback((delay) => {
    setPhase("waiting");
    const timer = setTimeout(() => {
      position.current = randomStart();
      setPhase("crawling");
    }, delay);
    return timer;
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("off");
      return undefined;
    }
    const timer = waitForNextBug(FIRST_BUG_DELAY_MS);
    return () => clearTimeout(timer);
  }, [waitForNextBug]);

  useEffect(() => {
    if (phase !== "crawling") {
      return undefined;
    }
    let frame;
    let last = performance.now();
    let respawnTimer;
    const step = (now) => {
      const seconds = (now - last) / 1000;
      last = now;
      const bug = position.current;
      bug.heading += (Math.random() - 0.5) * 2 * MAX_TURN_PER_SECOND * seconds;
      bug.x += Math.cos(bug.heading) * SPEED_PX_PER_SECOND * seconds;
      bug.y += Math.sin(bug.heading) * SPEED_PX_PER_SECOND * seconds;
      if (bugRef.current) {
        // The emoji faces left, so it's turned to face the way it's walking.
        bugRef.current.style.transform = `translate(${bug.x}px, ${bug.y}px) rotate(${bug.heading + Math.PI}rad)`;
      }
      if (isOffScreen(bug)) {
        respawnTimer = waitForNextBug(NEXT_BUG_DELAY_MS);
        return;
      }
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(respawnTimer);
    };
  }, [phase, waitForNextBug]);

  useEffect(() => {
    if (phase !== "squashed") {
      return undefined;
    }
    let respawnTimer;
    const squashTimer = setTimeout(() => {
      respawnTimer = waitForNextBug(NEXT_BUG_DELAY_MS);
    }, SQUASHED_MS);
    return () => {
      clearTimeout(squashTimer);
      clearTimeout(respawnTimer);
    };
  }, [phase, waitForNextBug]);

  useEffect(() => {
    if (toast === null) {
      return undefined;
    }
    const timer = setTimeout(() => setToast(null), TOAST_MS);
    return () => clearTimeout(timer);
  }, [toast]);

  const squash = () => {
    const fixedToday = readFixedToday() + 1;
    saveFixedToday(fixedToday);
    setToast(fixedToday);
    setPhase("squashed");
  };

  const { x = 0, y = 0 } = position.current ?? {};
  return (
    <>
      {phase === "crawling" && (
        <button
          ref={bugRef}
          type="button"
          className="crawling-bug"
          aria-label="A bug! Click to fix it"
          onClick={squash}
          style={{ transform: `translate(${x}px, ${y}px)` }}
        >
          🐛
        </button>
      )}
      {phase === "squashed" && (
        <span className="crawling-bug crawling-bug-squashed" style={{ transform: `translate(${x}px, ${y}px)` }}>
          💥
        </span>
      )}
      {toast !== null && (
        <div className="bug-toast" role="status">
          🐛 Bug fixed! {toast} fixed today
        </div>
      )}
    </>
  );
}
