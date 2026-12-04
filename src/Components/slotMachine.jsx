import React, { useEffect, useRef, useState } from "react";

const SYMBOLS = ["🍒", "🍋", "🔔", "⭐", "💎", "7️⃣"];
// Each reel stops this long after the previous one; the reels flicker this often while spinning.
const REEL_STOP_GAP_MS = 500;
const FIRST_STOP_MS = 700;
const FLICKER_MS = 80;
// Three of a kind comes up about one spin in ten.
const JACKPOT_CHANCE = 0.1;

const randomItem = (items) => items[Math.floor(Math.random() * items.length)];

// Where the reels land: a forced three of a kind for a jackpot, otherwise three independent symbols.
const pickStops = () => {
  if (Math.random() < JACKPOT_CHANCE) {
    const symbol = randomItem(SYMBOLS);
    return [symbol, symbol, symbol];
  }
  return [randomItem(SYMBOLS), randomItem(SYMBOLS), randomItem(SYMBOLS)];
};

// "Feeling lucky?": spin three reels and win a random blog or video of mine.
// picks is [{ kind, title, url }].
export default function SlotMachine({ picks }) {
  const [reels, setReels] = useState(["🎰", "🎰", "🎰"]);
  const [spinningCount, setSpinningCount] = useState(0);
  const [prize, setPrize] = useState(null);
  const timers = useRef({ stops: [], flicker: null });

  const stopAllTimers = () => {
    timers.current.stops.forEach(clearTimeout);
    clearInterval(timers.current.flicker);
  };
  useEffect(() => stopAllTimers, []);

  const spin = () => {
    const stops = pickStops();
    const won = randomItem(picks);
    // Reels stop left to right, so the reels from this index on are still spinning.
    let firstSpinningReel = 0;
    setPrize(null);
    setSpinningCount(stops.length);
    timers.current.flicker = setInterval(
      () => setReels((current) => current.map((shown, reel) => (reel >= firstSpinningReel ? randomItem(SYMBOLS) : shown))),
      FLICKER_MS,
    );
    timers.current.stops = stops.map((symbol, index) =>
      setTimeout(() => {
        firstSpinningReel = index + 1;
        setReels((current) => current.map((shown, reel) => (reel === index ? symbol : shown)));
        setSpinningCount(stops.length - firstSpinningReel);
        if (firstSpinningReel === stops.length) {
          clearInterval(timers.current.flicker);
          setPrize({ ...won, isJackpot: stops.every((stop) => stop === stops[0]) });
        }
      }, FIRST_STOP_MS + index * REEL_STOP_GAP_MS),
    );
  };

  const isSpinning = spinningCount > 0;
  return (
    <div className="slot-machine">
      <div className="slot-reels" aria-live="polite">
        {reels.map((symbol, index) => (
          <span key={index} className="slot-reel">
            {symbol}
          </span>
        ))}
      </div>
      <button type="button" className="btn btn-dark slot-spin" onClick={spin} disabled={isSpinning || picks.length === 0}>
        {isSpinning ? "Spinning…" : "Spin"}
      </button>
      <div className="slot-prize">
        {prize ? (
          <>
            {prize.isJackpot && <strong className="slot-jackpot">JACKPOT! 🎉 </strong>}
            You won a {prize.kind.toLowerCase()}:{" "}
            <a href={prize.url} target="_blank" rel="noopener noreferrer">
              {prize.title}
            </a>
          </>
        ) : (
          <span className="slot-hint">{isSpinning ? "Good luck…" : "Spin to win"}</span>
        )}
      </div>
    </div>
  );
}
