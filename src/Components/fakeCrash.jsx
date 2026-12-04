import React, { useEffect, useState } from "react";

const CRASH_MS = 4000;
const TICK_MS = 80;
const FADE_MS = 400;

// A fake Windows "blue screen" that counts to 100%, then fades away and hands the site back.
// Escape or a click ends it early.
export default function FakeCrash({ onDone }) {
  const [percent, setPercent] = useState(0);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const startedAt = Date.now();
    const timer = setInterval(() => {
      const done = Math.min(100, Math.round(((Date.now() - startedAt) / CRASH_MS) * 100));
      setPercent(done);
      if (done === 100) {
        clearInterval(timer);
        setIsFading(true);
      }
    }, TICK_MS);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!isFading) {
      return undefined;
    }
    const timer = setTimeout(onDone, FADE_MS);
    return () => clearTimeout(timer);
  }, [isFading, onDone]);

  useEffect(() => {
    const endOnEscape = (event) => {
      if (event.key === "Escape") {
        onDone();
      }
    };
    document.addEventListener("keydown", endOnEscape);
    return () => document.removeEventListener("keydown", endOnEscape);
  }, [onDone]);

  return (
    <div
      role="alertdialog"
      aria-label="Fake crash screen; click or press Escape to close"
      className={`fake-crash${isFading ? " fake-crash-fading" : ""}`}
      onClick={onDone}
    >
      <div className="fake-crash-content">
        <div className="fake-crash-face">:(</div>
        <p>
          Your visit ran into a problem and needs to restart. We&apos;re just collecting some error info, and then
          we&apos;ll restart for you.
        </p>
        <p>{percent}% complete</p>
        <p className="fake-crash-small">
          If you call a support person, give them this info:
          <br />
          STOP CODE: VISITOR_PRESSED_THE_BUTTON
        </p>
      </div>
    </div>
  );
}
